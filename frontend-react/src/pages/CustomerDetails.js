import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { customerAPI, expenseAPI } from '../services/api';
import ExpenseCard from '../components/ExpenseCard';
import AddExpenseModal from '../components/AddExpenseModal';

const CustomerDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [customer, setCustomer] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    loadData();
  }, [id]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [customersData, expensesData] = await Promise.all([
        customerAPI.getAll(),
        expenseAPI.getByCustomer(parseInt(id)),
      ]);
      const foundCustomer = customersData.find((c) => c.id === parseInt(id));
      if (!foundCustomer) {
        setError('Customer not found');
        return;
      }
      setCustomer(foundCustomer);
      setExpenses(expensesData);
      setError('');
    } catch (err) {
      if (err.message === 'Unauthorized') {
        logout();
        navigate('/login');
      } else {
        setError('Failed to load data');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAddExpense = async (amount, description, type) => {
    await expenseAPI.create(amount, description, type, parseInt(id));
    await loadData();
  };

  const handleDeleteExpense = async (expenseId) => {
    if (window.confirm('Are you sure you want to delete this entry?')) {
      try {
        await expenseAPI.delete(expenseId, parseInt(id));
        await loadData();
      } catch (err) {
        alert('Failed to delete expense');
      }
    }
  };

  const handleDeleteCustomer = async () => {
    if (window.confirm('Are you sure you want to delete this customer? All expenses will be deleted.')) {
      try {
        await customerAPI.delete(parseInt(id));
        navigate('/home');
      } catch (err) {
        alert('Failed to delete customer');
      }
    }
  };

  const filteredExpenses = expenses.filter((e) => {
    if (filter === 'ALL') return true;
    return e.type === filter;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-khatabook-light flex items-center justify-center">
        <p className="text-text-secondary">Loading...</p>
      </div>
    );
  }

  if (error || !customer) {
    return (
      <div className="min-h-screen bg-khatabook-light flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error || 'Customer not found'}</p>
          <button
            onClick={() => navigate('/home')}
            className="bg-khatabook-red text-white px-6 py-2 rounded-lg font-semibold"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const balance = customer.balance || 0;
  const balanceColor = balance > 0 ? 'bg-red-50 border-red-200 text-red-700' : balance < 0 ? 'bg-green-50 border-green-200 text-green-700' : 'bg-gray-50 border-gray-200 text-gray-700';

  return (
    <div className="min-h-screen bg-khatabook-light pb-20">
      <div className="bg-white shadow-sm border-b border-gray-200 px-4 py-4">
        <div className="flex items-center justify-between mb-2">
          <button onClick={() => navigate('/home')} className="text-text-secondary hover:text-text-primary">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button onClick={handleDeleteCustomer} className="text-red-600 hover:text-red-700">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
        <h1 className="text-2xl font-bold text-text-primary">{customer.name}</h1>
        <p className="text-text-secondary">{customer.phone}</p>
      </div>

      <div className="px-4 pt-4">
        <div className={`${balanceColor} rounded-card p-6 mb-4 border-2`}>
          <div className="text-center">
            <p className="text-sm mb-2">Balance</p>
            <p className="text-3xl font-bold mb-4">₹ {Math.abs(balance).toFixed(2)}</p>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="opacity-75">Paid</p>
                <p className="font-semibold">₹ {customer.totalPaid?.toFixed(2) || '0.00'}</p>
              </div>
              <div>
                <p className="opacity-75">Received</p>
                <p className="font-semibold">₹ {customer.totalReceived?.toFixed(2) || '0.00'}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setFilter('ALL')}
            className={`px-4 py-2 rounded-lg font-semibold text-sm ${
              filter === 'ALL' ? 'bg-khatabook-red text-white' : 'bg-white text-text-secondary'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('PAID')}
            className={`px-4 py-2 rounded-lg font-semibold text-sm ${
              filter === 'PAID' ? 'bg-red-600 text-white' : 'bg-white text-text-secondary'
            }`}
          >
            PAID
          </button>
          <button
            onClick={() => setFilter('RECEIVED')}
            className={`px-4 py-2 rounded-lg font-semibold text-sm ${
              filter === 'RECEIVED' ? 'bg-green-600 text-white' : 'bg-white text-text-secondary'
            }`}
          >
            RECEIVED
          </button>
        </div>

        {filteredExpenses.length === 0 ? (
          <div className="text-center py-12">
            <svg className="w-24 h-24 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-text-secondary mb-4">No entries yet</p>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-khatabook-red text-white px-6 py-2 rounded-lg font-semibold"
            >
              Add Entry
            </button>
          </div>
        ) : (
          <div>
            {filteredExpenses.map((expense) => (
              <ExpenseCard key={expense.id} expense={expense} onDelete={handleDeleteExpense} />
            ))}
          </div>
        )}
      </div>

      <div className="fixed bottom-6 left-4 right-4 flex gap-3">
        <button
          onClick={() => setShowAddModal(true)}
          className="flex-1 bg-khatabook-red text-white py-3 rounded-lg font-semibold hover:bg-red-600"
        >
          Add Entry
        </button>
      </div>

      <AddExpenseModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSubmit={handleAddExpense}
      />
    </div>
  );
};

export default CustomerDetails;

