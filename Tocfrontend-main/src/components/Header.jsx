import React from 'react';

function Header() {
  const handleExport = () => {
    // This is where you would add your CSV export logic
    console.log('Exporting CSV...');
  };

  return (
    <header className="bg-gray-900 text-white p-4 flex items-center justify-between border-b border-gray-700">
      {/* Title */}
      <h1 className="text-xl font-bold">
        AnimeCrawling
      </h1>

      {/* Buttons */}
      <div className="flex items-center space-x-4">
        <button className="bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-md transition-colors duration-200">
          Home
        </button>
        <button 
          onClick={handleExport}
          className="bg-green-600 hover:bg-green-500 text-white font-semibold py-2 px-4 rounded-md transition-colors duration-200"
        >
          Export CSV
        </button>
      </div>
    </header>
  );
}

export default Header;