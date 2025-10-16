// src/database.ts
import mysql from 'mysql2';
import dotenv from 'dotenv';
dotenv.config({ path: require('path').join(__dirname, '../../.env') });

const db = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'crypto_mining',
});

db.connect((err) => {
    if (err) {
        console.error('Database connection error:', err.stack);
        return;
    }
    console.log('Connected to MySQL!');
});

export default db;
