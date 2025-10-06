import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaStar, FaRankingStar, FaUsers, FaHeart, FaTrophy } from 'react-icons/fa6';

function AnimeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [anime, setAnime] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAnimeDetail = async () => {
      try {
        setLoading(true);
        const response = await fetch(`http://127.0.0.1:8000/v1/anime/${id}`);
        if (!response.ok) {
          throw new Error('Failed to fetch anime details. The resource might not be available.');
        }
        const data = await response.json();
        setAnime(data);
        console.log('Anime detail:', data);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching anime detail:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchAnimeDetail();
    }
  }, [id]);

  // --- Loading State ---
  if (loading) {
    return <div className="min-h-screen bg-gray-100 flex justify-center items-center">Loading...</div>;
  }

  // --- Error State ---
  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 flex justify-center items-center p-4">
        <div className="text-center bg-white p-8 rounded-lg shadow-md">
          <h1 className="text-2xl font-bold text-red-600 mb-4">An Error Occurred</h1>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => navigate(-1)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  // --- Not Found State ---
  if (!anime) {
    return (
      <div className="min-h-screen bg-gray-100 flex justify-center items-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-600">Anime not found</h1>
          <button 
            onClick={() => navigate(-1)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  // --- Main Content ---
  return (
    <div className="bg-gray-100 text-gray-800 min-h-screen p-4 md:p-8">
      <div className="container mx-auto">
        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)}
          className="mb-6 bg-white hover:bg-gray-50 border border-gray-300 text-gray-700 font-bold py-2 px-4 rounded flex items-center transition-colors"
        >
          ← Back
        </button>

        {/* Main Info Section */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Sidebar (Image & Stats) */}
          <aside className="lg:col-span-1">
            <img 
              src={anime.leftside.image} 
              alt={anime.name}
              className="w-full h-auto rounded-lg shadow-lg object-cover"
            />
            <div className="bg-white p-4 rounded-lg mt-6 border border-gray-200">
              <h3 className="text-xl font-bold mb-4 border-b border-gray-200 pb-2 text-gray-900">Statistics</h3>
              <div className="space-y-3 text-sm text-gray-700">
                <p className="flex items-center justify-between"><span className="flex items-center gap-2"><FaTrophy className="text-yellow-500"/> Ranked</span> <span className="font-bold text-gray-900">#{anime.stat.Ranked}</span></p>
                <p className="flex items-center justify-between"><span className="flex items-center gap-2"><FaRankingStar className="text-blue-500"/> Popularity</span> <span className="font-bold text-gray-900">#{anime.stat.Popularity}</span></p>
                <p className="flex items-center justify-between"><span className="flex items-center gap-2"><FaUsers className="text-green-500"/> Members</span> <span className="font-bold text-gray-900">{parseInt(anime.stat.Members).toLocaleString()}</span></p>
                <p className="flex items-center justify-between"><span className="flex items-center gap-2"><FaHeart className="text-red-500"/> Favorites</span> <span className="font-bold text-gray-900">{parseInt(anime.stat.Favorites).toLocaleString()}</span></p>
              </div>
            </div>
            <div className="bg-white p-4 rounded-lg mt-6 border border-gray-200">
               <h3 className="text-xl font-bold mb-4 border-b border-gray-200 pb-2 text-gray-900">Genres</h3>
               <div className="flex flex-wrap gap-2">
                 {anime.leftside.info.Genres.map(genre => (
                   <span key={genre} className="bg-gray-200 text-gray-700 text-xs font-semibold px-3 py-1 rounded-full">{genre}</span>
                 ))}
               </div>
            </div>
          </aside>

          {/* Right Content */}
          <main className="lg:col-span-3">
            {/* Title and Score */}
            <div className="mb-6">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">{anime.name}</h1>
              {anime.stat.Score && (
                <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-lg border border-gray-200 w-fit">
                  <FaStar className="text-yellow-400 text-2xl" />
                  <span className="text-3xl font-bold text-gray-900">{anime.stat.Score}</span>
                  <span className="text-gray-500 text-sm">({parseInt(anime.stat.UserVotes).toLocaleString()} votes)</span>
                </div>
              )}
            </div>

            {/* Synopsis */}
            {anime.synopsis && (
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Synopsis</h3>
                <div className="text-gray-700 leading-relaxed space-y-4">
                    {anime.synopsis.split('<br />').filter(p => p.trim()).map((paragraph, index) => (
                        <p key={index}>{paragraph.trim().replace(/&#039;/g, "'")}</p>
                    ))}
                </div>
              </div>
            )}
            
            {/* Detailed Information */}
            <div className="bg-white p-6 rounded-lg mb-8 border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4 text-sm">
                {Object.entries(anime.leftside.info).map(([key, value]) => {
                  if (key === 'Genres' || !value || (Array.isArray(value) && value.length === 0)) return null;
                  return (
                    <div key={key}>
                      <span className="font-semibold text-gray-800">{key}: </span>
                      <span className="text-gray-600">{Array.isArray(value) ? value.join(', ') : value.trim()}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </main>
        </div>

        {/* Characters & Voice Actors Section */}
        {anime.voice_actors && anime.voice_actors.length > 0 && (
          <div className="mt-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Characters & Voice Actors</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {anime.voice_actors.map(({ character, voice_actor }) => (
                <div key={character.name} className="bg-white border border-gray-200 rounded-lg p-3 flex items-center justify-between hover:bg-gray-50 hover:shadow-md transition-all duration-200">
                  <div className="flex items-center gap-4">
                    <img src={character.image} alt={character.name} className="w-16 h-16 rounded-md object-cover"/>
                    <div>
                      <p className="font-semibold text-gray-800">{character.name}</p>
                      <p className="text-sm text-gray-500">{character.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-right">
                     <div>
                      <p className="font-semibold text-gray-800">{voice_actor.name}</p>
                      <p className="text-sm text-gray-500">Japanese</p>
                    </div>
                    <img src={voice_actor.image} alt={voice_actor.name} className="w-16 h-16 rounded-md object-cover"/>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related Anime Section */}
        {anime.related && anime.related.length > 0 && (
          <div className="mt-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Related Anime</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {anime.related.map(item => (
                <div key={item.ID} className="bg-white rounded-lg overflow-hidden border border-gray-200 group transition-shadow hover:shadow-xl">
                  <div className="relative">
                    <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
                    <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded">{item.relation}</span>
                  </div>
                  <div className="p-3">
                    <p className="text-sm font-semibold text-gray-800 truncate group-hover:text-blue-600 transition-colors">{item.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default AnimeDetail;