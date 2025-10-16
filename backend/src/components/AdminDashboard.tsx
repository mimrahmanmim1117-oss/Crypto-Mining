import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { UsersIcon } from '../icons/UsersIcon';
import { EthereumLogo } from '../icons/EthereumLogo';
import { TransferIcon } from '../icons/TransferIcon';
import { WalletIcon } from '../icons/WalletIcon';

interface DashboardData {
  stats: {
    totalUsers: number;
    totalEthMined: number;
    totalValueLocked: number;
    pendingWithdrawalsAmount: number;
  };
  platformStatus: {
    activeUsers: number;
    suspendedUsers: number;
    pendingUsers: number;
  };
  recentTransactions: Array<{
    id: string;
    userWallet: string;
    timestamp: string;
    amount: number;
    currency: string;
    ethEquivalent: number;
    status: string;
  }>;
  chartData: Array<{ name: string; value: number }>;
}

const InfoCard: React.FC<{ title: string; value: string; icon: React.ReactNode }> = ({ title, value, icon }) => (
  <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 flex items-center space-x-4">
    <div className="bg-slate-100 p-3 rounded-full">
      {icon}
    </div>
    <div>
      <h3 className="text-slate-500 text-sm font-medium uppercase tracking-wider">{title}</h3>
      <p className="text-2xl font-bold text-slate-900">{value}</p>
    </div>
  </div>
);

const AdminDashboard: React.FC = () => {
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch('http://localhost:5000/api/admin/dashboard', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch dashboard data');
      }

      const data = await response.json();
      setDashboardData(data);
    } catch (err) {
      setError('Failed to load dashboard data');
      console.error('Dashboard error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-700">{error}</p>
        <button 
          onClick={fetchDashboardData}
          className="mt-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!dashboardData) return null;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-slate-900">Dashboard</h1>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <InfoCard 
          title="Total Users" 
          value={dashboardData.stats.totalUsers.toLocaleString()} 
          icon={<UsersIcon className="w-6 h-6 text-brand-blue" />} 
        />
        <InfoCard 
          title="Total ETH Mined" 
          value={dashboardData.stats.totalEthMined.toFixed(2)} 
          icon={<EthereumLogo className="w-6 h-6 text-brand-blue" />} 
        />
        <InfoCard 
          title="Total Value Locked" 
          value={`$${(dashboardData.stats.totalValueLocked / 1_000_000).toFixed(2)}M`} 
          icon={<WalletIcon className="w-6 h-6 text-brand-blue" />} 
        />
        <InfoCard 
          title="Pending Withdrawals" 
          value={`${dashboardData.stats.pendingWithdrawalsAmount.toFixed(2)} ETH`} 
          icon={<TransferIcon className="w-6 h-6 text-yellow-500" />} 
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm border border-slate-200">
          <h2 className="text-xl font-semibold mb-4 text-slate-900">Weekly Mining Activity (ETH)</h2>
          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dashboardData.chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #cbd5e1', color: '#1e293b' }} />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#2563eb" 
                  strokeWidth={2} 
                  dot={{ r: 4, fill: '#2563eb' }} 
                  activeDot={{ r: 8, stroke: '#2563eb', fill: '#fff' }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="space-y-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
            <h2 className="text-xl font-semibold mb-4 text-slate-900">Platform Status</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Active Users</span>
                <span className="font-bold text-slate-800">{dashboardData.platformStatus.activeUsers}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Suspended Users</span>
                <span className="font-bold text-slate-800">{dashboardData.platformStatus.suspendedUsers}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-yellow-600">Pending Users</span>
                <span className="font-bold text-yellow-600">{dashboardData.platformStatus.pendingUsers}</span>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
            <h2 className="text-xl font-semibold mb-4 text-slate-900">Recent Transactions</h2>
            <div className="space-y-4">
              {dashboardData.recentTransactions.map(tx => (
                <div key={tx.id} className="flex justify-between items-center text-sm">
                  <div>
                    <p className="font-semibold text-slate-800 truncate" title={tx.userWallet}>
                      {`${tx.userWallet.substring(0,6)}...${tx.userWallet.substring(tx.userWallet.length - 4)}`}
                    </p>
                    <p className="text-xs text-slate-500">{new Date(tx.timestamp).toLocaleDateString()}</p>
                  </div>
                  <div className="text-right flex-shrink-0 ml-2">
                    <p className="font-bold text-green-600">+{tx.ethEquivalent.toFixed(4)} ETH</p>
                    <p className="text-xs text-slate-500">{tx.amount.toLocaleString()} {tx.currency}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;