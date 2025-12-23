import React from 'react';

const SummaryCard = ({ title, value, color = 'bg-khatabook-red', icon }) => {
  return (
    <div className={`${color} rounded-card p-4 text-white min-w-[140px] mr-3`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm opacity-90">{title}</span>
        {icon && <span className="text-xl">{icon}</span>}
      </div>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
};

export default SummaryCard;

