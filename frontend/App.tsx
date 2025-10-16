import React, { useState, useEffect } from 'react';
import type { Page, AdminUser, AdminTransaction, WithdrawalRequest, AppEvent, ChartDataPoint } from './types';
import { mockUsers, mockTransactions, mockWithdrawals, mockChartData, mockEvents } from './components/admin/mockData';
import AdminLayout from './components/admin/AdminLayout';
import FrontendApp from './FrontendApp';
import ConnectWalletModal from './components/ConnectWalletModal';
import AdminLoginModal from './components/admin/AdminLoginModal';
import Login from './components/Login';

function App() {
  // === STATE MANAGEMENT ===
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [isConnected, setIsConnected] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [isAdminView, setIsAdminView] = useState(false);
  const [token, setToken] = useState<string | null>(localStorage.getItem('authToken') || null);
  const [userRole, setUserRole] = useState<string | null>(null);
  
  // Modals
  const [showConnectModal, setShowConnectModal] = useState(false);
  const [showAdminLoginModal, setShowAdminLoginModal] = useState(false);

  // User Data
  const [userWalletBalance, setUserWalletBalance] = useState({ usdt: 50000, usdc: 25000 });
  const [platformBalance, setPlatformBalance] = useState({ eth: 0 });

  // Admin Data (from mock)
  const [users, setUsers] = useState<AdminUser[]>(mockUsers);
  const [transactions, setTransactions] = useState<AdminTransaction[]>(mockTransactions);
  const [withdrawals, setWithdrawals] = useState<WithdrawalRequest[]>(mockWithdrawals);
  
  // Site-wide Data
  const [chartData, setChartData] = useState<ChartDataPoint[]>(mockChartData);
  const [events, setEvents] = useState<AppEvent[]>(mockEvents);

  // Check URL for login route on component mount
  useEffect(() => {
    const path = window.location.pathname;
    if (path === '/login' && !token) {
      // Show login page - handled by the return statement below
    }
  }, [token]);

  // Handle successful login and store the JWT token
  const handleLogin = (receivedToken: string, role: string = 'user') => {
    setToken(receivedToken);
    setUserRole(role);
    localStorage.setItem('authToken', receivedToken);
    
    // If user is admin, redirect to admin panel
    if (role === 'admin') {
      setIsAdminAuthenticated(true);
      setIsAdminView(true);
      window.history.pushState({}, '', '/admin');
    } else {
      // Regular user goes to mining page
      setCurrentPage('mining');
      window.history.pushState({}, '', '/mining');
    }
  };

  // Fetch protected data using the token
  const fetchProtectedData = async () => {
    const storedToken = localStorage.getItem('authToken');
    if (!storedToken) {
      console.log('You are not logged in');
      return;
    }

    try {
      const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${API_BASE}/api/protected`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${storedToken}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Protected data:', data);
      } else {
        console.log('Failed to fetch protected data');
        localStorage.removeItem('authToken');
        setToken(null);
        setUserRole(null);
      }
    } catch (error) {
      console.error('Error fetching protected data:', error);
    }
  };

  useEffect(() => {
    if (token) {
      fetchProtectedData();
    }
  }, [token]);

  // === HANDLERS ===
  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    window.history.pushState({}, '', `/${page}`);
  };

  // Connection
  const handleConnectClick = () => setShowConnectModal(true);
  const handleConnect = () => {
    setIsConnected(true);
    setShowConnectModal(false);
    setCurrentPage('mining');
    window.history.pushState({}, '', '/mining');
  };
  
  const handleDisconnect = () => {
    setIsConnected(false);
    setCurrentPage('landing');
    window.history.pushState({}, '', '/');
  };

  // Admin
  const handleAdminLoginAttempt = (user: string, pass: string): boolean => {
    if (user === 'admin' && pass === 'password') {
      setIsAdminAuthenticated(true);
      setShowAdminLoginModal(false);
      setIsAdminView(true);
      window.history.pushState({}, '', '/admin');
      return true;
    }
    return false;
  };
  
  const handleLogout = () => {
    setIsAdminAuthenticated(false);
    setIsAdminView(false);
    setToken(null);
    setUserRole(null);
    localStorage.removeItem('authToken');
    window.history.pushState({}, '', '/');
  };
  
  const handleEnterAdminView = () => {
    setIsAdminView(true);
    window.history.pushState({}, '', '/admin');
  };
  
  const handleExitAdminView = () => {
    setIsAdminView(false);
    window.history.pushState({}, '', '/');
  };

  // Mining & Transfers
  const handleStartMining = (amount: number, from: 'USDT' | 'USDC', eth: number) => {
    setUserWalletBalance(prev => ({ 
      ...prev, 
      [from.toLowerCase()]: prev[from.toLowerCase() as 'usdt' | 'usdc'] - amount 
    }));
    setPlatformBalance(prev => ({ eth: prev.eth + eth }));
  };

  const handleTransfer = (amount: number) => {
    if (amount <= platformBalance.eth) {
      setPlatformBalance(prev => ({ eth: prev.eth - amount }));
      alert(`Successfully transferred ${amount} ETH to your wallet.`);
    } else {
      alert('Insufficient balance for transfer.');
    }
  };

  // Admin CRUD Operations
  const handleUpdateUserStatus = (userId: string, status: AdminUser['status']) => {
    setUsers(users.map(u => u.id === userId ? { ...u, status } : u));
  };
  
  const handleUpdateWithdrawalStatus = (withdrawalId: string, status: WithdrawalRequest['status']) => {
    setWithdrawals(withdrawals.map(w => w.id === withdrawalId ? { ...w, status } : w));
  };
  
  const handleChartDataUpdate = (data: ChartDataPoint[]) => setChartData(data);
  
  const handleAddEvent = (event: Omit<AppEvent, 'id'>) => {
    const newEvent = { ...event, id: `evt_${Date.now()}`};
    setEvents([newEvent, ...events]);
  };
  
  const handleUpdateEvent = (updatedEvent: AppEvent) => {
    setEvents(events.map(e => e.id === updatedEvent.id ? updatedEvent : e));
  };
  
  const handleDeleteEvent = (eventId: string) => {
    setEvents(events.filter(e => e.id !== eventId));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        setShowAdminLoginModal(true);
      }
    };
    
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path === '/login' && token) {
        // If already logged in and trying to access login page, redirect appropriately
        if (userRole === 'admin') {
          window.history.pushState({}, '', '/admin');
        } else {
          window.history.pushState({}, '', '/mining');
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('popstate', handlePopState);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [token, userRole]);

  // Show login page when route is /login (allow re-login even if token exists)
  if (window.location.pathname === '/login') {
    return <Login onLogin={handleLogin} />;
  }

  // Show admin panel if authenticated as admin
  if (isAdminAuthenticated && isAdminView) {
    return (
      <AdminLayout
        onExitAdmin={handleExitAdminView}
        onLogout={handleLogout}
        dashboardData={{ users, transactions, withdrawals }}
        usersData={{ users, onUpdateUserStatus: handleUpdateUserStatus }}
        transactionsData={{ transactions }}
        withdrawalsData={{ withdrawals, onUpdateWithdrawalStatus: handleUpdateWithdrawalStatus }}
        referralsData={{ users }}
        siteSettingsData={{ 
          chartData, 
          events, 
          onChartDataUpdate: handleChartDataUpdate, 
          onAddEvent: handleAddEvent, 
          onUpdateEvent: handleUpdateEvent, 
          onDeleteEvent: handleDeleteEvent 
        }}
      />
    );
  }

  // Show main app for logged-in users or landing page
  return (
    <>
      <FrontendApp 
        currentPage={currentPage}
        isConnected={isConnected}
        isAdminAuthenticated={isAdminAuthenticated}
        userWalletBalance={userWalletBalance}
        platformBalance={platformBalance}
        chartData={chartData}
        events={events}
        onNavigate={handleNavigate}
        onConnectClick={handleConnectClick}
        onDisconnect={handleDisconnect}
        onLogout={handleLogout}
        onEnterAdminView={handleEnterAdminView}
        onStartMining={handleStartMining}
        onTransfer={handleTransfer}
      />
      {showConnectModal && (
        <ConnectWalletModal
          onClose={() => setShowConnectModal(false)}
          onConnect={handleConnect}
        />
      )}
      {showAdminLoginModal && !isAdminAuthenticated && (
        <AdminLoginModal
          onClose={() => setShowAdminLoginModal(false)}
          onLoginAttempt={handleAdminLoginAttempt}
        />
      )}
    </>
  );
}

export default App;