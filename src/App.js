import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TransactionsProvider } from './store/TransactionsContext';
import { CategoriesProvider } from './store/CategoriesContext';
import Navigation from './components/Navigation';
import Dashboard from './pages/Dashboard';
import TransactionsPage from './pages/TransactionsPage';
import CategoriesPage from './pages/CategoriesPage';
import ReportsPage from './pages/ReportsPage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <CategoriesProvider>
        <TransactionsProvider>
          <div className="app">
            <Navigation />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/transactions" element={<TransactionsPage />} />
                <Route path="/categories" element={<CategoriesPage />} />
                <Route path="/reports" element={<ReportsPage />} />
              </Routes>
            </main>
          </div>
        </TransactionsProvider>
      </CategoriesProvider>
    </BrowserRouter>
  );
}

export default App;
