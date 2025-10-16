const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'eth-mining-nexus-secret-key-2024';

// Middleware
app.use(cors());
app.use(express.json());

// In-memory database (replace with real database in production)
let users = [
  {
    id: 'usr_1',
    username: 'admin',
    password: '',
    email: 'admin@ethmining.com',
    role: 'admin',
    walletAddress: '0xAb5801a7D398351b8bE11C439e05C5B3259aeC9B',
    ipAddress: '192.168.1.1',
    location: 'New York, USA',
    joinDate: '2023-10-01',
    status: 'Active',
    ethBalance: 12.5,
    invitationParent: null,
    referrals: 2
  },
  {
    id: 'usr_2',
    username: 'user1',
    password: '',
    email: 'user1@example.com',
    role: 'user',
    walletAddress: '0x1234567890abcdef1234567890abcdef12345678',
    ipAddress: '203.0.113.45',
    location: 'London, UK',
    joinDate: '2023-10-05',
    status: 'Active',
    ethBalance: 5.2,
    invitationParent: '0xAb5801a7D398351b8bE11C439e05C5B3259aeC9B',
    referrals: 1
  },
  {
    id: 'usr_3',
    username: 'user2',
    password: '',
    email: 'user2@example.com',
    role: 'user',
    walletAddress: '0xfedcba9876543210fedcba9876543210fedcba98',
    ipAddress: '198.51.100.22',
    location: 'Tokyo, Japan',
    joinDate: '2023-10-12',
    status: 'Suspended',
    ethBalance: 0.8,
    invitationParent: '0xAb5801a7D398351b8bE11C439e05C5B3259aeC9B',
    referrals: 0
  }
];

let transactions = [
  {
    id: 'txn_1',
    userWallet: '0xAb5801a7D398351b8bE11C439e05C5B3259aeC9B',
    timestamp: '2023-10-01T10:00:00Z',
    amount: 10000,
    currency: 'USDT',
    ethEquivalent: 2.8571,
    status: 'Completed'
  },
  {
    id: 'txn_2',
    userWallet: '0x1234567890abcdef1234567890abcdef12345678',
    timestamp: '2023-10-05T12:30:00Z',
    amount: 5000,
    currency: 'USDC',
    ethEquivalent: 1.4285,
    status: 'Completed'
  },
  {
    id: 'txn_3',
    userWallet: '0xfedcba9876543210fedcba9876543210fedcba98',
    timestamp: '2023-10-12T15:00:00Z',
    amount: 1000,
    currency: 'USDT',
    ethEquivalent: 0.2857,
    status: 'Completed'
  }
];

let withdrawals = [
  {
    id: 'wd_1',
    userWallet: '0xAb5801a7D398351b8bE11C439e05C5B3259aeC9B',
    timestamp: '2023-10-20T14:00:00Z',
    amount: 5.0,
    status: 'Approved'
  },
  {
    id: 'wd_2',
    userWallet: '0x1234567890abcdef1234567890abcdef12345678',
    timestamp: '2023-10-25T16:00:00Z',
    amount: 2.1,
    status: 'Pending'
  },
  {
    id: 'wd_3',
    userWallet: '0xfedcba9876543210fedcba9876543210fedcba98',
    timestamp: '2023-11-06T10:00:00Z',
    amount: 0.5,
    status: 'Rejected'
  }
];

let events = [
  {
    id: 'evt_1',
    title: 'Platform Launch',
    date: '2023-10-01',
    description: 'ETH Mining Nexus is now live! Discover our features.',
    type: 'milestone',
  },
  {
    id: 'evt_2',
    title: 'System Upgrade & AMA',
    date: '2023-10-15',
    description: 'Upgraded mining pool software and a live AMA with the dev team.',
    type: 'update',
  }
];

let chartData = [
  { name: 'Mon', value: 12.5 },
  { name: 'Tue', value: 15.2 },
  { name: 'Wed', value: 13.8 },
  { name: 'Thu', value: 18.1 },
  { name: 'Fri', value: 21.4 },
  { name: 'Sat', value: 25.9 },
  { name: 'Sun', value: 23.3 },
];

