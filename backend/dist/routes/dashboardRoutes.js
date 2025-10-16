"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const dashboardController_1 = require("../controllers/dashboardController");
const router = (0, express_1.Router)();
// API route for dashboard data
router.get('/home', dashboardController_1.getDashboardData);
exports.default = router;
