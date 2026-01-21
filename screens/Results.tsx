
import React from 'react';
import Map from '../components/Map';
import { MOCK_ROUTES, ICONS } from '../constants';
import { RouteOption } from '../types';

interface ResultsProps {
  routes: RouteOption[];
  onSelectRoute: (route: RouteOption) => void;
  onBack: () => void;
  loading?: boolean;
}

const Results: React.FC<ResultsProps> = ({ routes, onSelectRoute, onBack, loading }) => {
  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="relative h-[25vh]">
        <Map showRoute className="h-full" />
        <button 
          onClick={onBack}
          className="absolute top-4 left-4 p-3 bg-white rounded-full shadow-lg text-gray-800 z-20"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
          </svg>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6 -mt-4 bg-gray-50 rounded-t-2xl z-10">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900">
            {loading ? 'গাড়ি খোঁজা হচ্ছে...' : `গাড়ি পাওয়া গেছে (${routes.length})`}
          </h2>
          {!loading && <button className="text-blue-600 font-semibold text-sm">ফিল্টার</button>}
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white p-5 rounded-3xl border border-gray-100 animate-pulse">
                <div className="flex gap-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-2xl"></div>
                  <div className="flex-1 space-y-3">
                    <div className="h-4 bg-gray-100 rounded w-1/2"></div>
                    <div className="h-3 bg-gray-100 rounded w-3/4"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4 pb-24">
            {routes.map((route) => (
              <div 
                key={route.id}
                className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex flex-col gap-4 active:scale-[0.98] transition-all"
              >
                <div className="flex items-center gap-4 cursor-pointer" onClick={() => onSelectRoute(route)}>
                  <div className="p-4 bg-blue-50 rounded-2xl text-blue-600">
                    {route.vehicleType === 'bus' ? <ICONS.Bus className="w-8 h-8" /> : <ICONS.Train className="w-8 h-8" />}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-bold text-lg text-gray-900 leading-tight">{route.vehicleNameBn}</h3>
                      <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded">৳{route.fare}</span>
                    </div>
                    <p className="text-gray-500 text-sm font-medium">{route.pickupPointBn} থেকে</p>
                    <div className="flex items-center gap-3 mt-3">
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded font-medium">সময়: {route.estimatedTimeBn}</span>
                    </div>
                  </div>
                </div>

                {route.groundingLinks && route.groundingLinks.length > 0 && (
                  <div className="pt-3 border-t border-gray-50 flex flex-wrap gap-2">
                    {route.groundingLinks.map((link, idx) => (
                      <a 
                        key={idx}
                        href={link.uri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] font-bold text-blue-500 bg-blue-50 px-2 py-1 rounded uppercase tracking-wider flex items-center gap-1"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3">
                          <path fillRule="evenodd" d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.273 1.765 11.842 11.842 0 00.976.544l.062.029.018.008.006.003zM10 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" clipRule="evenodd" />
                        </svg>
                        {link.title || 'View Location'}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Results;
