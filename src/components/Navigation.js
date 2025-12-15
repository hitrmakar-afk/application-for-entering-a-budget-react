import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navigation.css';

const Navigation = () => {
  return (
    <nav className="navigation">
      <div className="nav-brand">
        <span className="logo">💰</span>
        <h1>Budget Tracker</h1>
      </div>
      <ul className="nav-links">
        <li>
          <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
            <span className="nav-icon">📊</span>
            <span>Дашборд</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/transactions" className={({ isActive }) => isActive ? 'active' : ''}>
            <span className="nav-icon">💳</span>
            <span>Транзакции</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/categories" className={({ isActive }) => isActive ? 'active' : ''}>
            <span className="nav-icon">📁</span>
            <span>Категории</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/reports" className={({ isActive }) => isActive ? 'active' : ''}>
            <span className="nav-icon">📈</span>
            <span>Отчёты</span>
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;

