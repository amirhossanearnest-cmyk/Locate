
import React from 'react';

interface MapProps {
  showRoute?: boolean;
  className?: string;
}

const Map: React.FC<MapProps> = ({ showRoute, className = "" }) => {
  return (
    <div className={`relative w-full overflow-hidden bg-slate-100 custom-map-bg border-b border-gray-200 ${className}`}>
      {/* Search Bar Placeholder Overlay if needed */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        {/* Abstract shapes representing streets */}
        <div className="absolute top-1/4 left-0 w-full h-2 bg-slate-300 transform -rotate-12"></div>
        <div className="absolute top-0 left-1/3 w-2 h-full bg-slate-300 transform rotate-6"></div>
        <div className="absolute bottom-1/4 left-0 w-full h-2 bg-slate-300 transform rotate-12"></div>
      </div>
      
      {/* Markers */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-lg animate-pulse"></div>
      </div>

      {showRoute && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <path 
            d="M 50 150 Q 150 100 250 200 T 400 150" 
            stroke="#2563eb" 
            strokeWidth="4" 
            fill="none" 
            strokeLinecap="round"
            className="animate-[draw_2s_ease-in-out]"
          />
        </svg>
      )}

      {/* Map Labels */}
      <div className="absolute top-10 left-10 bg-white/80 px-2 py-1 rounded text-[10px] font-bold text-gray-500 shadow-sm uppercase tracking-tighter">Uttara</div>
      <div className="absolute bottom-10 right-10 bg-white/80 px-2 py-1 rounded text-[10px] font-bold text-gray-500 shadow-sm uppercase tracking-tighter">Dhaka City</div>
    </div>
  );
};

export default Map;
