import React, { useState, useEffect } from "react";
import { useAuth } from "../../hooks/useAuth";
import { transactionsAPI, healthAPI } from "../../services/api";
import {
  LogOut,
  Plus,
  TrendingUp,
  TrendingDown,
  Shield,
  User,
  Activity,
} from "lucide-react";

const Dashboard = ({ user }) => {
  const [transactions, setTransactions] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTransaction, setNewTransaction] = useState({
    amount: "",
    transaction_type: "expense",
    category: "",
    description: "",
  });
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("transactions");
  const [healthStatus, setHealthStatus] = useState(null);
  const { logout } = useAuth();

  useEffect(() => {
    loadTransactions();
    checkHealth();
  }, []);

  const loadTransactions = async () => {
    try {
      const response = await transactionsAPI.getTransactions();
      setTransactions(response.data.transactions);
    } catch (error) {
      console.error("Failed to load transactions:", error);
    }
  };

  const checkHealth = async () => {
    try {
      const response = await healthAPI.checkHealth();
      setHealthStatus(response.data);
    } catch (error) {
      console.error("Health check failed:", error);
    }
  };

  const handleAddTransaction = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await transactionsAPI.createTransaction(newTransaction);
      await loadTransactions();
      setNewTransaction({
        amount: "",
        transaction_type: "expense",
        category: "",
        description: "",
      });
      setShowAddForm(false);
    } catch (error) {
      console.error("Failed to create transaction:", error);
    } finally {
      setLoading(false);
    }
  };

  const totalIncome = transactions
    .filter((t) => t.transaction_type === "income")
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);

  const totalExpenses = transactions
    .filter((t) => t.transaction_type === "expense")
    .reduce((sum, t) => sum + parseFloat(t.amount), 0);

  const balance = totalIncome - totalExpenses;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-indigo-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  SecureBudget
                </h1>
                <p className="text-sm text-gray-600">
                  Welcome back, {user.first_name}!
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              {healthStatus && (
                <div
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    healthStatus.database === "connected"
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}>
                  DB: {healthStatus.database}
                </div>
              )}
              <button
                onClick={logout}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <LogOut size={16} />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 rounded-full bg-green-100 text-green-600">
                <TrendingUp size={24} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">
                  Total Income
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  ${totalIncome.toFixed(2)}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 rounded-full bg-red-100 text-red-600">
                <TrendingDown size={24} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">
                  Total Expenses
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  ${totalExpenses.toFixed(2)}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div
                className={`p-2 rounded-full ${
                  balance >= 0
                    ? "bg-blue-100 text-blue-600"
                    : "bg-orange-100 text-orange-600"
                }`}>
                <TrendingUp size={24} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Balance</p>
                <p
                  className={`text-2xl font-bold ${
                    balance >= 0 ? "text-gray-900" : "text-orange-600"
                  }`}>
                  ${balance.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="border-b">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab("transactions")}
                className={`flex items-center gap-2 py-4 px-6 border-b-2 font-medium text-sm ${
                  activeTab === "transactions"
                    ? "border-indigo-500 text-indigo-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}>
                <Activity size={20} />
                Transactions
              </button>
              <button
                onClick={() => setActiveTab("security")}
                className={`flex items-center gap-2 py-4 px-6 border-b-2 font-medium text-sm ${
                  activeTab === "security"
                    ? "border-indigo-500 text-indigo-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}>
                <Shield size={20} />
                Security Testing
              </button>
              <button
                onClick={() => setActiveTab("profile")}
                className={`flex items-center gap-2 py-4 px-6 border-b-2 font-medium text-sm ${
                  activeTab === "profile"
                    ? "border-indigo-500 text-indigo-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}>
                <User size={20} />
                Profile
              </button>
            </nav>
          </div>
        </div>

        {/* Transactions Tab */}
        {activeTab === "transactions" && (
          <div>
            {/* Add Transaction Button */}
            <div className="mb-6">
              <button
                onClick={() => setShowAddForm(true)}
                className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
                <Plus size={20} />
                Add Transaction
              </button>
            </div>

            {/* Add Transaction Form */}
            {showAddForm && (
              <div className="bg-white rounded-lg shadow p-6 mb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Add New Transaction
                </h3>
                <form
                  onSubmit={handleAddTransaction}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Amount
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={newTransaction.amount}
                      onChange={(e) =>
                        setNewTransaction((prev) => ({
                          ...prev,
                          amount: e.target.value,
                        }))
                      }
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="0.00"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Type
                    </label>
                    <select
                      value={newTransaction.transaction_type}
                      onChange={(e) =>
                        setNewTransaction((prev) => ({
                          ...prev,
                          transaction_type: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
                      <option value="expense">Expense</option>
                      <option value="income">Income</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Category
                    </label>
                    <input
                      type="text"
                      value={newTransaction.category}
                      onChange={(e) =>
                        setNewTransaction((prev) => ({
                          ...prev,
                          category: e.target.value,
                        }))
                      }
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="e.g., Food, Salary"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Description
                    </label>
                    <input
                      type="text"
                      value={newTransaction.description}
                      onChange={(e) =>
                        setNewTransaction((prev) => ({
                          ...prev,
                          description: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="Optional description"
                    />
                  </div>

                  <div className="md:col-span-2 flex gap-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors">
                      {loading ? "Adding..." : "Add Transaction"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition-colors">
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Transactions List */}
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b">
                <h3 className="text-lg font-medium text-gray-900">
                  Recent Transactions
                </h3>
              </div>
              <div className="divide-y">
                {transactions.map((transaction) => (
                  <div key={transaction.id} className="px-6 py-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-gray-900">
                          {transaction.category}
                        </p>
                        <p className="text-sm text-gray-600">
                          {transaction.description}
                        </p>
                        <p className="text-xs text-gray-500">
                          {new Date(
                            transaction.transaction_date
                          ).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p
                          className={`font-medium ${
                            transaction.transaction_type === "income"
                              ? "text-green-600"
                              : "text-red-600"
                          }`}>
                          {transaction.transaction_type === "income"
                            ? "+"
                            : "-"}
                          ${parseFloat(transaction.amount).toFixed(2)}
                        </p>
                        <p className="text-xs text-gray-500 capitalize">
                          {transaction.transaction_type}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
                {transactions.length === 0 && (
                  <div className="px-6 py-8 text-center text-gray-500">
                    No transactions yet. Add your first transaction to get
                    started!
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Security Testing Tab */}
        {activeTab === "security" && (
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Security Testing Panel
            </h3>
            <div className="space-y-4">
              <div className="security-test-area p-4 rounded-lg">
                <h4 className="font-medium text-yellow-800 mb-2">
                  Input Validation Tests
                </h4>
                <p className="text-sm text-yellow-700">
                  Test various security scenarios like SQL injection, XSS, and
                  input validation.
                </p>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-medium text-gray-900 mb-3">
                  Test Cases Available:
                </h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• SQL Injection in login forms</li>
                  <li>• XSS in transaction descriptions</li>
                  <li>• Password strength validation</li>
                  <li>• Input length validation</li>
                  <li>• Session management testing</li>
                  <li>• Authentication bypass attempts</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === "profile" && (
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              User Profile
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <p className="mt-1 text-sm text-gray-900">{user.email}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <p className="mt-1 text-sm text-gray-900">
                  {user.first_name} {user.last_name}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Member Since
                </label>
                <p className="mt-1 text-sm text-gray-900">
                  {new Date(user.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
