import React from 'react';
import { useNavigate } from 'react-router-dom';

const CustomerCard = ({ customer }) => {
  const navigate = useNavigate();
  const firstLetter = customer.name.charAt(0).toUpperCase();
  const balance = customer.balance || 0;
  const balanceColor = balance > 0 ? 'text-red-600' : balance < 0 ? 'text-green-600' : 'text-gray-600';

  return (
    <div
      onClick={() => navigate(`/customer/${customer.id}`)}
      className="bg-white rounded-card p-4 mb-3 shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-100"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center flex-1">
          <div className="w-12 h-12 rounded-full bg-khatabook-red text-white flex items-center justify-center font-semibold text-lg mr-3">
            {firstLetter}
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-text-primary">{customer.name}</h3>
            <p className="text-sm text-text-secondary">{customer.phone}</p>
          </div>
        </div>
        <div className={`text-right ${balanceColor}`}>
          <p className="font-bold text-lg">₹ {Math.abs(balance).toFixed(2)}</p>
          {balance !== 0 && (
            <p className="text-xs">
              {balance > 0 ? 'Owes you' : 'You owe'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomerCard;

