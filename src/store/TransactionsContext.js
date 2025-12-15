import React, { createContext, useState, useContext, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import * as transactionService from '../services/transactionService';

const TransactionsContext = createContext();

export const useTransactions = () => {
  const context = useContext(TransactionsContext);
  if (!context) {
    throw new Error('useTransactions must be used within TransactionsProvider');
  }
  return context;
};

export const TransactionsProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [filters, setFilters] = useState({
    type: 'all',
    category: 'all',
    startDate: null,
    endDate: null,
    search: '',
  });
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');

  // Загрузка транзакций при монтировании
  useEffect(() => {
    const loadedTransactions = transactionService.getTransactions();
    setTransactions(loadedTransactions);
  }, []);

  // Добавление транзакции
  const addTransaction = (transactionData) => {
    const newTransaction = {
      id: uuidv4(),
      ...transactionData,
      createdAt: new Date().toISOString(),
    };
    const updated = transactionService.addTransaction(transactions, newTransaction);
    setTransactions(updated);
  };

  // Обновление транзакции
  const updateTransaction = (id, updatedData) => {
    const updated = transactionService.updateTransaction(transactions, id, updatedData);
    setTransactions(updated);
  };

  // Удаление транзакции
  const deleteTransaction = (id) => {
    const updated = transactionService.deleteTransaction(transactions, id);
    setTransactions(updated);
  };

  // Получение отфильтрованных и отсортированных транзакций
  const getFilteredTransactions = () => {
    let filtered = transactionService.filterTransactions(transactions, filters);
    return transactionService.sortTransactions(filtered, sortBy, sortOrder);
  };

  // Обновление фильтров
  const updateFilters = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  // Сброс фильтров
  const resetFilters = () => {
    setFilters({
      type: 'all',
      category: 'all',
      startDate: null,
      endDate: null,
      search: '',
    });
  };

  // Статистика
  const getStatistics = () => {
    const filtered = getFilteredTransactions();
    return {
      balance: transactionService.calculateBalance(filtered),
      totalIncome: transactionService.calculateTotalIncome(filtered),
      totalExpense: transactionService.calculateTotalExpense(filtered),
      transactionsCount: filtered.length,
    };
  };

  // Получение транзакций по категориям
  const getTransactionsByCategory = () => {
    const filtered = getFilteredTransactions();
    const byCategory = {};

    filtered.forEach(transaction => {
      if (!byCategory[transaction.category]) {
        byCategory[transaction.category] = {
          count: 0,
          total: 0,
          transactions: [],
        };
      }
      byCategory[transaction.category].count++;
      byCategory[transaction.category].total += transaction.amount;
      byCategory[transaction.category].transactions.push(transaction);
    });

    return byCategory;
  };

  const value = {
    transactions,
    filters,
    sortBy,
    sortOrder,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    getFilteredTransactions,
    updateFilters,
    resetFilters,
    setSortBy,
    setSortOrder,
    getStatistics,
    getTransactionsByCategory,
  };

  return (
    <TransactionsContext.Provider value={value}>
      {children}
    </TransactionsContext.Provider>
  );
};

