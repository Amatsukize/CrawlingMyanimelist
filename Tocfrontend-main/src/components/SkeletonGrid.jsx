// src/components/SkeletonGrid.jsx

import React from 'react';
import SkeletonCard from './SkeletonCard';

function SkeletonGrid() {
  // Create array of unique IDs for keys
  const skeletonIds = Array.from({ length: 12 }, (_, i) => `skeleton-${i + 1000}`);
  const paginationIds = Array.from({ length: 5 }, (_, i) => `pagination-${i + 2000}`);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Pagination skeleton */}
      <div className="flex justify-center mb-8">
        <div className="flex space-x-2">
          {paginationIds.map((id) => (
            <div key={id} className="w-10 h-10 bg-gray-300 rounded animate-pulse"></div>
          ))}
        </div>
      </div>

      {/* Title skeleton */}
      <div className="mb-8">
        <div className="h-8 bg-gray-300 rounded w-64 animate-pulse"></div>
      </div>
      
      {/* Grid of skeleton cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
        {skeletonIds.map((id) => (
          <SkeletonCard key={id} />
        ))}
      </div>
    </div>
  );
}

export default SkeletonGrid;