// src/components/Navigation.jsx
import React from 'react';
import { Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Navigation = () => {
  const navigate = useNavigate();

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3">
      <button 
        onClick={() => navigate('/')} // Back to Root (Home)
        className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform border border-black/10"
        title="Back to Menu"
      >
        <Home size={20} />
      </button>
    </div>
  );
};

export default Navigation;