// Initialize passwords
const initializePasswords = async () => {
  try {
    users[0].password = await bcrypt.hash('password', 10);
    users[1].password = await bcrypt.hash('password123', 10);
    users[2].password = await bcrypt.hash('password123', 10);
    console.log('✅ Passwords initialized');
  } catch (error) {
    console.error('❌ Error initializing passwords:', error);
  }
};

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Admin middleware
const requireAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' });
  }
  next();
};

// ==================== ROUTES ====================

// Auth routes
app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password required' });
    }

    const user = users.find(u => u.username === username);
    if (!user) {
      return res.status(401).json({ message: 'Incorrect username or password' });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ message: 'Incorrect username or password' });
    }

    const token = jwt.sign(
      { 
        id: user.id, 
        username: user.username, 
        role: user.role 
      }, 
      JWT_SECRET, 
      { expiresIn: '24h' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

app.post('/api/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existingUser = users.find(u => u.username === username || u.email === email);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      id: `usr_${Date.now()}`,
      username,
      email,
      password: hashedPassword,
      role: 'user',
      walletAddress: `0x${Math.random().toString(16).substr(2, 40)}`,
      ipAddress: '127.0.0.1',
      location: 'Unknown',
      joinDate: new Date().toISOString().split('T')[0],
      status: 'Pending',
      ethBalance: 0,
      invitationParent: null,
      referrals: 0
    };

    users.push(newUser);

    const token = jwt.sign(
      { 
        id: newUser.id, 
        username: newUser.username, 
        role: newUser.role 
      }, 
      JWT_SECRET, 
      { expiresIn: '24h' }
    );

    res.status(201).json({
      token,
      user: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Dashboard API
app.get('/api/admin/dashboard', authenticateToken, requireAdmin, (req, res) => {
  const totalEthMined = users.reduce((sum, user) => sum + user.ethBalance, 0);
  const totalValueLocked = totalEthMined * 3500;
  const pendingWithdrawalsAmount = withdrawals.filter(w => w.status === 'Pending').reduce((sum, w) => sum + w.amount, 0);
  const pendingUsersCount = users.filter(u => u.status === 'Pending').length;
  
  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 5);

  res.json({
    stats: {
      totalUsers: users.length,
      totalEthMined,
      totalValueLocked,
      pendingWithdrawalsAmount
    },
    platformStatus: {
      activeUsers: users.filter(u => u.status === 'Active').length,
      suspendedUsers: users.filter(u => u.status === 'Suspended').length,
      pendingUsers: pendingUsersCount
    },
    recentTransactions,
    chartData
  });
});

// Users API
app.get('/api/admin/users', authenticateToken, requireAdmin, (req, res) => {
  res.json({ users });
});

app.put('/api/admin/users/:userId/status', authenticateToken, requireAdmin, (req, res) => {
  const { userId } = req.params;
  const { status } = req.body;

  const userIndex = users.findIndex(u => u.id === userId);
  if (userIndex === -1) {
    return res.status(404).json({ message: 'User not found' });
  }

  users[userIndex].status = status;
  res.json({ user: users[userIndex] });
});

// Transactions API
app.get('/api/admin/transactions', authenticateToken, requireAdmin, (req, res) => {
  const { currency, status } = req.query;
  
  let filteredTransactions = transactions;
  
  if (currency && currency !== 'all') {
    filteredTransactions = filteredTransactions.filter(tx => tx.currency === currency);
  }
  
  if (status && status !== 'all') {
    filteredTransactions = filteredTransactions.filter(tx => tx.status === status);
  }

  res.json({ transactions: filteredTransactions });
});

// Withdrawals API
app.get('/api/admin/withdrawals', authenticateToken, requireAdmin, (req, res) => {
  res.json({ withdrawals });
});

app.put('/api/admin/withdrawals/:withdrawalId/status', authenticateToken, requireAdmin, (req, res) => {
  const { withdrawalId } = req.params;
  const { status } = req.body;

  const withdrawalIndex = withdrawals.findIndex(w => w.id === withdrawalId);
  if (withdrawalIndex === -1) {
    return res.status(404).json({ message: 'Withdrawal not found' });
  }

  withdrawals[withdrawalIndex].status = status;
  res.json({ withdrawal: withdrawals[withdrawalIndex] });
});

// Referrals API
app.get('/api/admin/referrals', authenticateToken, requireAdmin, (req, res) => {
  res.json({ users });
});

// Events API
app.get('/api/admin/events', authenticateToken, requireAdmin, (req, res) => {
  res.json({ events });
});

app.post('/api/admin/events', authenticateToken, requireAdmin, (req, res) => {
  const { title, date, description, type } = req.body;
  
  const newEvent = {
    id: `evt_${Date.now()}`,
    title,
    date,
    description,
    type
  };
  
  events.unshift(newEvent);
  res.status(201).json({ event: newEvent });
});

app.put('/api/admin/events/:eventId', authenticateToken, requireAdmin, (req, res) => {
  const { eventId } = req.params;
  const { title, date, description, type } = req.body;

  const eventIndex = events.findIndex(e => e.id === eventId);
  if (eventIndex === -1) {
    return res.status(404).json({ message: 'Event not found' });
  }

  events[eventIndex] = { ...events[eventIndex], title, date, description, type };
  res.json({ event: events[eventIndex] });
});

app.delete('/api/admin/events/:eventId', authenticateToken, requireAdmin, (req, res) => {
  const { eventId } = req.params;

  const eventIndex = events.findIndex(e => e.id === eventId);
  if (eventIndex === -1) {
    return res.status(404).json({ message: 'Event not found' });
  }

  events.splice(eventIndex, 1);
  res.json({ message: 'Event deleted successfully' });
});

// Chart Data API
app.get('/api/admin/chart-data', authenticateToken, requireAdmin, (req, res) => {
  res.json({ chartData });
});

app.put('/api/admin/chart-data', authenticateToken, requireAdmin, (req, res) => {
  const { data } = req.body;
  
  if (!Array.isArray(data)) {
    return res.status(400).json({ message: 'Invalid chart data format' });
  }

  chartData = data;
  res.json({ chartData });
});

// Protected route for regular users
app.get('/api/protected', authenticateToken, (req, res) => {
  res.json({
    message: 'This is protected data',
    user: req.user,
    miningData: transactions.filter(tx => {
      const user = users.find(u => u.id === req.user.id);
      return user && tx.userWallet === user.walletAddress;
    })
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'ETH Mining Nexus Backend is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Serve React app for all other routes (for production)
app.get('*', (req, res) => {
  res.json({ 
    message: 'ETH Mining Nexus API',
    endpoints: {
      auth: ['POST /api/login', 'POST /api/register'],
      admin: [
        'GET /api/admin/dashboard',
        'GET /api/admin/users',
        'PUT /api/admin/users/:id/status',
        'GET /api/admin/transactions',
        'GET /api/admin/withdrawals',
        'PUT /api/admin/withdrawals/:id/status',
        'GET /api/admin/referrals',
        'GET /api/admin/events',
        'POST /api/admin/events',
        'PUT /api/admin/events/:id',
        'DELETE /api/admin/events/:id',
        'GET /api/admin/chart-data',
        'PUT /api/admin/chart-data'
      ],
      user: ['GET /api/protected']
    }
  });
});

// Initialize server
initializePasswords().then(() => {
  app.listen(PORT, () => {
    console.log('🚀 ========================================');
    console.log('🚀 ETH Mining Nexus Backend Server Started');
    console.log('🚀 ========================================');
    console.log(`📡 Port: ${PORT}`);
    console.log(`🔗 URL: http://localhost:${PORT}`);
    console.log('📊 API Endpoints:');
    console.log(`   🔐 Auth: http://localhost:${PORT}/api/login`);
    console.log(`   📈 Admin: http://localhost:${PORT}/api/admin/dashboard`);
    console.log(`   ❤️  Health: http://localhost:${PORT}/api/health`);
    console.log('🔑 Demo Credentials:');
    console.log('   👑 Admin: admin / password');
    console.log('   👤 User: user1 / password123');
    console.log('   👤 User: user2 / password123');
    console.log('=========================================');
  });
});

// Handle uncaught errors
process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception:', error);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
});