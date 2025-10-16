"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const database_1 = __importDefault(require("./src/database"));
const router = express_1.default.Router();
// Fetch users data from the database
router.get('/users', (req, res) => {
    database_1.default.query('SELECT * FROM users', (err, results) => {
        if (err) {
            return res.status(500).json({ message: 'Error fetching users from database' });
        }
        res.json(results); // Send users data as response
    });
});
exports.default = router;
