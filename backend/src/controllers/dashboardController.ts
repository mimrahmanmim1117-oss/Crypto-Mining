import { RowDataPacket } from 'mysql2';
import db from '../database';
import { Request, Response } from 'express';



export const getDashboardData = (req: Request, res: Response) => {
  interface TotalUsersResult extends RowDataPacket {
    totalUsers: number;
  }

  interface TotalTransactionsResult extends RowDataPacket {
    totalTransactions: number;
  }

  const dashboardData: any = {};

  db.query<TotalUsersResult[]>('SELECT COUNT(*) AS totalUsers FROM users', (err, usersResult) => {
    if (err) return res.status(500).json({ message: 'Error fetching users' });

    // TypeScript now knows usersResult[0].totalUsers is a number
    dashboardData.totalUsers = usersResult[0].totalUsers;

    db.query<TotalTransactionsResult[]>('SELECT COUNT(*) AS totalTransactions FROM transactions', (err, txResult) => {
      if (err) return res.status(500).json({ message: 'Error fetching transactions' });

      dashboardData.totalTransactions = txResult[0].totalTransactions;

      res.json(dashboardData);
    });
  });
};
