import React from 'react';
import { useTransactions } from '../store/TransactionsContext';
import { useCategories } from '../store/CategoriesContext';
import { getDateRange } from '../utils/dateUtils';
import './FilterPanel.css';

const FilterPanel = () => {
  const { filters, updateFilters, resetFilters } = useTransactions();
  const { categories } = useCategories();

  const handlePeriodChange = (period) => {
    const range = getDateRange(period);
    updateFilters({
      startDate: range.start.toISOString().split('T')[0],
      endDate: range.end.toISOString().split('T')[0],
    });
  };

  const handleTypeChange = (e) => {
    updateFilters({ type: e.target.value });
  };

  const handleCategoryChange = (e) => {
    updateFilters({ category: e.target.value });
  };

  const handleSearchChange = (e) => {
    updateFilters({ search: e.target.value });
  };

  const hasActiveFilters = 
    filters.type !== 'all' ||
    filters.category !== 'all' ||
    filters.startDate ||
    filters.endDate ||
    filters.search;

  return (
    <div className="filter-panel">
      <div className="filter-section">
        <label>Период:</label>
        <div className="button-group">
          <button onClick={() => handlePeriodChange('week')} className="filter-btn">
            Неделя
          </button>
          <button onClick={() => handlePeriodChange('month')} className="filter-btn">
            Месяц
          </button>
          <button onClick={() => handlePeriodChange('lastMonth')} className="filter-btn">
            Прошлый месяц
          </button>
        </div>
      </div>

      <div className="filter-section">
        <label htmlFor="type-filter">Тип:</label>
        <select id="type-filter" value={filters.type} onChange={handleTypeChange}>
          <option value="all">Все</option>
          <option value="income">Доходы</option>
          <option value="expense">Расходы</option>
        </select>
      </div>

      <div className="filter-section">
        <label htmlFor="category-filter">Категория:</label>
        <select id="category-filter" value={filters.category} onChange={handleCategoryChange}>
          <option value="all">Все категории</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>
              {cat.icon} {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-section">
        <label htmlFor="start-date">От:</label>
        <input
          type="date"
          id="start-date"
          value={filters.startDate || ''}
          onChange={(e) => updateFilters({ startDate: e.target.value })}
        />
      </div>

      <div className="filter-section">
        <label htmlFor="end-date">До:</label>
        <input
          type="date"
          id="end-date"
          value={filters.endDate || ''}
          onChange={(e) => updateFilters({ endDate: e.target.value })}
        />
      </div>

      <div className="filter-section search">
        <label htmlFor="search">Поиск:</label>
        <input
          type="text"
          id="search"
          placeholder="Поиск по описанию..."
          value={filters.search}
          onChange={handleSearchChange}
        />
      </div>

      {hasActiveFilters && (
        <div className="filter-section">
          <button onClick={resetFilters} className="btn-reset">
            Сбросить фильтры
          </button>
        </div>
      )}
    </div>
  );
};

export default FilterPanel;

