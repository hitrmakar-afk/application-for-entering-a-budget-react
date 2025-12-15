// Утилиты для экспорта данных
import { formatDate } from './dateUtils';

export const exportToCSV = (transactions, categories) => {
  if (!transactions.length) {
    alert('Нет данных для экспорта');
    return;
  }

  // Заголовки CSV
  const headers = ['Дата', 'Тип', 'Категория', 'Сумма', 'Описание'];
  
  // Форматирование данных
  const rows = transactions.map(transaction => {
    const category = categories.find(cat => cat.id === transaction.category);
    return [
      formatDate(transaction.date),
      transaction.type === 'income' ? 'Доход' : 'Расход',
      category ? category.name : 'Неизвестно',
      transaction.amount,
      `"${transaction.description || ''}"`,
    ];
  });

  // Создание CSV контента
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n');

  // BOM для корректного отображения кириллицы в Excel
  const BOM = '\uFEFF';
  const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
  
  // Скачивание файла
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `transactions_${Date.now()}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportToJSON = (transactions) => {
  if (!transactions.length) {
    alert('Нет данных для экспорта');
    return;
  }

  const dataStr = JSON.stringify(transactions, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `transactions_${Date.now()}.json`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

