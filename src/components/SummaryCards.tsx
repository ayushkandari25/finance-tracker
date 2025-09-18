
import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, CreditCard } from 'lucide-react';
import { DashboardSummary } from '../types';
import { formatCurrency, getCategoryIcon } from '../utils/calculations';

interface SummaryCardsProps {
  summary: DashboardSummary;
}

export const SummaryCards: React.FC<SummaryCardsProps> = ({ summary }) => {
  const cards = [
    {
      title: 'Total Income',
      value: formatCurrency(summary.totalIncome),
      change: '+12.3%',
      changeType: 'positive' as const,
      icon: TrendingUp,
      color: 'green'
    },
    {
      title: 'Total Expenses',
      value: formatCurrency(summary.totalExpenses),
      change: '+5.7%',
      changeType: 'negative' as const,
      icon: TrendingDown,
      color: 'red'
    },
    {
      title: 'Net Balance',
      value: formatCurrency(summary.netBalance),
      change: summary.netBalance >= 0 ? 'Positive' : 'Negative',
      changeType: summary.netBalance >= 0 ? 'positive' as const : 'negative' as const,
      icon: DollarSign,
      color: summary.netBalance >= 0 ? 'green' : 'red'
    },
    {
      title: 'Top Category',
      value: `${getCategoryIcon(summary.topCategory.name)} ${summary.topCategory.name}`,
      change: formatCurrency(summary.topCategory.amount),
      changeType: 'neutral' as const,
      icon: CreditCard,
      color: 'blue'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, index) => {
        const Icon = card.icon;
        
        return (
          <div
            key={index}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`
                p-2 rounded-lg
                ${card.color === 'green' ? 'bg-green-100' : ''}
                ${card.color === 'red' ? 'bg-red-100' : ''}
                ${card.color === 'blue' ? 'bg-blue-100' : ''}
              `}>
                <Icon className={`
                  h-5 w-5
                  ${card.color === 'green' ? 'text-green-600' : ''}
                  ${card.color === 'red' ? 'text-red-600' : ''}
                  ${card.color === 'blue' ? 'text-blue-600' : ''}
                `} />
              </div>
              
              <span className={`
                text-xs font-medium px-2 py-1 rounded-full
                ${card.changeType === 'positive' ? 'bg-green-100 text-green-800' : ''}
                ${card.changeType === 'negative' ? 'bg-red-100 text-red-800' : ''}
                ${card.changeType === 'neutral' ? 'bg-gray-100 text-gray-800' : ''}
              `}>
                {card.change}
              </span>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-600 mb-1">
                {card.title}
              </h3>
              <p className="text-2xl font-bold text-gray-900">
                {card.value}
              </p>
            </div>

            {index === 3 && (
              <div className="mt-3 text-xs text-gray-500">
                Your highest expense category
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};