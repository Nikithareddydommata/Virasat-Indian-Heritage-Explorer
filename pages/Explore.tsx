
import React, { useState, useEffect } from 'react';
import { getHeritageInfo } from '../services/gemini';
import { GroundingSource } from '../types';

const Explore: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ text: string; sources: GroundingSource[] } | null>(null);
  const [userLocation, setUserLocation] = useState<{ latitude: number, longitude: number } | undefined>();

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setUserLocation({ latitude: pos.coords.latitude, longitude: pos.coords.longitude }),
        (err) => console.log("Geolocation error:", err)
      );
    }
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    const data = await getHeritageInfo(query, userLocation);
    setResult(data);
    setLoading(false);
  };

  return (
    <div className="pb-24 pt-4 px-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-stone-800 mb-2">Heritage Finder</h1>
        <p className="text-stone-500 text-sm">Locate temples, forts, and monuments.</p>
      </header>

      <form onSubmit={handleSearch} className="mb-8">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search e.g., 'Ajanta Caves nearby'"
            className="w-full bg-white border border-stone-200 rounded-2xl px-5 py-4 pl-12 focus:outline-none focus:ring-2 focus:ring-orange-500/20 shadow-sm transition-all"
          />
          <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"></i>
          <button 
            type="submit"
            disabled={loading}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-stone-900 text-white p-2 px-4 rounded-xl text-sm font-medium hover:bg-stone-800 disabled:bg-stone-400"
          >
            {loading ? <i className="fa-solid fa-circle-notch fa-spin"></i> : 'Go'}
          </button>
        </div>
      </form>

      {result && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-stone-100 mb-6">
            <h3 className="font-bold text-stone-800 mb-4 flex items-center gap-2">
              <i className="fa-solid fa-star text-orange-500"></i>
              Insights
            </h3>
            <div className="text-stone-600 text-sm leading-relaxed whitespace-pre-wrap">
              {result.text}
            </div>
          </div>

          {result.sources.length > 0 && (
            <div>
              <h3 className="font-bold text-stone-800 mb-3 text-sm px-2">Maps & Sources</h3>
              <div className="space-y-3">
                {result.sources.map((source, idx) => (
                  <a
                    key={idx}
                    href={source.uri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 bg-stone-100 p-3 rounded-2xl hover:bg-stone-200 transition-colors"
                  >
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-orange-600 shadow-sm">
                      <i className="fa-solid fa-location-dot"></i>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-stone-800 truncate">{source.title || 'Location details'}</p>
                      <p className="text-[10px] text-stone-500 truncate">Open in Maps</p>
                    </div>
                    <i className="fa-solid fa-chevron-right text-stone-400 text-xs"></i>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {!result && !loading && (
        <div className="text-center py-20">
          <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4 text-stone-300">
            <i className="fa-solid fa-map-marked-alt text-3xl"></i>
          </div>
          <p className="text-stone-400 text-sm px-10">Start by typing the name of a place or a heritage theme.</p>
        </div>
      )}
    </div>
  );
};

export default Explore;
