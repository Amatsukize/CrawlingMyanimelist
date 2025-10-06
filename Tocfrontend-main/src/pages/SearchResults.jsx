// src/pages/SearchResults.jsx

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import SearchCard from '../components/SearchCard';
import SkeletonCards from '../components/SkeletonCards';

function SearchResults() {
  const { keyword } = useParams();
  const navigate = useNavigate();
  const [animes, setAnimes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const searchAnimes = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`http://127.0.0.1:8000/v1/search?keyword=${encodeURIComponent(keyword)}`);

        if (!response.ok) {
          throw new Error('Failed to search anime');
        }
        
        const data = await response.json();
        
        // Extract anime items from the nested structure
        let extractedAnimes = [];
        if (data.categories && data.categories.length > 0) {
          data.categories.forEach(category => {
            if (category.type === 'anime' && category.items) {
              category.items.forEach(item => {
                extractedAnimes.push({
                  ID: item.id,
                  name: item.name,
                  img: item.image_url,
                  score: item.payload?.score || 'N/A',
                  type: item.payload?.media_type || 'Unknown',
                  episodes: item.payload?.status || 'Unknown'
                });
              });
            }
          });
        } else if (data.length > 0) {
          // Fallback for direct array response
          extractedAnimes = data;
        }
        
        setAnimes(extractedAnimes);
        console.log('Search results:', data);
        console.log('Extracted animes:', extractedAnimes);
      } catch (err) {
        setError(err.message);
        console.error('Error searching anime:', err);
      } finally {
        setLoading(false);
      }
    };

    if (keyword) {
      searchAnimes();
    }
  }, [keyword]);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <button 
        onClick={() => navigate(-1)}
        className="mb-6 bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded flex items-center"
      >
        ← Back
      </button>

      {/* Search Header */}
      <div className="mb-8">
        <h1 className="text-3xl text-black font-bold mb-2">Search Results</h1>
        <p className="text-gray-600">
          {loading ? 'Searching...' : `Results for "${keyword}"`}
          {!loading && animes.length > 0 && ` (${animes.length} anime found)`}
        </p>
      </div>

      {/* Error State */}
      {error && (
        <div className="text-center py-8">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            <strong>Error:</strong> {error}
          </div>
          <button 
            onClick={() => window.location.reload()}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Loading State */}
      {loading ? (
        <SkeletonCards />
      ) : (
        <>
          {/* No Results */}
          {animes.length === 0 && !error && (
            <div className="text-center py-12">
              <div className="text-gray-500 mb-4">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.034 0-3.9-.7-5.399-1.874m0 0A7.962 7.962 0 014 12c0-1.848.632-3.549 1.69-4.957m11.719 6.787A7.962 7.962 0 0120 12c0-1.848-.632-3.549-1.69-4.957M5.399 13.126c.196.188.4.371.612.549m11.109-4.127c-.196-.188-.4-.371-.612-.549" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No anime found</h3>
              <p className="text-gray-500 mb-4">Try searching with different keywords</p>
              <button 
                onClick={() => navigate('/')}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
              >
                Browse All Anime
              </button>
            </div>
          )}

          {/* Results Grid */}
          {animes.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
              {animes.map((anime, index) => (
                <SearchCard key={`${anime.ID}-${index}`} anime={anime} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default SearchResults;