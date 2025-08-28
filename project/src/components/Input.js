import React from 'react';

const Input = ({ label, type = 'text', value, onChange, placeholder, className = '' }) => {
  return (
    <div className="w-full">
      {label && <label className="block text-gray-700 text-sm font-medium mb-2">{label}</label>}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 transition-all duration-300 text-gray-900 placeholder-gray-500 font-medium ${className}`}
      />
    </div>
  );
};

export default Input;