import React, { useState } from 'react';
import { useTransactions } from '../store/TransactionsContext';
import { useCategories } from '../store/CategoriesContext';
import { formatDate } from '../utils/dateUtils';
import TransactionForm from './TransactionForm';
import './TransactionList.css';

const TransactionList = () => {
  const { getFilteredTransactions, deleteTransaction, sortBy, setSortBy, sortOrder, setSortOrder } = useTransactions();
  const { getCategoryById } = useCategories();
  const [editingTransaction, setEditingTransaction] = useState(null);

  const transactions = getFilteredTransactions();

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Вы уверены, что хотите удалить эту транзакцию?')) {
      deleteTransaction(id);
    }
  };

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
  };

  return (
    <div className="transaction-list">
      <div className="list-header">
        <div className="list-title">
          <h3>Транзакции</h3>
          <span className="count">{transactions.length}</span>
        </div>
      </div>

      {transactions.length === 0 ? (
        <div className="empty-state">
          <p>Нет транзакций</p>
          <p className="hint">Добавьте первую транзакцию, чтобы начать вести учет</p>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th onClick={() => handleSort('date')} className="sortable">
                  Дата {sortBy === 'date' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th>Категория</th>
                <th onClick={() => handleSort('amount')} className="sortable">
                  Сумма {sortBy === 'amount' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th>Описание</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(transaction => {
                const category = getCategoryById(transaction.category);
                return (
                  <tr key={transaction.id} className={transaction.type}>
                    <td>{formatDate(transaction.date)}</td>
                    <td>
                      <div className="category-cell">
                        <span className="category-icon">{category?.icon}</span>
                        <span>{category?.name || 'Неизвестно'}</span>
                      </div>
                    </td>
                    <td className={`amount ${transaction.type}`}>
                      {transaction.type === 'income' ? '+' : '-'}
                      {transaction.amount.toFixed(2)} ₽
                    </td>
                    <td className="description">{transaction.description || '—'}</td>
                    <td className="actions">
                      <button
                        className="btn-icon edit"
                        onClick={() => handleEdit(transaction)}
                        title="Редактировать"
                      >
                        ✏️
                      </button>
                      <button
                        className="btn-icon delete"
                        onClick={() => handleDelete(transaction.id)}
                        title="Удалить"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {editingTransaction && (
        <TransactionForm
          editTransaction={editingTransaction}
          onClose={() => setEditingTransaction(null)}
        />
      )}
    </div>
  );
};

export default TransactionList;

