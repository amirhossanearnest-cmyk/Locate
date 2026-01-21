
import React, { useState, useEffect } from 'react';
import Map from '../components/Map';
import { SearchHistoryItem } from '../types';

interface HomeProps {
  onSearch: (from: string, to: string) => void;
}

const Home: React.FC<HomeProps> = ({ onSearch }) => {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [history, setHistory] = useState<SearchHistoryItem[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('search_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved).slice(0, 5));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  const handleSearchSubmit = () => {
    if (!from || !to) return;
    
    // Save to history
    const newItem: SearchHistoryItem = { from, to, timestamp: Date.now() };
    const updatedHistory = [newItem, ...history.filter(h => !(h.from === from && h.to === to))].slice(0, 5);
    setHistory(updatedHistory);
    localStorage.setItem('search_history', JSON.stringify(updatedHistory));
    
    onSearch(from, to);
  };

  const handleHistoryClick = (item: SearchHistoryItem) => {
    setFrom(item.from);
    setTo(item.to);
    onSearch(item.from, item.to);
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <Map className="flex-1" />
      
      <div className="p-6 bg-white rounded-t-3xl -mt-8 shadow-2xl z-10 border-t border-gray-100">
        <div className="flex flex-col gap-4 relative">
          {/* Vertical line connector */}
          <div className="absolute left-[20px] top-[32px] bottom-[115px] w-0.5 bg-gray-100 z-0"></div>
          
          <div className="relative z-10">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full border-2 border-blue-500 bg-white"></div>
            <input
              type="text"
              placeholder="কোথা থেকে? (Start Location)"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full pl-10 pr-4 py-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-blue-500 font-medium text-lg placeholder:text-gray-400"
            />
          </div>
          
          <div className="relative z-10">
             <div className="absolute left-4 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-red-500"></div>
             <input
              type="text"
              placeholder="কোথায় যাবেন? (Destination)"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full pl-10 pr-4 py-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-blue-500 font-medium text-lg placeholder:text-gray-400"
            />
          </div>

          <button
            onClick={handleSearchSubmit}
            className="w-full py-5 bg-blue-600 text-white rounded-2xl font-bold text-xl shadow-lg shadow-blue-200 active:scale-95 transition-transform mt-2 z-10"
          >
            গাড়ি খুঁজুন (Search Route)
          </button>
        </div>

        {history.length > 0 && (
          <div className="mt-8">
            <h3 className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
              সাম্প্রতিক সার্চ (Recent)
            </h3>
            <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
              {history.map((item, idx) => (
                <button 
                  key={idx} 
                  onClick={() => handleHistoryClick(item)}
                  className="whitespace-nowrap px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-sm font-medium text-gray-700 flex items-center gap-2 hover:bg-gray-100 transition-colors"
                >
                  <span className="max-w-[100px] truncate">{item.from}</span>
                  <span className="text-gray-300">→</span>
                  <span className="max-w-[100px] truncate">{item.to}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8">
          <h3 className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-4">জনপ্রিয় রুট (Popular Routes)</h3>
          <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
            {['উত্তরা - ফার্মগেট', 'মতিঝিল - এয়ারপোর্ট', 'ধানমন্ডি - মিরপুর'].map((route) => (
              <button key={route} className="whitespace-nowrap px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700">
                {route}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
