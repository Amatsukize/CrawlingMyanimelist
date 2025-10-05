// src/components/Pagination.jsx

import React from 'react';

function Pagination({ currentPage,  onPageChange }) {
  const handlePrev = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < 10000) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    
    <div className="flex justify-center items-center space-x-4 mt-8">
      <button
        onClick={handlePrev}
        disabled={currentPage === 1}
        className="px-4 py-2 bg-gray-700 text-white rounded-md disabled:bg-gray-800 disabled:text-gray-500 disabled:cursor-not-allowed hover:bg-gray-600 transition-colors"
      >
        &larr; Previous
      </button>

      <span className="text-black font-semibold">
        Page {currentPage} 
      </span>

      <button
        onClick={handleNext}
        className="px-4 py-2 bg-gray-700 text-white rounded-md disabled:bg-gray-800 disabled:text-gray-500 disabled:cursor-not-allowed hover:bg-gray-600 transition-colors"
      >
        Next &rarr;
      </button>
    </div>
  );
}

export default Pagination;