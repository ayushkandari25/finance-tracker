// API service layer for backend communication
// In production, replace mock data with actual API calls

import { Transaction, ParsedStatement, UploadedFile, TransactionCategory, TransactionType } from '../types';

// Mock data for demonstration
const mockTransactions: Transaction[] = [
  {
    _id: '1',
    date: '2024-01-15',
    amount: -85.50,
    description: 'Grocery shopping at Whole Foods',
    merchant: 'Whole Foods Market',
    category: 'food',
    type: 'expense',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-15T10:30:00Z'
  },
  {
    _id: '2',
    date: '2024-01-14',
    amount: 3200.00,
    description: 'Monthly salary deposit',
    merchant: 'TechCorp Inc',
    category: 'salary',
    type: 'income',
    createdAt: '2024-01-14T09:00:00Z',
    updatedAt: '2024-01-14T09:00:00Z'
  },
  {
    _id: '3',
    date: '2024-01-13',
    amount: -120.00,
    description: 'Electric bill payment',
    merchant: 'City Electric Company',
    category: 'utilities',
    type: 'expense',
    createdAt: '2024-01-13T16:45:00Z',
    updatedAt: '2024-01-13T16:45:00Z'
  },
  {
    _id: '4',
    date: '2024-01-12',
    amount: -45.20,
    description: 'Gas station fill up',
    merchant: 'Shell Gas Station',
    category: 'transportation',
    type: 'expense',
    createdAt: '2024-01-12T08:15:00Z',
    updatedAt: '2024-01-12T08:15:00Z'
  },
  {
    _id: '5',
    date: '2024-01-11',
    amount: -299.99,
    description: 'Online shopping - Electronics',
    merchant: 'Amazon',
    category: 'shopping',
    type: 'expense',
    createdAt: '2024-01-11T14:20:00Z',
    updatedAt: '2024-01-11T14:20:00Z'
  }
];

class ApiService {
  private baseUrl = import.meta.env.VITE_REACT_APP_API_URL || 'http://localhost:5000/api';

  // Simulate API delay
  private delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Upload and parse bank statement
  async uploadStatement(file: UploadedFile): Promise<ParsedStatement> {
    await this.delay(2000); // Simulate AI processing time
    
    // Mock AI parsing response
    const mockParsedTransactions = [
      {
        date: '2024-01-20',
        amount: -67.89,
        description: 'Restaurant dinner',
        merchant: 'The Garden Bistro',
        category: 'food' as TransactionCategory,
        type: 'expense' as TransactionType
      },
      {
        date: '2024-01-19',
        amount: 500.00,
        description: 'Freelance project payment',
        merchant: 'Client XYZ',
        category: 'freelance' as TransactionCategory,
        type: 'income' as TransactionType
      }
    ];

    return {
      transactions: mockParsedTransactions,
      summary: {
        totalTransactions: mockParsedTransactions.length,
        dateRange: {
          start: '2024-01-19',
          end: '2024-01-20'
        }
      }
    };
  }

  // Get all transactions
  async getTransactions(): Promise<Transaction[]> {
    await this.delay(500);
    return [...mockTransactions];
  }

  // Create new transaction
  async createTransaction(transaction: Omit<Transaction, '_id' | 'createdAt' | 'updatedAt'>): Promise<Transaction> {
    await this.delay(300);
    const newTransaction: Transaction = {
      ...transaction,
      _id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    mockTransactions.push(newTransaction);
    return newTransaction;
  }

  // Update transaction
  async updateTransaction(id: string, updates: Partial<Transaction>): Promise<Transaction> {
    await this.delay(300);
    const index = mockTransactions.findIndex(t => t._id === id);
    if (index === -1) {
      throw new Error('Transaction not found');
    }
    
    const updatedTransaction = {
      ...mockTransactions[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    mockTransactions[index] = updatedTransaction;
    return updatedTransaction;
  }

  // Delete transaction
  async deleteTransaction(id: string): Promise<void> {
    await this.delay(300);
    const index = mockTransactions.findIndex(t => t._id === id);
    if (index === -1) {
      throw new Error('Transaction not found');
    }
    mockTransactions.splice(index, 1);
  }

  // Validate file before upload
  validateFile(file: File): { isValid: boolean; error?: string } {
    const validTypes = ['text/csv', 'application/pdf', 'text/plain'];
    const maxSize = 5 * 1024 * 1024; // 5MB

    if (!validTypes.includes(file.type)) {
      return {
        isValid: false,
        error: 'Invalid file type. Please upload CSV, PDF, or TXT files only.'
      };
    }

    if (file.size > maxSize) {
      return {
        isValid: false,
        error: 'File too large. Please upload files smaller than 5MB.'
      };
    }

    return { isValid: true };
  }
}

export const apiService = new ApiService();