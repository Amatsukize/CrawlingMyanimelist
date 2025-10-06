import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';

function Header() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleExport = () => {
    // This is where you would add your CSV export logic
    window.open('http://127.0.0.1:8000/v1/csv', '_blank');
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      try {
        // Navigate to search results page
        navigate(`/search/${encodeURIComponent(searchQuery.trim())}`);
        console.log('Searching for:', searchQuery);
      } catch (error) {
        console.error('Search error:', error);
      }
    }
  };

  const handleHomeClick = () => {
    navigate('/');
  };

  return (
    <header className="bg-gray-900 text-white p-4 border-b border-gray-700 sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto flex items-center justify-between">
        {/* Title */}
        <button 
          className="text-xl font-bold cursor-pointer hover:text-blue-400 transition-colors bg-transparent border-none text-white"
          onClick={handleHomeClick}
        >
          AnimeCrawling
        </button>

        {/* Search Bar */}
        <div className="flex-1 max-w-md mx-8">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search anime..."
              className="w-full bg-gray-800 text-white border border-gray-600 rounded-full py-2 px-4 pr-10 
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                         placeholder-gray-400 transition-all duration-200"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </form>
        </div>

        {/* Buttons */}
        <div className="flex items-center space-x-4">
          <button 
            onClick={handleHomeClick}
            className="bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-md transition-colors duration-200"
          >
            Home
          </button>
          <button 
            onClick={handleExport}
            className="bg-green-600 hover:bg-green-500 text-white font-semibold py-2 px-4 rounded-md transition-colors duration-200"
          >
            Export CSV
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;