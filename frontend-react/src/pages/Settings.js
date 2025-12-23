import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Settings = () => {
  const { userEmail, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
      navigate('/login');
    }
  };

  return (
    <div className="min-h-screen bg-khatabook-light">
      <div className="bg-white shadow-sm border-b border-gray-200 px-4 py-4">
        <div className="flex items-center">
          <button onClick={() => navigate('/home')} className="mr-4 text-text-secondary hover:text-text-primary">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-xl font-bold text-text-primary">Settings</h1>
        </div>
      </div>

      <div className="px-4 pt-4">
        <div className="bg-white rounded-card p-4 mb-4 shadow-sm">
          <h2 className="font-semibold text-text-primary mb-4">Account</h2>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-text-secondary">Email</p>
              <p className="text-text-primary font-medium">{userEmail}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-card p-4 mb-4 shadow-sm">
          <h2 className="font-semibold text-text-primary mb-4">Actions</h2>
          <button
            onClick={handleLogout}
            className="w-full text-left py-3 text-red-600 font-semibold hover:bg-red-50 rounded-lg px-2 transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;

