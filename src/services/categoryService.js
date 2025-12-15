// Сервис для работы с категориями

// Категории по умолчанию
export const defaultCategories = [
  { id: '1', name: 'Продукты', type: 'expense', color: '#FF6384', icon: '🛒' },
  { id: '2', name: 'Транспорт', type: 'expense', color: '#36A2EB', icon: '🚗' },
  { id: '3', name: 'Развлечения', type: 'expense', color: '#FFCE56', icon: '🎮' },
  { id: '4', name: 'Здоровье', type: 'expense', color: '#4BC0C0', icon: '💊' },
  { id: '5', name: 'Образование', type: 'expense', color: '#9966FF', icon: '📚' },
  { id: '6', name: 'Одежда', type: 'expense', color: '#FF9F40', icon: '👔' },
  { id: '7', name: 'Коммунальные услуги', type: 'expense', color: '#FF6384', icon: '💡' },
  { id: '8', name: 'Другое', type: 'expense', color: '#C9CBCF', icon: '📦' },
  { id: '9', name: 'Зарплата', type: 'income', color: '#4BC0C0', icon: '💰' },
  { id: '10', name: 'Фриланс', type: 'income', color: '#36A2EB', icon: '💼' },
  { id: '11', name: 'Инвестиции', type: 'income', color: '#9966FF', icon: '📈' },
  { id: '12', name: 'Подарки', type: 'income', color: '#FF9F40', icon: '🎁' },
];

export const saveCategories = (categories) => {
  try {
    localStorage.setItem('categories', JSON.stringify(categories));
  } catch (error) {
    console.error('Error saving categories:', error);
  }
};

export const getCategories = () => {
  try {
    const data = localStorage.getItem('categories');
    return data ? JSON.parse(data) : defaultCategories;
  } catch (error) {
    console.error('Error loading categories:', error);
    return defaultCategories;
  }
};

export const addCategory = (categories, newCategory) => {
  const updated = [...categories, newCategory];
  saveCategories(updated);
  return updated;
};

export const updateCategory = (categories, id, updatedData) => {
  const updated = categories.map(category =>
    category.id === id ? { ...category, ...updatedData } : category
  );
  saveCategories(updated);
  return updated;
};

export const deleteCategory = (categories, id) => {
  const updated = categories.filter(category => category.id !== id);
  saveCategories(updated);
  return updated;
};

export const getCategoriesByType = (categories, type) => {
  return categories.filter(category => category.type === type);
};

export const getCategoryById = (categories, id) => {
  return categories.find(category => category.id === id);
};

