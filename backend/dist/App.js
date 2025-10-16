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
// frontend/src/App.tsx
const react_1 = __importStar(require("react"));
const axios_1 = __importDefault(require("axios"));
const App = () => {
    const [dashboardData, setDashboardData] = (0, react_1.useState)(null);
    const [loading, setLoading] = (0, react_1.useState)(true);
    // Fetch data from backend API when the component mounts
    (0, react_1.useEffect)(() => {
        axios_1.default
            .get('http://localhost:5000/api/dashboard/home') // Backend API endpoint
            .then((response) => {
            setDashboardData(response.data);
        })
            .catch((error) => {
            console.error('Error fetching data:', error);
        })
            .finally(() => {
            setLoading(false);
        });
    }, []);
    if (loading) {
        return <div>Loading...</div>;
    }
    return (<div>
      <h1>Dashboard</h1>
      <p>Total Users: {dashboardData === null || dashboardData === void 0 ? void 0 : dashboardData.totalUsers}</p>
      <p>Total Transactions: {dashboardData === null || dashboardData === void 0 ? void 0 : dashboardData.totalTransactions}</p>
      {/* Add more data rendering here */}
    </div>);
};
exports.default = App;
