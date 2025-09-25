import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

const Layout = ({ children }) => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md">
        <div className="p-4">
          <h1 className="text-2xl font-bold text-gray-800">SaaS CRM</h1>
        </div>
        <nav className="mt-4">
          <Link
            to="/dashboard"
            className="block px-4 py-2 text-gray-700 hover:bg-gray-200"
          >
            Dashboard
          </Link>
          {user?.role === 'admin' && (
            <Link
              to="/admin/users"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-200"
            >
              Users
            </Link>
          )}
          <Link
            to="/clients"
            className="block px-4 py-2 text-gray-700 hover:bg-gray-200"
          >
            Clients
          </Link>
          <Link
            to="/appointments"
            className="block px-4 py-2 text-gray-700 hover:bg-gray-200"
          >
            Appointments
          </Link>
          <Link
            to="/chat"
            className="block px-4 py-2 text-gray-700 hover:bg-gray-200"
          >
            Chat
          </Link>
          <Link
            to="/billing"
            className="block px-4 py-2 text-gray-700 hover:bg-gray-200"
          >
            Billing
          </Link>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-sm p-4 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">Welcome, {user?.name}</h2>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
