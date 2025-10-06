// src/components/SearchCard.jsx

import React from 'react';
import { Link } from 'react-router-dom';

// ไอคอนรูปดาว SVG สำหรับคะแนน
const StarIcon = () => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className="w-4 h-4 text-yellow-400" 
  >
    <path 
      fillRule="evenodd" 
      d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.007z" 
      clipRule="evenodd" 
    />
  </svg>
);

function SearchCard({ anime }) {
  // Destructuring props with defaults
  const { 
    ID, 
    name = 'Unknown Title', 
    img = '/placeholder-image.jpg', 
    score = 'N/A',
    type = 'Unknown',
    episodes = 'Unknown'
  } = anime; 

  return (
    <Link to={`/anime/${ID}`} className="block">
      <div className="bg-white rounded-lg overflow-hidden shadow-lg 
                     hover:shadow-gray-300/50 transition-all duration-300 
                     hover:scale-105 transform cursor-pointer">
        {/* ส่วนรูปภาพ */}
        <div className="relative">
          <img 
            src={img} 
            alt={`Poster of ${name}`} 
            className="w-full h-80 object-cover"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/300x400/cccccc/666666?text=No+Image';
            }}
          />
          {/* ป้ายคะแนน */}
          <div className="absolute top-2 left-2 bg-black bg-opacity-70 px-3 py-1 rounded-full flex items-center space-x-1">
            <StarIcon />
            <span className="text-white font-bold text-sm">{score}</span>
          </div>
          {/* ป้ายประเภท */}
          <div className="absolute top-2 right-2 bg-blue-600 bg-opacity-90 px-2 py-1 rounded-full">
            <span className="text-white font-bold text-xs">{type}</span>
          </div>
        </div>

        {/* ส่วนชื่อเรื่องและข้อมูลด้านล่าง */}
        <div className="p-4">
          {/* ชื่อเรื่อง */}
          <h3 
            className="text-gray-900 font-bold text-xl h-20 leading-tight truncate-lines-2 mb-4"
            title={name}
          >
            {name}
          </h3>

          {/* ข้อมูลด้านล่าง */}
          <div className="flex justify-between items-center text-sm">
            {/* Episodes/Status */}
            <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
              {episodes}
            </span>
            
            {/* คะแนนด้านล่าง */}
            <div className="flex items-center space-x-1 text-gray-600">
              <StarIcon />
              <span>{score}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default SearchCard;