
import React, { useMemo } from 'react';
import { Upload, RefreshCw, PlusCircle } from 'lucide-react';
import { SummaryCards } from './SummaryCards';
import { TransactionTable } from './TransactionTable';
import { Charts } from './Charts';
import { FileUpload } from './FileUpload';
import { useTransactions } from '../hooks/useTransactions';
import { 
  calculateDashboardSummary, 
  calculateCategorySummary, 
  calculateMonthlySpending 
} from '../utils/calculations';

export const Dashboard: React.FC = () => {
  const {
    transactions,
    loading,
    error,
    uploading,
    uploadStatement,
    updateTransaction,
    deleteTransaction,
    refreshTransactions
  } = useTransactions();

  const [showUpload, setShowUpload] = React.useState(false);

  // Calculate dashboard metrics
  const dashboardSummary = useMemo(() => 
    calculateDashboardSummary(transactions), [transactions]);
  
  const categorySummary = useMemo(() => 
    calculateCategorySummary(transactions), [transactions]);
  
  const monthlySpending = useMemo(() => 
    calculateMonthlySpending(transactions), [transactions]);

  const handleFileUpload = async (file: any) => {
    await uploadStatement(file);
    setShowUpload(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your financial data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Finance Tracker</h1>
              <p className="text-sm text-gray-600">AI-Powered Financial Insights</p>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => refreshTransactions()}
                disabled={loading}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                title="Refresh data"
              >
                <RefreshCw className={`h-5 w-5 ${loading ? 'animate-spin' : ''}`} />
              </button>
              
              <button
                onClick={() => setShowUpload(!showUpload)}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2"
              >
                <Upload className="h-4 w-4" />
                <span>Upload Statement</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">Error</h3>
                <p className="mt-1 text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* File Upload Section */}
        {showUpload && (
          <div className="mb-8 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Upload Bank Statement</h2>
              <button
                onClick={() => setShowUpload(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            <FileUpload onFileUpload={handleFileUpload} uploading={uploading} />
          </div>
        )}

        {/* Dashboard Content */}
        {transactions.length === 0 && !showUpload ? (
          // Empty state
          <div className="text-center py-12">
            <div className="mx-auto h-24 w-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
              <Upload className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">
              Welcome to Finance Tracker
            </h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Upload your bank statements to get AI-powered insights into your spending patterns, 
              categorize transactions automatically, and track your financial health.
            </p>
            <button
              onClick={() => setShowUpload(true)}
              className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2 mx-auto"
            >
              <Upload className="h-5 w-5" />
              <span>Upload Your First Statement</span>
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Summary Cards */}
            <SummaryCards summary={dashboardSummary} />

            {/* Charts */}
            <Charts 
              categorySummary={categorySummary} 
              monthlySpending={monthlySpending} 
            />

            {/* Transaction Table */}
            <TransactionTable
              transactions={transactions}
              onUpdateTransaction={updateTransaction}
              onDeleteTransaction={deleteTransaction}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-600">
              © 2024 Finance Tracker. Built with AI-powered transaction parsing.
            </p>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span>🔒 Secure</span>
              <span>🤖 AI-Powered</span>
              <span>📊 Insightful</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};