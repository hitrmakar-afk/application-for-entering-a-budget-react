// Сервис для работы с транзакциями в localStorage

export const saveTransactions = (transactions) => {
  try {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  } catch (error) {
    console.error('Error saving transactions:', error);
  }
};

export const getTransactions = () => {
  try {
    const data = localStorage.getItem('transactions');
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading transactions:', error);
    return [];
  }
};

export const addTransaction = (transactions, newTransaction) => {
  const updated = [...transactions, newTransaction];
  saveTransactions(updated);
  return updated;
};

export const updateTransaction = (transactions, id, updatedData) => {
  const updated = transactions.map(transaction =>
    transaction.id === id ? { ...transaction, ...updatedData } : transaction
  );
  saveTransactions(updated);
  return updated;
};

export const deleteTransaction = (transactions, id) => {
  const updated = transactions.filter(transaction => transaction.id !== id);
  saveTransactions(updated);
  return updated;
};

// Фильтрация транзакций
export const filterTransactions = (transactions, filters) => {
  let filtered = [...transactions];

  // Фильтр по типу (доход/расход)
  if (filters.type && filters.type !== 'all') {
    filtered = filtered.filter(t => t.type === filters.type);
  }

  // Фильтр по категории
  if (filters.category && filters.category !== 'all') {
    filtered = filtered.filter(t => t.category === filters.category);
  }

  // Фильтр по дате
  if (filters.startDate) {
    filtered = filtered.filter(t => new Date(t.date) >= new Date(filters.startDate));
  }

  if (filters.endDate) {
    filtered = filtered.filter(t => new Date(t.date) <= new Date(filters.endDate));
  }

  // Поиск по описанию
  if (filters.search) {
    filtered = filtered.filter(t =>
      t.description.toLowerCase().includes(filters.search.toLowerCase())
    );
  }

  return filtered;
};

// Сортировка транзакций
export const sortTransactions = (transactions, sortBy = 'date', order = 'desc') => {
  return [...transactions].sort((a, b) => {
    let comparison = 0;
    
    if (sortBy === 'date') {
      comparison = new Date(a.date) - new Date(b.date);
    } else if (sortBy === 'amount') {
      comparison = a.amount - b.amount;
    }

    return order === 'asc' ? comparison : -comparison;
  });
};

// Расчет статистики
export const calculateBalance = (transactions) => {
  return transactions.reduce((acc, transaction) => {
    return transaction.type === 'income'
      ? acc + transaction.amount
      : acc - transaction.amount;
  }, 0);
};

export const calculateTotalIncome = (transactions) => {
  return transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
};

export const calculateTotalExpense = (transactions) => {
  return transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
};

