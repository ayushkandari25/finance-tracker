// Core TypeScript types for the Finance Tracker application

export interface Transaction {
  _id: string;
  date: string;
  amount: number;
  description: string;
  merchant: string;
  category: TransactionCategory;
  type: TransactionType;
  userId?: string;
  createdAt: string;
  updatedAt: string;
}

export type TransactionType = 'income' | 'expense' | 'transfer';

export type TransactionCategory = 
  | 'food'
  | 'utilities'
  | 'entertainment'
  | 'transportation'
  | 'healthcare'
  | 'shopping'
  | 'salary'
  | 'freelance'
  | 'investment'
  | 'transfer'
  | 'other';

export interface UploadedFile {
  file: File;
  name: string;
  size: number;
  type: string;
}

export interface ParsedStatement {
  transactions: Omit<Transaction, '_id' | 'createdAt' | 'updatedAt'>[];
  summary: {
    totalTransactions: number;
    dateRange: {
      start: string;
      end: string;
    };
  };
}

export interface DashboardSummary {
  totalIncome: number;
  totalExpenses: number;
  netBalance: number;
  transactionCount: number;
  topCategory: {
    name: TransactionCategory;
    amount: number;
  };
}

export interface CategorySummary {
  category: TransactionCategory;
  amount: number;
  count: number;
  percentage: number;
}

export interface MonthlySpending {
  month: string;
  amount: number;
  income: number;
  expenses: number;
}