"use client"
import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LoginPage } from './components/auth/LoginPage';
import { TasksPage } from './app/TasksPage/TaskPage';

function AppContent() {
  const { currentUser } = useAuth();
  const [currentPage, setCurrentPage] = useState('login');

  useEffect(() => {
    if (currentUser) {
      setCurrentPage('tasks');
    } else {
      setCurrentPage('login');
    }
  }, [currentUser]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {currentPage === 'login' ? (
        <LoginPage onLoginSuccess={() => setCurrentPage('tasks')} />
      ) : (
        <TasksPage onLogout={() => setCurrentPage('login')} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}