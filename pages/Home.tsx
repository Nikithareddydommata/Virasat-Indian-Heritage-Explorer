
import React from 'react';
import { HeritagePlace } from '../types';

const featuredSites: HeritagePlace[] = [
  {
    id: '1',
    name: 'Taj Mahal',
    location: 'Agra, Uttar Pradesh',
    description: 'An ivory-white marble mausoleum on the right bank of the river Yamuna.',
    imageUrl: 'https://picsum.photos/seed/tajmahal/600/400',
    tags: ['Mughal Architecture', 'UNESCO Site']
  },
  {
    id: '2',
    name: 'Hampi',
    location: 'Vijayanagara, Karnataka',
    description: 'The group of monuments at Hampi, a UNESCO World Heritage Site.',
    imageUrl: 'https://picsum.photos/seed/hampi/600/400',
    tags: ['History', 'Ancient Ruins']
  },
  {
    id: '3',
    name: 'Konark Sun Temple',
    location: 'Puri, Odisha',
    description: 'A 13th-century Sun temple shaped like a gigantic chariot.',
    imageUrl: 'https://picsum.photos/seed/konark/600/400',
    tags: ['Architecture', 'Religious']
  }
];

const Home: React.FC = () => {
  return (
    <div className="pb-24 pt-4 px-6">
      <header className="mb-8">
        <h1 className="text-3xl font-serif-heritage text-stone-800">Namaste!</h1>
        <p className="text-stone-500">Explore the vibrant history of India.</p>
      </header>

      <section className="mb-10">
        <div className="flex justify-between items-end mb-4">
          <h2 className="text-xl font-bold text-stone-800">Featured Sites</h2>
          <button className="text-orange-600 text-sm font-semibold">View All</button>
        </div>
        
        <div className="flex overflow-x-auto gap-5 pb-4 scrollbar-hide">
          {featuredSites.map(site => (
            <div key={site.id} className="min-w-[280px] bg-white rounded-3xl overflow-hidden shadow-sm border border-stone-100">
              <div className="relative h-44">
                <img src={site.imageUrl} alt={site.name} className="w-full h-full object-cover" />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold text-stone-800">
                  {site.tags[0]}
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-stone-800 mb-1">{site.name}</h3>
                <div className="flex items-center gap-1 text-stone-500 text-xs mb-3">
                  <i className="fa-solid fa-location-dot text-orange-500"></i>
                  <span>{site.location}</span>
                </div>
                <p className="text-stone-600 text-xs line-clamp-2 leading-relaxed">
                  {site.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold text-stone-800 mb-4">Quick Insights</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-orange-50 p-4 rounded-3xl border border-orange-100">
            <div className="w-10 h-10 bg-orange-100 rounded-2xl flex items-center justify-center mb-3">
              <i className="fa-solid fa-scroll text-orange-600"></i>
            </div>
            <h4 className="font-bold text-stone-800 text-sm mb-1">Manuscripts</h4>
            <p className="text-stone-500 text-[10px]">Translate ancient scripts</p>
          </div>
          <div className="bg-emerald-50 p-4 rounded-3xl border border-emerald-100">
            <div className="w-10 h-10 bg-emerald-100 rounded-2xl flex items-center justify-center mb-3">
              <i className="fa-solid fa-map text-emerald-600"></i>
            </div>
            <h4 className="font-bold text-stone-800 text-sm mb-1">Trail Map</h4>
            <p className="text-stone-500 text-[10px]">Follow historical routes</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
