// src/components/SkeletonCards.jsx

import React from 'react';
import SkeletonCard from './SkeletonCard';

function SkeletonCards() {
  // Create array of unique IDs for keys
  const skeletonIds = Array.from({ length: 12 }, (_, i) => `skeleton-${i + 1000}`);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
      {skeletonIds.map((id) => (
        <SkeletonCard key={id} />
      ))}
    </div>
  );
}

export default SkeletonCards;