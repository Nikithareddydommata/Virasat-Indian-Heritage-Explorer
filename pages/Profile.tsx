
import React from 'react';
import { User } from '../types';

interface ProfileProps {
  user: User;
  onLogout: () => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onLogout }) => {
  return (
    <div className="pb-24 pt-4 px-6">
      <div className="text-center mb-8">
        <div className="relative inline-block">
          <div className="w-24 h-24 bg-stone-200 rounded-full border-4 border-white shadow-md mx-auto overflow-hidden">
            <img src={`https://ui-avatars.com/api/?name=${user.name}&background=ea580c&color=fff`} alt="Profile" className="w-full h-full object-cover" />
          </div>
          <button className="absolute bottom-0 right-0 bg-orange-600 text-white w-8 h-8 rounded-full border-2 border-white flex items-center justify-center shadow-sm">
            <i className="fa-solid fa-camera text-[10px]"></i>
          </button>
        </div>
        <h2 className="text-2xl font-bold text-stone-800 mt-4">{user.name}</h2>
        <p className="text-stone-500 text-xs">{user.email}</p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-3 rounded-2xl text-center border border-stone-100 shadow-sm">
          <p className="text-stone-400 text-[10px] font-bold uppercase mb-1">SAVED</p>
          <p className="text-xl font-serif-heritage text-orange-600">12</p>
        </div>
        <div className="bg-white p-3 rounded-2xl text-center border border-stone-100 shadow-sm">
          <p className="text-stone-400 text-[10px] font-bold uppercase mb-1">TRIPS</p>
          <p className="text-xl font-serif-heritage text-orange-600">3</p>
        </div>
        <div className="bg-white p-3 rounded-2xl text-center border border-stone-100 shadow-sm">
          <p className="text-stone-400 text-[10px] font-bold uppercase mb-1">BADGES</p>
          <p className="text-xl font-serif-heritage text-orange-600">5</p>
        </div>
      </div>

      <div className="space-y-3">
        <button className="w-full flex items-center justify-between p-4 bg-white rounded-2xl border border-stone-100 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-stone-100 rounded-xl flex items-center justify-center text-stone-500">
              <i className="fa-solid fa-bookmark"></i>
            </div>
            <span className="text-sm font-semibold text-stone-800">My Collections</span>
          </div>
          <i className="fa-solid fa-chevron-right text-stone-400 text-xs"></i>
        </button>

        <button className="w-full flex items-center justify-between p-4 bg-white rounded-2xl border border-stone-100 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-stone-100 rounded-xl flex items-center justify-center text-stone-500">
              <i className="fa-solid fa-gear"></i>
            </div>
            <span className="text-sm font-semibold text-stone-800">Settings</span>
          </div>
          <i className="fa-solid fa-chevron-right text-stone-400 text-xs"></i>
        </button>

        <button 
          onClick={onLogout}
          className="w-full flex items-center justify-between p-4 bg-red-50 rounded-2xl border border-red-100 shadow-sm"
        >
          <div className="flex items-center gap-4 text-red-600">
            <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
              <i className="fa-solid fa-arrow-right-from-bracket"></i>
            </div>
            <span className="text-sm font-semibold">Logout</span>
          </div>
        </button>
      </div>
    </div>
  );
};

export default Profile;
