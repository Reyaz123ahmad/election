import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import AdminPanel from './pages/AdminPanel';
import { ROUTES } from './constants/routes';

function App() {
  return (
    <Router>
      <Header />
      <main className="min-h-screen bg-gray-50 py-6 px-4">
        <Routes>
          <Route path={ROUTES.HOME} element={<Home />} />
          <Route path={ROUTES.ADMIN} element={<AdminPanel />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
