// HeroBanner.jsx
import React from 'react';

function HeroBanner() {
  return (
    <div className="bg-gray-800 text-white shadow-md">
      <div className="container mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Welcome to AnimeCrawling
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-300">
            Discover and manage your favorite anime with ease.
        </p>
  
      </div>
    </div>
  );
}

export default HeroBanner;