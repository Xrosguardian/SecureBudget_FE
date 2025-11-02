import React from "react";
import { AuthProvider } from "./contexts/AuthProvider"; // Updated import
import { useAuth } from "./hooks/useAuth";
import Login from "./components/Auth/Login";
import Dashboard from "./components/Dashboard/Dashboard";
import "./index.css";

function AppContent() {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex items-center gap-3">
          <div className="loading-spinner"></div>
          <div className="text-lg text-gray-600">Loading SecureBudget...</div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Login />;
  }

  return <Dashboard user={user} />;
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
