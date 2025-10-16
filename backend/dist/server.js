"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const dashboardRoutes_1 = __importDefault(require("./routes/dashboardRoutes"));
const userRoutes_1 = __importDefault(require("./routes/userRoutes"));
const cors_1 = __importDefault(require("cors"));
const app = (0, express_1.default)();
const port = process.env.PORT || 5000;
app.use((0, cors_1.default)()); // Allow cross-origin requests
// Example route to fetch dashboard data
app.get('/api/dashboard/home', (req, res) => {
    const dashboardData = {
        totalUsers: 100, // example data
        totalTransactions: 250, // example data
    };
    res.json(dashboardData);
});
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
// Serve static assets from src/public
app.use('/assets', express_1.default.static(path_1.default.join(__dirname, 'public')));
// API routes
app.use('/api/dashboard', dashboardRoutes_1.default);
app.use('/api/users', userRoutes_1.default);
// Serve the dashboard HTML
app.get('/', (req, res) => {
    res.sendFile(path_1.default.join(__dirname, 'views/home.html'));
});
app.listen(port, () => {
    console.log(`Backend Dashboard running at http://localhost:${port}`);
});
