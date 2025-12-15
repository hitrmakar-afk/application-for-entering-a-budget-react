import React, { useState } from 'react';
import { useCategories } from '../store/CategoriesContext';
import './CategoryManager.css';

const CategoryManager = () => {
  const { categories, addCategory, updateCategory, deleteCategory } = useCategories();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    type: 'expense',
    color: '#FF6384',
    icon: '📦',
  });

  const icons = ['🛒', '🚗', '🎮', '💊', '📚', '👔', '💡', '📦', '💰', '💼', '📈', '🎁', '🍔', '🏠', '✈️', '🎬'];
  const colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#C9CBCF'];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert('Введите название категории');
      return;
    }

    if (editingId) {
      updateCategory(editingId, formData);
      setEditingId(null);
    } else {
      addCategory(formData);
    }

    setFormData({
      name: '',
      type: 'expense',
      color: '#FF6384',
      icon: '📦',
    });
    setIsAdding(false);
  };

  const handleEdit = (category) => {
    setFormData({
      name: category.name,
      type: category.type,
      color: category.color,
      icon: category.icon,
    });
    setEditingId(category.id);
    setIsAdding(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Вы уверены, что хотите удалить эту категорию?')) {
      deleteCategory(id);
    }
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({
      name: '',
      type: 'expense',
      color: '#FF6384',
      icon: '📦',
    });
  };

  const expenseCategories = categories.filter(cat => cat.type === 'expense');
  const incomeCategories = categories.filter(cat => cat.type === 'income');

  return (
    <div className="category-manager">
      <div className="manager-header">
        <h2>Управление категориями</h2>
        {!isAdding && (
          <button className="btn btn-primary" onClick={() => setIsAdding(true)}>
            + Добавить категорию
          </button>
        )}
      </div>

      {isAdding && (
        <div className="category-form">
          <h3>{editingId ? 'Редактировать категорию' : 'Новая категория'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Название</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Название категории"
                  required
                />
              </div>

              <div className="form-group">
                <label>Тип</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
                >
                  <option value="expense">Расход</option>
                  <option value="income">Доход</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Иконка</label>
              <div className="icon-picker">
                {icons.map(icon => (
                  <button
                    key={icon}
                    type="button"
                    className={`icon-option ${formData.icon === icon ? 'selected' : ''}`}
                    onClick={() => setFormData(prev => ({ ...prev, icon }))}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Цвет</label>
              <div className="color-picker">
                {colors.map(color => (
                  <button
                    key={color}
                    type="button"
                    className={`color-option ${formData.color === color ? 'selected' : ''}`}
                    style={{ backgroundColor: color }}
                    onClick={() => setFormData(prev => ({ ...prev, color }))}
                  />
                ))}
              </div>
            </div>

            <div className="form-actions">
              <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                Отмена
              </button>
              <button type="submit" className="btn btn-primary">
                {editingId ? 'Сохранить' : 'Добавить'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="categories-section">
        <h3>Расходы</h3>
        <div className="category-grid">
          {expenseCategories.map(category => (
            <div
              key={category.id}
              className="category-card"
              style={{ borderLeftColor: category.color }}
            >
              <div className="category-info">
                <span className="category-icon-large">{category.icon}</span>
                <span className="category-name">{category.name}</span>
              </div>
              <div className="category-actions">
                <button className="btn-icon" onClick={() => handleEdit(category)}>✏️</button>
                <button className="btn-icon" onClick={() => handleDelete(category.id)}>🗑️</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="categories-section">
        <h3>Доходы</h3>
        <div className="category-grid">
          {incomeCategories.map(category => (
            <div
              key={category.id}
              className="category-card"
              style={{ borderLeftColor: category.color }}
            >
              <div className="category-info">
                <span className="category-icon-large">{category.icon}</span>
                <span className="category-name">{category.name}</span>
              </div>
              <div className="category-actions">
                <button className="btn-icon" onClick={() => handleEdit(category)}>✏️</button>
                <button className="btn-icon" onClick={() => handleDelete(category.id)}>🗑️</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryManager;

