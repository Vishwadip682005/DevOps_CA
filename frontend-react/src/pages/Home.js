import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { customerAPI } from '../services/api';
import CustomerCard from '../components/CustomerCard';
import SummaryCard from '../components/SummaryCard';
import AddCustomerModal from '../components/AddCustomerModal';
import Header from '../components/Header';

const Home = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { userEmail, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    try {
      setLoading(true);
      const data = await customerAPI.getAll();
      setCustomers(data);
      setError('');
    } catch (err) {
      if (err.message === 'Unauthorized') {
        logout();
        navigate('/login');
      } else {
        setError('Failed to load customers');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAddCustomer = async (name, phone) => {
    await customerAPI.create(name, phone);
    await loadCustomers();
  };

  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone.includes(searchQuery)
  );

  const totalCustomers = customers.length;
  const totalReceivable = customers.reduce((sum, c) => sum + (c.balance > 0 ? c.balance : 0), 0);
  const totalPayable = customers.reduce((sum, c) => sum + (c.balance < 0 ? Math.abs(c.balance) : 0), 0);

  return (
    <div className="min-h-screen bg-khatabook-light pb-20">
      <Header userEmail={userEmail} onSettingsClick={() => navigate('/settings')} />

      <div className="px-4 pt-4">
        <div className="flex overflow-x-auto pb-4 mb-4 -mx-4 px-4">
          <SummaryCard title="Total Customers" value={totalCustomers} color="bg-blue-600" icon="👥" />
          <SummaryCard title="Receivable" value={`₹${totalReceivable.toFixed(2)}`} color="bg-green-600" icon="💰" />
          <SummaryCard title="Payable" value={`₹${totalPayable.toFixed(2)}`} color="bg-orange-600" icon="📊" />
        </div>

        <div className="mb-4">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name or number"
            className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-khatabook-red focus:border-transparent"
          />
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-text-secondary">Loading customers...</p>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-red-600">{error}</p>
          </div>
        ) : filteredCustomers.length === 0 ? (
          <div className="text-center py-12">
            <svg className="w-24 h-24 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-text-secondary mb-4">No customers found</p>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-khatabook-red text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-600"
            >
              Add Customer
            </button>
          </div>
        ) : (
          <div>
            {filteredCustomers.map((customer) => (
              <CustomerCard key={customer.id} customer={customer} />
            ))}
          </div>
        )}
      </div>

      <button
        onClick={() => setShowAddModal(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-khatabook-red text-white rounded-full shadow-lg hover:bg-red-600 transition-colors flex items-center justify-center text-2xl font-bold"
      >
        +
      </button>

      <AddCustomerModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSubmit={handleAddCustomer}
      />
    </div>
  );
};

export default Home;

