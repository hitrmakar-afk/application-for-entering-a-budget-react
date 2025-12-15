import React from 'react';
import './StatisticsCard.css';

const StatisticsCard = ({ title, value, icon, type }) => {
  const formatValue = (val) => {
    if (typeof val === 'number') {
      return val.toFixed(2) + ' ₽';
    }
    return val;
  };

  return (
    <div className={`statistics-card ${type}`}>
      <div className="card-header">
        <span className="card-icon">{icon}</span>
        <h3>{title}</h3>
      </div>
      <div className="card-value">{formatValue(value)}</div>
    </div>
  );
};

export default StatisticsCard;

