// Utility functions for financial calculations and data processing

import { Transaction, DashboardSummary, CategorySummary, MonthlySpending } from '../types';
import { format, parseISO, startOfMonth, getMonth, getYear } from 'date-fns';

export const calculateDashboardSummary = (transactions: Transaction[]): DashboardSummary => {
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = Math.abs(
    transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)
  );

  const netBalance = totalIncome - totalExpenses;

  // Find top expense category
  const expenseCategories = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      const amount = Math.abs(t.amount);
      acc[t.category] = (acc[t.category] || 0) + amount;
      return acc;
    }, {} as Record<string, number>);

  const topCategoryEntry = Object.entries(expenseCategories)
    .sort(([, a], [, b]) => b - a)[0];

  const topCategory = topCategoryEntry
    ? { name: topCategoryEntry[0] as any, amount: topCategoryEntry[1] }
    : { name: 'other' as any, amount: 0 };

  return {
    totalIncome,
    totalExpenses,
    netBalance,
    transactionCount: transactions.length,
    topCategory
  };
};

export const calculateCategorySummary = (transactions: Transaction[]): CategorySummary[] => {
  const expenseTransactions = transactions.filter(t => t.type === 'expense');
  const totalExpenses = expenseTransactions.reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const categoryTotals = expenseTransactions.reduce((acc, t) => {
    const amount = Math.abs(t.amount);
    if (!acc[t.category]) {
      acc[t.category] = { amount: 0, count: 0 };
    }
    acc[t.category].amount += amount;
    acc[t.category].count += 1;
    return acc;
  }, {} as Record<string, { amount: number; count: number }>);

  return Object.entries(categoryTotals)
    .map(([category, data]) => ({
      category: category as any,
      amount: data.amount,
      count: data.count,
      percentage: totalExpenses > 0 ? (data.amount / totalExpenses) * 100 : 0
    }))
    .sort((a, b) => b.amount - a.amount);
};

export const calculateMonthlySpending = (transactions: Transaction[]): MonthlySpending[] => {
  const monthlyData = transactions.reduce((acc, t) => {
    const date = parseISO(t.date);
    const monthKey = format(startOfMonth(date), 'yyyy-MM');
    const monthLabel = format(date, 'MMM yyyy');

    if (!acc[monthKey]) {
      acc[monthKey] = {
        month: monthLabel,
        amount: 0,
        income: 0,
        expenses: 0
      };
    }

    if (t.type === 'income') {
      acc[monthKey].income += t.amount;
      acc[monthKey].amount += t.amount;
    } else if (t.type === 'expense') {
      const expense = Math.abs(t.amount);
      acc[monthKey].expenses += expense;
      acc[monthKey].amount -= expense;
    }

    return acc;
  }, {} as Record<string, MonthlySpending>);

  return Object.values(monthlyData)
    .sort((a, b) => a.month.localeCompare(b.month));
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
};

export const formatDate = (dateString: string): string => {
  return format(parseISO(dateString), 'MMM dd, yyyy');
};

export const getCategoryColor = (category: string): string => {
  const colors: Record<string, string> = {
    food: '#10B981',
    utilities: '#3B82F6',
    entertainment: '#8B5CF6',
    transportation: '#F59E0B',
    healthcare: '#EF4444',
    shopping: '#EC4899',
    salary: '#059669',
    freelance: '#0891B2',
    investment: '#7C3AED',
    transfer: '#6B7280',
    other: '#9CA3AF'
  };
  return colors[category] || colors.other;
};

export const getCategoryIcon = (category: string): string => {
  const icons: Record<string, string> = {
    food: '🍽️',
    utilities: '⚡',
    entertainment: '🎬',
    transportation: '🚗',
    healthcare: '🏥',
    shopping: '🛍️',
    salary: '💼',
    freelance: '💻',
    investment: '📈',
    transfer: '🔄',
    other: '📋'
  };
  return icons[category] || icons.other;
};