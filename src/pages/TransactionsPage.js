import React, { useState } from 'react';
import TransactionList from '../components/TransactionList';
import FilterPanel from '../components/FilterPanel';
import TransactionForm from '../components/TransactionForm';
import { useTransactions } from '../store/TransactionsContext';
import { exportToCSV, exportToJSON } from '../utils/exportUtils';
import { useCategories } from '../store/CategoriesContext';
import './TransactionsPage.css';

const TransactionsPage = () => {
  const [showForm, setShowForm] = useState(false);
  const { getFilteredTransactions } = useTransactions();
  const { categories } = useCategories();

  const handleExportCSV = () => {
    const transactions = getFilteredTransactions();
    exportToCSV(transactions, categories);
  };

  const handleExportJSON = () => {
    const transactions = getFilteredTransactions();
    exportToJSON(transactions);
  };

  return (
    <div className="transactions-page">
      <div className="page-header">
        <h1>Транзакции</h1>
        <div className="header-actions">
          <button className="btn btn-secondary" onClick={handleExportCSV}>
            📥 Экспорт CSV
          </button>
          <button className="btn btn-secondary" onClick={handleExportJSON}>
            📥 Экспорт JSON
          </button>
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            + Добавить транзакцию
          </button>
        </div>
      </div>

      <FilterPanel />
      
      <TransactionList />

      {showForm && (
        <TransactionForm onClose={() => setShowForm(false)} />
      )}
    </div>
  );
};

export default TransactionsPage;

