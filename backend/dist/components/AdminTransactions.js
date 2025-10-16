"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importStar(require("react"));
const AdminTransactions = () => {
    const [transactions, setTransactions] = (0, react_1.useState)([]);
    const [loading, setLoading] = (0, react_1.useState)(true);
    const [error, setError] = (0, react_1.useState)('');
    const [filter, setFilter] = (0, react_1.useState)('all');
    const [statusFilter, setStatusFilter] = (0, react_1.useState)('all');
    const fetchTransactions = async () => {
        try {
            const token = localStorage.getItem('authToken');
            const response = await fetch(`http://localhost:5000/api/admin/transactions?currency=${filter}&status=${statusFilter}`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            });
            if (!response.ok) {
                throw new Error('Failed to fetch transactions');
            }
            const data = await response.json();
            setTransactions(data.transactions);
        }
        catch (err) {
            setError('Failed to load transactions');
            console.error('Transactions error:', err);
        }
        finally {
            setLoading(false);
        }
    };
    (0, react_1.useEffect)(() => {
        fetchTransactions();
    }, [filter, statusFilter]);
    const getStatusColor = (status) => {
        switch (status) {
            case 'Completed': return 'bg-green-100 text-green-700';
            case 'Pending': return 'bg-yellow-100 text-yellow-700';
            case 'Failed': return 'bg-red-100 text-red-700';
        }
    };
    if (loading) {
        return (<div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>);
    }
    if (error) {
        return (<div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-700">{error}</p>
        <button onClick={fetchTransactions} className="mt-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded">
          Retry
        </button>
      </div>);
    }
    return (<div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Transactions</h1>
        <div className="flex items-center space-x-4">
          {/* Currency Filter */}
          <div className="flex items-center space-x-2 bg-white p-1 rounded-md border border-slate-300">
            {['all', 'USDT', 'USDC'].map((type) => (<button key={type} onClick={() => setFilter(type)} className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${filter === type ? 'bg-brand-blue text-white' : 'text-slate-600 hover:bg-slate-100'}`}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>))}
          </div>
          {/* Status Filter */}
          <div className="flex items-center space-x-2 bg-white p-1 rounded-md border border-slate-300">
            {['all', 'Completed', 'Pending', 'Failed'].map((type) => (<button key={type} onClick={() => setStatusFilter(type)} className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${statusFilter === type ? 'bg-brand-blue text-white' : 'text-slate-600 hover:bg-slate-100'}`}>
                {type}
              </button>))}
          </div>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50">
              <tr className="border-b border-slate-200">
                <th className="p-4 uppercase text-sm font-medium text-slate-500">Transaction ID</th>
                <th className="p-4 uppercase text-sm font-medium text-slate-500">User Wallet</th>
                <th className="p-4 uppercase text-sm font-medium text-slate-500">Timestamp</th>
                <th className="p-4 uppercase text-sm font-medium text-slate-500 text-right">Amount</th>
                <th className="p-4 uppercase text-sm font-medium text-slate-500 text-right">ETH Equivalent</th>
                <th className="p-4 uppercase text-sm font-medium text-slate-500 text-center">Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(tx => (<tr key={tx.id} className="border-b border-slate-200 last:border-b-0 hover:bg-slate-50">
                  <td className="p-4 font-mono text-sm text-slate-500">{tx.id}</td>
                  <td className="p-4 font-mono text-sm text-slate-700 truncate" title={tx.userWallet}>
                    {`${tx.userWallet.substring(0, 6)}...${tx.userWallet.substring(tx.userWallet.length - 4)}`}
                  </td>
                  <td className="p-4 text-sm text-slate-700">{new Date(tx.timestamp).toLocaleString()}</td>
                  <td className="p-4 font-mono text-right text-slate-700">
                    {tx.amount.toLocaleString()} <span className="text-slate-500">{tx.currency}</span>
                  </td>
                  <td className="p-4 font-mono text-right text-slate-700">{tx.ethEquivalent.toFixed(4)}</td>
                  <td className="p-4 text-center">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(tx.status)}`}>
                      {tx.status}
                    </span>
                  </td>
                </tr>))}
            </tbody>
          </table>
        </div>
      </div>
    </div>);
};
exports.default = AdminTransactions;
