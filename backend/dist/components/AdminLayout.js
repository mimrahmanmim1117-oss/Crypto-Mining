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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importStar(require("react"));
const DashboardIcon_1 = require("../icons/DashboardIcon");
const UsersIcon_1 = require("../icons/UsersIcon");
const TransactionsIcon_1 = require("../icons/TransactionsIcon");
const LogoutIcon_1 = require("../icons/LogoutIcon");
const EthereumLogo_1 = require("../icons/EthereumLogo");
const Dashboard_1 = __importDefault(require("./Dashboard"));
const UserManagement_1 = __importDefault(require("./UserManagement"));
const Transactions_1 = __importDefault(require("./Transactions"));
const HomeIcon_1 = require("../icons/HomeIcon");
const WithdrawalIcon_1 = require("../icons/WithdrawalIcon");
const ReferralIcon_1 = require("../icons/ReferralIcon");
const SettingsIcon_1 = require("../icons/SettingsIcon");
const Withdrawals_1 = __importDefault(require("./Withdrawals"));
const Referrals_1 = __importDefault(require("./Referrals"));
const SiteSettings_1 = __importDefault(require("./SiteSettings"));
const AdminLayout = (props) => {
    const { onExitAdmin, onLogout } = props;
    const [activePage, setActivePage] = (0, react_1.useState)('dashboard');
    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: <DashboardIcon_1.DashboardIcon className="w-5 h-5"/> },
        { id: 'users', label: 'Users', icon: <UsersIcon_1.UsersIcon className="w-5 h-5"/> },
        { id: 'transactions', label: 'Transactions', icon: <TransactionsIcon_1.TransactionsIcon className="w-5 h-5"/> },
        { id: 'withdrawals', label: 'Withdrawals', icon: <WithdrawalIcon_1.WithdrawalIcon className="w-5 h-5"/> },
        { id: 'referrals', label: 'Referrals', icon: <ReferralIcon_1.ReferralIcon className="w-5 h-5"/> },
        { id: 'settings', label: 'Site Settings', icon: <SettingsIcon_1.SettingsIcon className="w-5 h-5"/> },
    ];
    const renderContent = () => {
        switch (activePage) {
            case 'dashboard':
                return <Dashboard_1.default {...props.dashboardData}/>;
            case 'users':
                return <UserManagement_1.default {...props.usersData}/>;
            case 'transactions':
                return <Transactions_1.default {...props.transactionsData}/>;
            case 'withdrawals':
                return <Withdrawals_1.default {...props.withdrawalsData}/>;
            case 'referrals':
                return <Referrals_1.default {...props.referralsData}/>;
            case 'settings':
                return <SiteSettings_1.default {...props.siteSettingsData}/>;
            default:
                return <Dashboard_1.default {...props.dashboardData}/>;
        }
    };
    return (<div className="min-h-screen bg-slate-100 flex font-sans text-slate-800">
      <aside className="w-64 bg-white flex flex-col flex-shrink-0 border-r border-slate-200">
        <div className="h-16 flex items-center justify-center px-4 border-b border-slate-200">
           <div className="text-xl font-bold text-slate-900 flex items-center">
              <EthereumLogo_1.EthereumLogo className="w-7 h-7 mr-2 text-brand-blue"/>
              Admin Panel
            </div>
        </div>
        <nav className="flex-grow px-4 py-6 space-y-2">
          {navItems.map(item => (<button key={item.id} onClick={() => setActivePage(item.id)} className={`w-full flex items-center px-4 py-2 rounded-md text-sm font-medium transition-colors ${activePage === item.id
                ? 'bg-brand-blue text-white'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}>
              {item.icon}
              <span className="ml-3">{item.label}</span>
            </button>))}
        </nav>
        <div className="px-4 py-4 border-t border-slate-200 space-y-2">
            <button onClick={onExitAdmin} className="w-full flex items-center px-4 py-2 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors">
                <HomeIcon_1.HomeIcon className="w-5 h-5"/>
                <span className="ml-3">Return to Site</span>
            </button>
            <button onClick={onLogout} className="w-full flex items-center px-4 py-2 rounded-md text-sm font-medium text-slate-600 hover:bg-red-500 hover:text-white transition-colors">
                <LogoutIcon_1.LogoutIcon className="w-5 h-5"/>
                <span className="ml-3">Logout</span>
            </button>
        </div>
      </aside>
      <main className="flex-1 overflow-auto">
        <div className="p-8">
            {renderContent()}
        </div>
      </main>
    </div>);
};
exports.default = AdminLayout;
