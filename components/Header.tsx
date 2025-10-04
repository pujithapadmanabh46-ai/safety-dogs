
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex items-center">
        <i className="fas fa-paw text-3xl text-blue-500 mr-3"></i>
        <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Street Paws Safety Net</h1>
      </div>
    </header>
  );
};

export default Header;
