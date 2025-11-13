import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../constants/routes';

const Header = () => (
  <header className="bg-white shadow p-4 flex justify-between items-center">
    <h1 className="text-xl font-bold text-blue-600">Election Dashboard</h1>
    <nav className="space-x-4">
      <Link to={ROUTES.HOME} className="text-gray-700 hover:text-blue-600">Home</Link>
      <Link to={ROUTES.ADMIN} className="text-gray-700 hover:text-blue-600">Admin Panel</Link>
    </nav>
  </header>
);

export default Header;
