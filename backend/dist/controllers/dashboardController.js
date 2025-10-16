"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDashboardData = void 0;
const database_1 = __importDefault(require("../database"));
const getDashboardData = (req, res) => {
    const dashboardData = {};
    database_1.default.query('SELECT COUNT(*) AS totalUsers FROM users', (err, usersResult) => {
        if (err)
            return res.status(500).json({ message: 'Error fetching users' });
        // TypeScript now knows usersResult[0].totalUsers is a number
        dashboardData.totalUsers = usersResult[0].totalUsers;
        database_1.default.query('SELECT COUNT(*) AS totalTransactions FROM transactions', (err, txResult) => {
            if (err)
                return res.status(500).json({ message: 'Error fetching transactions' });
            dashboardData.totalTransactions = txResult[0].totalTransactions;
            res.json(dashboardData);
        });
    });
};
exports.getDashboardData = getDashboardData;
