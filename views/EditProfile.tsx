
import React, { useState } from 'react';
import { ChevronLeft, Camera, User, Mail, Info } from 'lucide-react';
import { User as UserType } from '../types';

interface EditProfileProps {
  user: UserType;
  onSave: (user: UserType) => void;
  onBack: () => void;
}

const EditProfile: React.FC<EditProfileProps> = ({ user, onSave, onBack }) => {
  const [name, setName] = useState(user.name);
  const [bio, setBio] = useState(user.bio || '');

  return (
    <div className="h-full bg-white flex flex-col">
      <div className="p-6 flex items-center gap-4 border-b border-gray-50">
        <button onClick={onBack} className="p-2 -ml-2 text-gray-400">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-xl font-bold text-gray-900">Edit Profile</h2>
      </div>

      <div className="flex-1 p-8 overflow-y-auto">
        <div className="flex flex-col items-center mb-10">
          <div className="relative">
            <img src={user.avatar} className="w-32 h-32 rounded-[48px] object-cover border-4 border-emerald-50 shadow-xl shadow-emerald-100" alt="" />
            <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-emerald-600 text-white rounded-2xl flex items-center justify-center border-4 border-white shadow-lg">
              <Camera size={18} />
            </button>
          </div>
          <p className="mt-4 text-xs font-bold text-emerald-600 uppercase tracking-widest">Change Photo</p>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 text-sm font-medium focus:ring-2 focus:ring-emerald-500 transition-all outline-none text-gray-900"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Email (Locked)</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-200" size={18} />
              <input 
                type="email" 
                value={user.email}
                disabled
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 text-sm font-medium text-gray-300 cursor-not-allowed"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Bio</label>
            <div className="relative">
              <Info className="absolute left-4 top-4 text-gray-300" size={18} />
              <textarea 
                rows={4}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Tell travelers about yourself..."
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 text-sm font-medium focus:ring-2 focus:ring-emerald-500 transition-all outline-none resize-none text-gray-900"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="p-8 border-t border-gray-50">
        <button 
          onClick={() => onSave({ ...user, name, bio })}
          className="w-full bg-emerald-600 text-white font-bold py-5 rounded-2xl shadow-xl shadow-emerald-100 hover:bg-emerald-700 active:scale-95 transition-all"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default EditProfile;
