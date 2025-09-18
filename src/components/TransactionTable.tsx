// Transaction table with editing functionality

import React, { useState } from 'react';
import { Edit2, Trash2, Save, X } from 'lucide-react';
import { Transaction, TransactionCategory, TransactionType } from '../types';
import { formatCurrency, formatDate, getCategoryIcon, getCategoryColor } from '../utils/calculations';

interface TransactionTableProps {
  transactions: Transaction[];
  onUpdateTransaction: (id: string, updates: Partial<Transaction>) => Promise<void>;
  onDeleteTransaction: (id: string) => Promise<void>;
}

export const TransactionTable: React.FC<TransactionTableProps> = ({
  transactions,
  onUpdateTransaction,
  onDeleteTransaction
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Transaction>>({});
  const [loading, setLoading] = useState<string | null>(null);

  const categories: TransactionCategory[] = [
    'food', 'utilities', 'entertainment', 'transportation', 'healthcare', 
    'shopping', 'salary', 'freelance', 'investment', 'transfer', 'other'
  ];

  const types: TransactionType[] = ['income', 'expense', 'transfer'];

  const startEditing = (transaction: Transaction) => {
    setEditingId(transaction._id);
    setEditForm({
      amount: transaction.amount,
      description: transaction.description,
      merchant: transaction.merchant,
      category: transaction.category,
      type: transaction.type,
      date: transaction.date
    });
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditForm({});
  };

  const saveTransaction = async (id: string) => {
    if (!editForm) return;
    
    try {
      setLoading(id);
      await onUpdateTransaction(id, editForm);
      setEditingId(null);
      setEditForm({});
    } catch (error) {
      console.error('Failed to update transaction:', error);
    } finally {
      setLoading(null);
    }
  };

  const deleteTransaction = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this transaction?')) {
      return;
    }

    try {
      setLoading(id);
      await onDeleteTransaction(id);
    } catch (error) {
      console.error('Failed to delete transaction:', error);
    } finally {
      setLoading(null);
    }
  };

  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
        <p className="text-gray-500 text-lg">No transactions found</p>
        <p className="text-gray-400 text-sm mt-2">Upload a bank statement to get started</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Recent Transactions</h2>
        <p className="text-sm text-gray-600">Manage and edit your transaction history</p>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Description
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Category
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Type
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Amount
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {transactions.map((transaction) => (
              <tr key={transaction._id} className="hover:bg-gray-50">
                {editingId === transaction._id ? (
                  // Edit mode
                  <>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="date"
                        value={editForm.date || ''}
                        onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
                        className="text-sm border border-gray-300 rounded px-2 py-1 w-full"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <input
                        type="text"
                        value={editForm.description || ''}
                        onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                        className="text-sm border border-gray-300 rounded px-2 py-1 w-full"
                        placeholder="Description"
                      />
                      <input
                        type="text"
                        value={editForm.merchant || ''}
                        onChange={(e) => setEditForm({ ...editForm, merchant: e.target.value })}
                        className="text-sm border border-gray-300 rounded px-2 py-1 w-full mt-1"
                        placeholder="Merchant"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <select
                        value={editForm.category || ''}
                        onChange={(e) => setEditForm({ ...editForm, category: e.target.value as TransactionCategory })}
                        className="text-sm border border-gray-300 rounded px-2 py-1 w-full"
                      >
                        {categories.map((cat) => (
                          <option key={cat} value={cat}>
                            {getCategoryIcon(cat)} {cat}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <select
                        value={editForm.type || ''}
                        onChange={(e) => setEditForm({ ...editForm, type: e.target.value as TransactionType })}
                        className="text-sm border border-gray-300 rounded px-2 py-1 w-full"
                      >
                        {types.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <input
                        type="number"
                        step="0.01"
                        value={editForm.amount || ''}
                        onChange={(e) => setEditForm({ ...editForm, amount: parseFloat(e.target.value) })}
                        className="text-sm border border-gray-300 rounded px-2 py-1 w-24 text-right"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <div className="flex justify-center space-x-2">
                        <button
                          onClick={() => saveTransaction(transaction._id)}
                          disabled={loading === transaction._id}
                          className="text-green-600 hover:text-green-700 disabled:opacity-50"
                        >
                          <Save className="h-4 w-4" />
                        </button>
                        <button
                          onClick={cancelEditing}
                          disabled={loading === transaction._id}
                          className="text-gray-600 hover:text-gray-700 disabled:opacity-50"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </>
                ) : (
                  // View mode
                  <>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatDate(transaction.date)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">
                        {transaction.description}
                      </div>
                      <div className="text-sm text-gray-500">
                        {transaction.merchant}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span 
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                        style={{ 
                          backgroundColor: `${getCategoryColor(transaction.category)}20`,
                          color: getCategoryColor(transaction.category)
                        }}
                      >
                        {getCategoryIcon(transaction.category)} {transaction.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`
                        inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize
                        ${transaction.type === 'income' ? 'bg-green-100 text-green-800' : ''}
                        ${transaction.type === 'expense' ? 'bg-red-100 text-red-800' : ''}
                        ${transaction.type === 'transfer' ? 'bg-gray-100 text-gray-800' : ''}
                      `}>
                        {transaction.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <span className={`
                        text-sm font-medium
                        ${transaction.type === 'income' ? 'text-green-600' : ''}
                        ${transaction.type === 'expense' ? 'text-red-600' : ''}
                        ${transaction.type === 'transfer' ? 'text-gray-600' : ''}
                      `}>
                        {formatCurrency(transaction.amount)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <div className="flex justify-center space-x-2">
                        <button
                          onClick={() => startEditing(transaction)}
                          disabled={loading === transaction._id}
                          className="text-blue-600 hover:text-blue-700 disabled:opacity-50"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => deleteTransaction(transaction._id)}
                          disabled={loading === transaction._id}
                          className="text-red-600 hover:text-red-700 disabled:opacity-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};