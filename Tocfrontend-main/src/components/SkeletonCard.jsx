// src/components/SkeletonCard.jsx

import React from 'react';

function SkeletonCard() {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-lg animate-pulse">
      {/* ส่วนรูปภาพ skeleton */}
      <div className="relative">
        <div className="w-full h-80 bg-gray-300"></div>
        {/* ป้ายคะแนน skeleton */}
        <div className="absolute top-2 left-2 bg-gray-400 px-3 py-1 rounded-full">
          <div className="w-12 h-4 bg-gray-500 rounded"></div>
        </div>
      </div>

      {/* ส่วนชื่อเรื่องและข้อมูลด้านล่าง skeleton */}
      <div className="p-4">
        {/* ชื่อเรื่อง skeleton */}
        <div className="h-20 mb-4">
          <div className="h-6 bg-gray-300 rounded mb-2"></div>
          <div className="h-6 bg-gray-300 rounded w-3/4"></div>
        </div>

        {/* ID และคะแนนด้านล่าง skeleton */}
        <div className="flex justify-between items-center">
          {/* ID Card skeleton */}
          <div className="bg-gray-200 px-2.5 py-0.5 rounded-full">
            <div className="w-8 h-3 bg-gray-400 rounded"></div>
          </div>
          
          {/* คะแนนด้านล่าง skeleton */}
          <div className="flex items-center space-x-1">
            <div className="w-4 h-4 bg-gray-300 rounded"></div>
            <div className="w-6 h-4 bg-gray-300 rounded"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SkeletonCard;