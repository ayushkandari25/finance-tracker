// Custom hook for managing transaction state and operations

import { useState, useEffect } from 'react';
import { Transaction, ParsedStatement, UploadedFile } from '../types';
import { apiService } from '../services/api';

export const useTransactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  // Load transactions on mount
  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getTransactions();
      setTransactions(data);
    } catch (err) {
      setError('Failed to load transactions');
      console.error('Error loading transactions:', err);
    } finally {
      setLoading(false);
    }
  };

  const uploadStatement = async (file: UploadedFile): Promise<ParsedStatement> => {
    try {
      setUploading(true);
      setError(null);

      // Validate file
      const validation = apiService.validateFile(file.file);
      if (!validation.isValid) {
        throw new Error(validation.error);
      }

      // Upload and parse
      const parsed = await apiService.uploadStatement(file);

      // Add parsed transactions to the list
      for (const transaction of parsed.transactions) {
        const newTransaction = await apiService.createTransaction(transaction);
        setTransactions(prev => [newTransaction, ...prev]);
      }

      return parsed;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Upload failed';
      setError(errorMessage);
      throw err;
    } finally {
      setUploading(false);
    }
  };

  const updateTransaction = async (id: string, updates: Partial<Transaction>) => {
    try {
      setError(null);
      const updated = await apiService.updateTransaction(id, updates);
      setTransactions(prev => 
        prev.map(t => t._id === id ? updated : t)
      );
      return updated;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Update failed';
      setError(errorMessage);
      throw err;
    }
  };

  const deleteTransaction = async (id: string) => {
    try {
      setError(null);
      await apiService.deleteTransaction(id);
      setTransactions(prev => prev.filter(t => t._id !== id));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Delete failed';
      setError(errorMessage);
      throw err;
    }
  };

  const createTransaction = async (transaction: Omit<Transaction, '_id' | 'createdAt' | 'updatedAt'>) => {
    try {
      setError(null);
      const newTransaction = await apiService.createTransaction(transaction);
      setTransactions(prev => [newTransaction, ...prev]);
      return newTransaction;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Create failed';
      setError(errorMessage);
      throw err;
    }
  };

  return {
    transactions,
    loading,
    error,
    uploading,
    uploadStatement,
    updateTransaction,
    deleteTransaction,
    createTransaction,
    refreshTransactions: loadTransactions
  };
};