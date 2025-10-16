// Backend-shared types (do not import frontend files into backend)
export type UserStatus = 'active' | 'pending' | 'blocked';

export interface UserRow {
  id: number;
  username: string;
  password: string;
  status: UserStatus;
}

export type TxType = 'deposit' | 'withdraw' | 'mining' | 'transfer';

export interface TransactionRow {
  id: number;
  userId: number;
  amount: number;
  type: TxType;
  date: Date | string;
}

// If backend needs to expose simple chart or event DTOs, define minimal versions here
export interface ChartDataPoint {
  name: string;
  value: number;
}

export type EventType = 'update' | 'announcement' | 'milestone';

export interface AppEvent {
  id: string;
  title: string;
  date: string; // ISO format
  description: string;
  type: EventType;
}

// Aggregated payload the dashboard endpoint returns
export interface DashboardData {
  totalUsers: number;
  totalTransactions: number;
  latestUsers?: Array<Pick<UserRow, 'id'|'username'|'status'>>;
  totalsByType?: Array<{ type: TxType; amount: number }>;
}
