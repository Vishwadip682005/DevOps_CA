import React, { useState } from 'react';

const AddExpenseModal = ({ isOpen, onClose, onSubmit, type: initialType }) => {
  const [type, setType] = useState(initialType || null);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!type) {
      setError('Please select PAID or RECEIVED');
      return;
    }
    setError('');
    setLoading(true);

    try {
      await onSubmit(parseFloat(amount), description, type);
      setAmount('');
      setDescription('');
      setType(null);
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to add expense');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end z-50">
      <div className="bg-white rounded-t-3xl w-full p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-text-primary">Add Entry</h2>
          <button onClick={onClose} className="text-text-secondary hover:text-text-primary">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {!type && (
          <div className="mb-6">
            <p className="text-sm text-text-secondary mb-3">Select transaction type:</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setType('PAID')}
                className="bg-red-100 text-red-700 py-4 rounded-lg font-semibold hover:bg-red-200 transition-colors"
              >
                PAID
              </button>
              <button
                onClick={() => setType('RECEIVED')}
                className="bg-green-100 text-green-700 py-4 rounded-lg font-semibold hover:bg-green-200 transition-colors"
              >
                RECEIVED
              </button>
            </div>
          </div>
        )}

        {type && (
          <form onSubmit={handleSubmit}>
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                {error}
              </div>
            )}

            <div className="mb-4">
              <label className="block text-sm font-medium text-text-primary mb-2">Amount</label>
              <input
                type="number"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                min="0.01"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-khatabook-red focus:border-transparent"
                placeholder="Enter amount"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-text-primary mb-2">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                rows={3}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-khatabook-red focus:border-transparent"
                placeholder="Enter description"
              />
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setType(null);
                  setAmount('');
                  setDescription('');
                }}
                className="flex-1 bg-gray-100 text-text-primary py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={loading}
                className={`flex-1 text-white py-3 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                  type === 'PAID' ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'
                }`}
              >
                {loading ? 'Saving...' : 'Confirm'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default AddExpenseModal;

