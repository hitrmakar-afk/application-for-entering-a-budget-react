import React, { createContext, useState, useContext, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import * as categoryService from '../services/categoryService';

const CategoriesContext = createContext();

export const useCategories = () => {
  const context = useContext(CategoriesContext);
  if (!context) {
    throw new Error('useCategories must be used within CategoriesProvider');
  }
  return context;
};

export const CategoriesProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);

  // Загрузка категорий при монтировании
  useEffect(() => {
    const loadedCategories = categoryService.getCategories();
    setCategories(loadedCategories);
  }, []);

  // Добавление категории
  const addCategory = (categoryData) => {
    const newCategory = {
      id: uuidv4(),
      ...categoryData,
    };
    const updated = categoryService.addCategory(categories, newCategory);
    setCategories(updated);
  };

  // Обновление категории
  const updateCategory = (id, updatedData) => {
    const updated = categoryService.updateCategory(categories, id, updatedData);
    setCategories(updated);
  };

  // Удаление категории
  const deleteCategory = (id) => {
    const updated = categoryService.deleteCategory(categories, id);
    setCategories(updated);
  };

  // Получение категорий по типу
  const getCategoriesByType = (type) => {
    return categoryService.getCategoriesByType(categories, type);
  };

  // Получение категории по ID
  const getCategoryById = (id) => {
    return categoryService.getCategoryById(categories, id);
  };

  const value = {
    categories,
    addCategory,
    updateCategory,
    deleteCategory,
    getCategoriesByType,
    getCategoryById,
  };

  return (
    <CategoriesContext.Provider value={value}>
      {children}
    </CategoriesContext.Provider>
  );
};

