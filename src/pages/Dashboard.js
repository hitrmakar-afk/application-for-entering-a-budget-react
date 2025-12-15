import React, { useState } from 'react';
import { useTransactions } from '../store/TransactionsContext';
import { useCategories } from '../store/CategoriesContext';
import StatisticsCard from '../components/StatisticsCard';
import PieChart from '../components/charts/PieChart';
import TransactionForm from '../components/TransactionForm';
import './Dashboard.css';

const Dashboard = () => {
  const { getStatistics, getFilteredTransactions, getTransactionsByCategory } = useTransactions();
  const { getCategoryById } = useCategories();
  const [showForm, setShowForm] = useState(false);

  const stats = getStatistics();
  const transactions = getFilteredTransactions().slice(0, 5);
  const transactionsByCategory = getTransactionsByCategory();

  // Подготовка данных для графика расходов по категориям
  const expenseByCategory = Object.entries(transactionsByCategory)
    .map(([categoryId, data]) => {
      const category = getCategoryById(categoryId);
      const categoryTransactions = data.transactions.filter(t => t.type === 'expense');
      const total = categoryTransactions.reduce((sum, t) => sum + t.amount, 0);
      return {
        categoryId,
        category,
        total,
      };
    })
    .filter(item => item.total > 0)
    .sort((a, b) => b.total - a.total);

  const pieChartData = {
    labels: expenseByCategory.map(item => item.category?.name || 'Неизвестно'),
    datasets: [
      {
        data: expenseByCategory.map(item => item.total),
        backgroundColor: expenseByCategory.map(item => item.category?.color || '#C9CBCF'),
        borderWidth: 2,
        borderColor: '#fff',
      },
    ],
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Дашборд</h1>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          + Добавить транзакцию
        </button>
      </div>

      <div className="statistics-grid">
        <StatisticsCard
          title="Баланс"
          value={stats.balance}
          icon="💰"
          type={stats.balance >= 0 ? 'balance' : 'negative'}
        />
        <StatisticsCard
          title="Доходы"
          value={stats.totalIncome}
          icon="📈"
          type="income"
        />
        <StatisticsCard
          title="Расходы"
          value={stats.totalExpense}
          icon="📉"
          type="expense"
        />
        <StatisticsCard
          title="Транзакций"
          value={stats.transactionsCount}
          icon="📝"
          type="count"
        />
      </div>

      <div className="dashboard-content">
        <div className="dashboard-section">
          <h2>Расходы по категориям</h2>
          <div className="chart-container">
            {expenseByCategory.length > 0 ? (
              <PieChart data={pieChartData} />
            ) : (
              <div className="empty-chart">
                <p>Нет данных о расходах</p>
              </div>
            )}
          </div>
        </div>

        <div className="dashboard-section">
          <h2>Последние транзакции</h2>
          {transactions.length > 0 ? (
            <div className="recent-transactions">
              {transactions.map(transaction => {
                const category = getCategoryById(transaction.category);
                return (
                  <div key={transaction.id} className={`transaction-item ${transaction.type}`}>
                    <div className="transaction-icon">{category?.icon}</div>
                    <div className="transaction-details">
                      <div className="transaction-category">{category?.name}</div>
                      <div className="transaction-description">{transaction.description || '—'}</div>
                    </div>
                    <div className={`transaction-amount ${transaction.type}`}>
                      {transaction.type === 'income' ? '+' : '-'}
                      {transaction.amount.toFixed(2)} ₽
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="empty-state">
              <p>Нет транзакций</p>
            </div>
          )}
        </div>
      </div>

      {showForm && (
        <TransactionForm onClose={() => setShowForm(false)} />
      )}
    </div>
  );
};

export default Dashboard;

