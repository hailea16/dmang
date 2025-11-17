import React, { useState, useMemo } from "react";
import { Search, Filter, Download, Eye, MoreVertical, ChevronLeft, ChevronRight } from "lucide-react";

export const TransactionsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Sample transactions data - moved inside useMemo to avoid dependency issues
  const transactions = useMemo(() => [
    {
      id: "TXN001",
      customer: "John Smith",
      email: "john.smith@email.com",
      amount: 299.99,
      date: "2024-01-15",
      status: "completed",
      method: "credit_card",
      items: 2
    },
    {
      id: "TXN002",
      customer: "Sarah Johnson",
      email: "sarah.j@email.com",
      amount: 159.50,
      date: "2024-01-14",
      status: "completed",
      method: "paypal",
      items: 1
    },
    {
      id: "TXN003",
      customer: "Mike Davis",
      email: "mike.davis@email.com",
      amount: 599.00,
      date: "2024-01-14",
      status: "pending",
      method: "credit_card",
      items: 1
    },
    {
      id: "TXN004",
      customer: "Emily Wilson",
      email: "emily.w@email.com",
      amount: 89.99,
      date: "2024-01-13",
      status: "failed",
      method: "debit_card",
      items: 3
    },
    {
      id: "TXN005",
      customer: "Alex Brown",
      email: "alex.brown@email.com",
      amount: 1299.00,
      date: "2024-01-12",
      status: "completed",
      method: "bank_transfer",
      items: 1
    },
    {
      id: "TXN006",
      customer: "Lisa Taylor",
      email: "lisa.t@email.com",
      amount: 45.50,
      date: "2024-01-12",
      status: "refunded",
      method: "credit_card",
      items: 2
    },
    {
      id: "TXN007",
      customer: "David Miller",
      email: "david.m@email.com",
      amount: 799.99,
      date: "2024-01-11",
      status: "completed",
      method: "paypal",
      items: 1
    },
    {
      id: "TXN008",
      customer: "Jennifer Lee",
      email: "jennifer.lee@email.com",
      amount: 234.75,
      date: "2024-01-10",
      status: "pending",
      method: "credit_card",
      items: 4
    },
    {
      id: "TXN009",
      customer: "Robert Wilson",
      email: "robert.w@email.com",
      amount: 345.25,
      date: "2024-01-09",
      status: "completed",
      method: "debit_card",
      items: 2
    },
    {
      id: "TXN010",
      customer: "Maria Garcia",
      email: "maria.g@email.com",
      amount: 567.80,
      date: "2024-01-08",
      status: "completed",
      method: "paypal",
      items: 1
    }
  ], []); // Empty dependency array since this data never changes

  // Filter transactions based on search and filters
  const filteredTransactions = useMemo(() => {
    return transactions.filter(transaction => {
      const matchesSearch = 
        transaction.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        transaction.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        transaction.email.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === "all" || transaction.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter, transactions]);

  // Pagination logic
  const paginatedTransactions = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredTransactions.slice(startIndex, endIndex);
  }, [filteredTransactions, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);

  // Reset to first page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, statusFilter]);

  // Export functionality
  const handleExport = () => {
    // Create CSV content
    const headers = ['Transaction ID', 'Customer', 'Email', 'Amount', 'Date', 'Status', 'Payment Method', 'Items'];
    const csvContent = [
      headers.join(','),
      ...filteredTransactions.map(transaction => [
        transaction.id,
        `"${transaction.customer}"`,
        `"${transaction.email}"`,
        transaction.amount,
        transaction.date,
        transaction.status,
        transaction.method,
        transaction.items
      ].join(','))
    ].join('\n');

    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `transactions_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Show success message (you can replace this with a toast notification)
    alert(`Exported ${filteredTransactions.length} transactions successfully!`);
  };

  // Get status color
  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "failed":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      case "refunded":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
    }
  };

  // Get payment method icon/text
  const getPaymentMethod = (method) => {
    switch (method) {
      case "credit_card":
        return "💳 Credit Card";
      case "debit_card":
        return "💳 Debit Card";
      case "paypal":
        return "🔵 PayPal";
      case "bank_transfer":
        return "🏦 Bank Transfer";
      default:
        return method;
    }
  };

  // Calculate totals
  const totals = useMemo(() => {
    const completed = filteredTransactions.filter(t => t.status === "completed");
    const totalRevenue = completed.reduce((sum, t) => sum + t.amount, 0);
    const averageOrder = completed.length > 0 ? totalRevenue / completed.length : 0;
    
    return {
      totalTransactions: filteredTransactions.length,
      totalRevenue,
      averageOrder,
      completedTransactions: completed.length
    };
  }, [filteredTransactions]);

  // Pagination controls
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const renderPaginationButtons = () => {
    const buttons = [];
    const maxVisiblePages = 5;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    // Previous button
    buttons.push(
      <button
        key="prev"
        onClick={() => goToPage(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
      >
        <ChevronLeft className="w-4 h-4" />
        Previous
      </button>
    );

    // Page numbers
    for (let i = startPage; i <= endPage; i++) {
      buttons.push(
        <button
          key={i}
          onClick={() => goToPage(i)}
          className={`px-3 py-2 rounded-lg border ${
            currentPage === i
              ? "bg-blue-600 border-blue-600 text-white"
              : "border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700"
          }`}
        >
          {i}
        </button>
      );
    }

    // Next button
    buttons.push(
      <button
        key="next"
        onClick={() => goToPage(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
      >
        Next
        <ChevronRight className="w-4 h-4" />
      </button>
    );

    return buttons;
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm p-4">
          <div className="text-sm text-slate-500 dark:text-slate-400">Total Transactions</div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {totals.totalTransactions}
          </div>
        </div>
        
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm p-4">
          <div className="text-sm text-slate-500 dark:text-slate-400">Total Revenue</div>
          <div className="text-2xl font-bold text-green-600 dark:text-green-400 mt-1">
            ${totals.totalRevenue.toFixed(2)}
          </div>
        </div>
        
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm p-4">
          <div className="text-sm text-slate-500 dark:text-slate-400">Avg. Order Value</div>
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1">
            ${totals.averageOrder.toFixed(2)}
          </div>
        </div>
        
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm p-4">
          <div className="text-sm text-slate-500 dark:text-slate-400">Completed</div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {totals.completedTransactions}
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm p-4">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
          <div className="flex items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 lg:flex-none">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search transactions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white w-full lg:w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 w-full lg:w-auto">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
              <option value="refunded">Refunded</option>
            </select>

            <select
              value={itemsPerPage}
              onChange={(e) => setItemsPerPage(Number(e.target.value))}
              className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value={5}>5 per page</option>
              <option value={10}>10 per page</option>
              <option value={20}>20 per page</option>
              <option value={50}>50 per page</option>
            </select>

            <button 
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm p-4 overflow-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-sm text-slate-500 dark:text-slate-400 border-b dark:border-slate-700">
              <th className="p-3 font-medium">Transaction ID</th>
              <th className="p-3 font-medium">Customer</th>
              <th className="p-3 font-medium">Date</th>
              <th className="p-3 font-medium">Amount</th>
              <th className="p-3 font-medium">Items</th>
              <th className="p-3 font-medium">Payment Method</th>
              <th className="p-3 font-medium">Status</th>
              <th className="p-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedTransactions.map((transaction) => (
              <tr key={transaction.id} className="border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50">
                <td className="p-3">
                  <div className="font-mono text-sm text-blue-600 dark:text-blue-400">
                    {transaction.id}
                  </div>
                </td>
                <td className="p-3">
                  <div className="text-slate-900 dark:text-white font-medium">
                    {transaction.customer}
                  </div>
                  <div className="text-sm text-slate-500 dark:text-slate-400">
                    {transaction.email}
                  </div>
                </td>
                <td className="p-3 text-slate-900 dark:text-white">
                  {new Date(transaction.date).toLocaleDateString()}
                </td>
                <td className="p-3">
                  <div className="font-semibold text-slate-900 dark:text-white">
                    ${transaction.amount.toFixed(2)}
                  </div>
                </td>
                <td className="p-3 text-slate-900 dark:text-white text-center">
                  {transaction.items}
                </td>
                <td className="p-3 text-slate-900 dark:text-white">
                  {getPaymentMethod(transaction.method)}
                </td>
                <td className="p-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}>
                    {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                  </span>
                </td>
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <button className="p-2 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 rounded-lg transition-colors">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredTransactions.length === 0 && (
          <div className="text-center py-12">
            <div className="text-slate-400 dark:text-slate-500 text-lg mb-2">
              No transactions found
            </div>
            <div className="text-slate-500 dark:text-slate-400 text-sm">
              Try adjusting your search or filters
            </div>
          </div>
        )}
      </div>

      {/* Pagination */}
      {filteredTransactions.length > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-slate-800 rounded-2xl shadow-sm p-4">
          <div className="text-sm text-slate-500 dark:text-slate-400">
            Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredTransactions.length)} of {filteredTransactions.length} transactions
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {renderPaginationButtons()}
          </div>
        </div>
      )}
    </div>
  );
};