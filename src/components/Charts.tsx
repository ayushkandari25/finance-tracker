import React from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { CategorySummary, MonthlySpending } from '../types';
import { formatCurrency, getCategoryColor } from '../utils/calculations';

interface ChartsProps {
  categorySummary: CategorySummary[];
  monthlySpending: MonthlySpending[];
}

export const Charts: React.FC<ChartsProps> = ({ categorySummary, monthlySpending }) => {
  // Custom tooltip for pie chart
  const renderPieTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium">{data.name}</p>
          <p className="text-sm text-gray-600">
            Amount: <span className="font-medium">{formatCurrency(data.value)}</span>
          </p>
          <p className="text-sm text-gray-600">
            Percentage: <span className="font-medium">{data.payload.percentage.toFixed(1)}%</span>
          </p>
        </div>
      );
    }
    return null;
  };

  // Custom tooltip for bar chart
  const renderBarTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.dataKey === 'income' ? 'Income' : 
               entry.dataKey === 'expenses' ? 'Expenses' : 'Net'}: {' '}
              <span className="font-medium">{formatCurrency(entry.value)}</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Expense Categories Pie Chart */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Expense Categories
        </h3>
        
        {categorySummary.length > 0 ? (
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categorySummary}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ category, percentage }) => `${category} ${percentage.toFixed(1)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="amount"
                  nameKey="category"
                >
                  {categorySummary.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={getCategoryColor(entry.category)} 
                    />
                  ))}
                </Pie>
                <Tooltip content={renderPieTooltip} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-80 flex items-center justify-center text-gray-500">
            No expense data available
          </div>
        )}

        {/* Category Legend */}
        <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
          {categorySummary.slice(0, 6).map((category) => (
            <div key={category.category} className="flex items-center">
              <div 
                className="w-3 h-3 rounded-full mr-2"
                style={{ backgroundColor: getCategoryColor(category.category) }}
              />
              <span className="capitalize">{category.category}</span>
              <span className="ml-auto font-medium">
                {formatCurrency(category.amount)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Monthly Spending Bar Chart */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Monthly Overview
        </h3>
        
        {monthlySpending.length > 0 ? (
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={monthlySpending}
                margin={{
                  top: 5,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="month" 
                  tick={{ fontSize: 12 }}
                  angle={-45}
                  textAnchor="end"
                  height={60}
                />
                <YAxis 
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip content={renderBarTooltip} />
                <Legend />
                <Bar 
                  dataKey="income" 
                  fill="#10B981" 
                  name="Income"
                  radius={[2, 2, 0, 0]}
                />
                <Bar 
                  dataKey="expenses" 
                  fill="#EF4444" 
                  name="Expenses"
                  radius={[2, 2, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-80 flex items-center justify-center text-gray-500">
            No monthly data available
          </div>
        )}

        {/* Quick Stats */}
        <div className="mt-4 grid grid-cols-3 gap-4 text-xs">
          <div className="text-center">
            <p className="text-gray-500">Avg Income</p>
            <p className="font-medium text-green-600">
              {monthlySpending.length > 0 
                ? formatCurrency(monthlySpending.reduce((sum, m) => sum + m.income, 0) / monthlySpending.length)
                : '$0'
              }
            </p>
          </div>
          <div className="text-center">
            <p className="text-gray-500">Avg Expenses</p>
            <p className="font-medium text-red-600">
              {monthlySpending.length > 0 
                ? formatCurrency(monthlySpending.reduce((sum, m) => sum + m.expenses, 0) / monthlySpending.length)
                : '$0'
              }
            </p>
          </div>
          <div className="text-center">
            <p className="text-gray-500">Savings Rate</p>
            <p className="font-medium text-blue-600">
              {monthlySpending.length > 0 
                ? `${Math.round((monthlySpending.reduce((sum, m) => sum + (m.income - m.expenses), 0) / monthlySpending.reduce((sum, m) => sum + m.income, 0)) * 100)}%`
                : '0%'
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};