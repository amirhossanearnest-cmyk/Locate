
import React, { useState, useEffect } from 'react';
import { Screen, RouteOption, GroundingLink } from './types';
import Home from './screens/Home';
import Results from './screens/Results';
import Details from './screens/Details';
import Contribute from './screens/Contribute';
import BottomNav from './components/BottomNav';
import { MOCK_ROUTES } from './constants';
import { GoogleGenAI } from "@google/genai";

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.HOME);
  const [selectedRoute, setSelectedRoute] = useState<RouteOption | null>(null);
  const [results, setResults] = useState<RouteOption[]>(MOCK_ROUTES);
  const [isSearching, setIsSearching] = useState(false);
  const [userLocation, setUserLocation] = useState<{ latitude: number; longitude: number } | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setUserLocation({ latitude: pos.coords.latitude, longitude: pos.coords.longitude }),
        (err) => console.warn("Geolocation access denied", err)
      );
    }
  }, []);

  const handleSearch = async (from: string, to: string) => {
    setIsSearching(true);
    setCurrentScreen(Screen.RESULTS);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const config: any = {
        tools: [{ googleMaps: {} }],
      };

      if (userLocation) {
        config.toolConfig = {
          retrievalConfig: {
            latLng: userLocation
          }
        };
      }

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `I am looking for local transport options from ${from} to ${to} in Dhaka, Bangladesh. Please find the best route and verify the locations using Maps.`,
        config
      });

      // Extract grounding links
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      const mapsLinks: GroundingLink[] = chunks
        .filter((c: any) => c.maps)
        .map((c: any) => ({
          uri: c.maps.uri,
          title: c.maps.title
        }));

      // In a real production app, we would parse response.text to build dynamic routes.
      // For this prototype, we'll enrich our mock data with the real grounding links found by Gemini.
      const enrichedResults = MOCK_ROUTES.map((route, idx) => ({
        ...route,
        groundingLinks: mapsLinks.slice(idx * 2, (idx + 1) * 2) // Distribute links
      }));

      setResults(enrichedResults);
    } catch (error) {
      console.error("Search failed:", error);
      // Fallback to mock data if AI fails
      setResults(MOCK_ROUTES);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSelectRoute = (route: RouteOption) => {
    setSelectedRoute(route);
    setCurrentScreen(Screen.DETAILS);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.HOME:
        return <Home onSearch={handleSearch} />;
      case Screen.RESULTS:
        return (
          <Results 
            routes={results}
            loading={isSearching}
            onSelectRoute={handleSelectRoute} 
            onBack={() => setCurrentScreen(Screen.HOME)} 
          />
        );
      case Screen.DETAILS:
        return selectedRoute ? (
          <Details route={selectedRoute} onBack={() => setCurrentScreen(Screen.RESULTS)} />
        ) : <Home onSearch={handleSearch} />;
      case Screen.CONTRIBUTE:
        return <Contribute />;
      case Screen.SAVED:
        return (
          <div className="flex flex-col items-center justify-center h-full text-gray-400 px-10 text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">সংরক্ষিত কোনো রুট নেই</h2>
            <p>আপনার পছন্দের রুটগুলো এখানে দেখতে পাবেন।</p>
          </div>
        );
      case Screen.PROFILE:
        return (
          <div className="flex flex-col h-full bg-white px-6 pt-12">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-3xl">👤</div>
              <div>
                <h2 className="text-2xl font-black text-gray-900">রোহান আহমেদ</h2>
                <p className="text-gray-500 font-medium">লেভেল ২ কন্ট্রিবিউটর</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-gray-50 p-6 rounded-3xl">
                <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mb-1">মোট পয়েন্ট</p>
                <p className="text-3xl font-black text-blue-600">১২৫০</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-3xl">
                <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mb-1">রুট শেয়ার</p>
                <p className="text-3xl font-black text-green-600">৪৫</p>
              </div>
            </div>

            <div className="space-y-4">
              {['অ্যাকাউন্ট সেটিংস', 'সাহায্য ও সাপোর্ট', 'আমাদের সম্পর্কে', 'লগ আউট'].map(item => (
                <button key={item} className="w-full p-5 bg-gray-50 rounded-2xl text-left font-bold text-gray-700 flex justify-between items-center">
                  {item}
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-gray-300">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                  </svg>
                </button>
              ))}
            </div>
          </div>
        );
      default:
        return <Home onSearch={handleSearch} />;
    }
  };

  return (
    <div className="max-w-md mx-auto h-screen bg-white shadow-2xl overflow-hidden flex flex-col relative select-none">
      <div className="flex-1 overflow-hidden">
        {renderScreen()}
      </div>
      
      <BottomNav 
        activeScreen={currentScreen} 
        onNavigate={(screen) => setCurrentScreen(screen)} 
      />
    </div>
  );
};

export default App;
