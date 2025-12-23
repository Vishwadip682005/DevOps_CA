import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const SplashScreen = () => {
  const navigate = useNavigate();
  const { token } = useAuth();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (token) {
        navigate('/home');
      } else {
        navigate('/login');
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [navigate, token]);

  return (
    <div className="flex items-center justify-center h-screen bg-khatabook-red">
      <div className="text-center">
        <div className="mb-4">
          <svg className="w-24 h-24 mx-auto text-white" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
            <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
          </svg>
        </div>
        <h1 className="text-4xl font-bold text-white mb-2">Khatabook</h1>
        <p className="text-white text-lg opacity-90">Simple Business Ledger</p>
      </div>
    </div>
  );
};

export default SplashScreen;

