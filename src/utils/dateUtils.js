// Утилиты для работы с датами
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, subMonths, subWeeks } from 'date-fns';
import { ru } from 'date-fns/locale';

export const formatDate = (date, pattern = 'dd.MM.yyyy') => {
  return format(new Date(date), pattern, { locale: ru });
};

export const formatDateTime = (date) => {
  return format(new Date(date), 'dd.MM.yyyy HH:mm', { locale: ru });
};

export const getCurrentMonth = () => {
  const now = new Date();
  return {
    start: startOfMonth(now),
    end: endOfMonth(now),
  };
};

export const getCurrentWeek = () => {
  const now = new Date();
  return {
    start: startOfWeek(now, { locale: ru }),
    end: endOfWeek(now, { locale: ru }),
  };
};

export const getLastMonth = () => {
  const lastMonth = subMonths(new Date(), 1);
  return {
    start: startOfMonth(lastMonth),
    end: endOfMonth(lastMonth),
  };
};

export const getLastWeek = () => {
  const lastWeek = subWeeks(new Date(), 1);
  return {
    start: startOfWeek(lastWeek, { locale: ru }),
    end: endOfWeek(lastWeek, { locale: ru }),
  };
};

export const getDateRange = (period) => {
  switch (period) {
    case 'week':
      return getCurrentWeek();
    case 'month':
      return getCurrentMonth();
    case 'lastWeek':
      return getLastWeek();
    case 'lastMonth':
      return getLastMonth();
    default:
      return getCurrentMonth();
  }
};

export const isDateInRange = (date, startDate, endDate) => {
  const checkDate = new Date(date);
  const start = new Date(startDate);
  const end = new Date(endDate);
  return checkDate >= start && checkDate <= end;
};

