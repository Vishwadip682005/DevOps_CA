import React from 'react';

const ExpenseCard = ({ expense, onDelete }) => {
  const isPaid = expense.type === 'PAID';
  const date = new Date(expense.createdAt);
  const formattedDate = date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  const formattedTime = date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

  return (
    <div className="bg-white rounded-card p-4 mb-3 shadow-sm border border-gray-100">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center mb-2">
            <span
              className={`px-2 py-1 rounded text-xs font-semibold mr-2 ${
                isPaid ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
              }`}
            >
              {expense.type}
            </span>
            <span className="font-bold text-text-primary">₹ {expense.amount.toFixed(2)}</span>
          </div>
          <p className="text-text-secondary text-sm mb-1">{expense.description}</p>
          <p className="text-xs text-text-secondary">
            {formattedDate}, {formattedTime}
          </p>
        </div>
        <button
          onClick={() => onDelete(expense.id)}
          className="ml-4 text-red-500 hover:text-red-700 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ExpenseCard;

