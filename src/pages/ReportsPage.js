import React, { useState, useMemo } from 'react';
import { useTransactions } from '../store/TransactionsContext';
import { useCategories } from '../store/CategoriesContext';
import PieChart from '../components/charts/PieChart';
import BarChart from '../components/charts/BarChart';
import LineChart from '../components/charts/LineChart';
import { format, startOfMonth, eachMonthOfInterval, subMonths } from 'date-fns';
import { ru } from 'date-fns/locale';
import './ReportsPage.css';

const ReportsPage = () => {
  const { getFilteredTransactions } = useTransactions();
  const { getCategoryById } = useCategories();
  const [period, setPeriod] = useState(6); // последние 6 месяцев

  const transactions = getFilteredTransactions();

  // Данные для графика расходов по категориям
  const expenseData = useMemo(() => {
    const expensesByCategory = {};

    transactions
      .filter(t => t.type === 'expense')
      .forEach(transaction => {
        const category = getCategoryById(transaction.category);
        if (category) {
          if (!expensesByCategory[category.id]) {
            expensesByCategory[category.id] = {
              name: category.name,
              color: category.color,
              total: 0,
            };
          }
          expensesByCategory[category.id].total += transaction.amount;
        }
      });

    const sortedCategories = Object.values(expensesByCategory)
      .sort((a, b) => b.total - a.total);

    return {
      labels: sortedCategories.map(cat => cat.name),
      datasets: [
        {
          data: sortedCategories.map(cat => cat.total),
          backgroundColor: sortedCategories.map(cat => cat.color),
          borderWidth: 2,
          borderColor: '#fff',
        },
      ],
    };
  }, [transactions, getCategoryById]);

  // Данные для графика доходов по категориям
  const incomeData = useMemo(() => {
    const incomesByCategory = {};

    transactions
      .filter(t => t.type === 'income')
      .forEach(transaction => {
        const category = getCategoryById(transaction.category);
        if (category) {
          if (!incomesByCategory[category.id]) {
            incomesByCategory[category.id] = {
              name: category.name,
              color: category.color,
              total: 0,
            };
          }
          incomesByCategory[category.id].total += transaction.amount;
        }
      });

    const sortedCategories = Object.values(incomesByCategory)
      .sort((a, b) => b.total - a.total);

    return {
      labels: sortedCategories.map(cat => cat.name),
      datasets: [
        {
          data: sortedCategories.map(cat => cat.total),
          backgroundColor: sortedCategories.map(cat => cat.color),
          borderWidth: 2,
          borderColor: '#fff',
        },
      ],
    };
  }, [transactions, getCategoryById]);

  // Данные для графика по месяцам
  const monthlyData = useMemo(() => {
    const startDate = startOfMonth(subMonths(new Date(), period - 1));
    const months = eachMonthOfInterval({
      start: startDate,
      end: new Date(),
    });

    const monthlyStats = months.map(month => {
      const monthStr = format(month, 'yyyy-MM');
      const monthTransactions = transactions.filter(t => {
        return format(new Date(t.date), 'yyyy-MM') === monthStr;
      });

      return {
        month: format(month, 'LLLL yyyy', { locale: ru }),
        income: monthTransactions
          .filter(t => t.type === 'income')
          .reduce((sum, t) => sum + t.amount, 0),
        expense: monthTransactions
          .filter(t => t.type === 'expense')
          .reduce((sum, t) => sum + t.amount, 0),
      };
    });

    return {
      labels: monthlyStats.map(m => m.month),
      datasets: [
        {
          label: 'Доходы',
          data: monthlyStats.map(m => m.income),
          backgroundColor: '#4BC0C0',
          borderColor: '#4BC0C0',
          borderWidth: 2,
        },
        {
          label: 'Расходы',
          data: monthlyStats.map(m => m.expense),
          backgroundColor: '#FF6384',
          borderColor: '#FF6384',
          borderWidth: 2,
        },
      ],
    };
  }, [transactions, period]);

  // Данные для графика баланса
  const balanceData = useMemo(() => {
    const startDate = startOfMonth(subMonths(new Date(), period - 1));
    const months = eachMonthOfInterval({
      start: startDate,
      end: new Date(),
    });

    let cumulativeBalance = 0;
    const balanceStats = months.map(month => {
      const monthStr = format(month, 'yyyy-MM');
      const monthTransactions = transactions.filter(t => {
        return format(new Date(t.date), 'yyyy-MM') === monthStr;
      });

      const monthIncome = monthTransactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
      
      const monthExpense = monthTransactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

      cumulativeBalance += monthIncome - monthExpense;

      return {
        month: format(month, 'LLLL yyyy', { locale: ru }),
        balance: cumulativeBalance,
      };
    });

    return {
      labels: balanceStats.map(m => m.month),
      datasets: [
        {
          label: 'Баланс',
          data: balanceStats.map(m => m.balance),
          borderColor: '#36A2EB',
          backgroundColor: 'rgba(54, 162, 235, 0.1)',
          borderWidth: 2,
          fill: true,
          tension: 0.4,
        },
      ],
    };
  }, [transactions, period]);

  return (
    <div className="reports-page">
      <div className="page-header">
        <h1>Отчёты и аналитика</h1>
        <div className="period-selector">
          <label>Период:</label>
          <select value={period} onChange={(e) => setPeriod(Number(e.target.value))}>
            <option value={3}>3 месяца</option>
            <option value={6}>6 месяцев</option>
            <option value={12}>12 месяцев</option>
          </select>
        </div>
      </div>

      <div className="reports-grid">
        <div className="report-card">
          <h2>Расходы по категориям</h2>
          {expenseData.labels.length > 0 ? (
            <PieChart data={expenseData} />
          ) : (
            <div className="empty-chart">Нет данных о расходах</div>
          )}
        </div>

        <div className="report-card">
          <h2>Доходы по категориям</h2>
          {incomeData.labels.length > 0 ? (
            <PieChart data={incomeData} />
          ) : (
            <div className="empty-chart">Нет данных о доходах</div>
          )}
        </div>

        <div className="report-card wide">
          <h2>Доходы и расходы по месяцам</h2>
          <BarChart data={monthlyData} />
        </div>

        <div className="report-card wide">
          <h2>Изменение баланса</h2>
          <LineChart data={balanceData} />
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;

