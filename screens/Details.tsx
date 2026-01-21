
import React from 'react';
import Map from '../components/Map';
import { RouteOption } from '../types';

interface DetailsProps {
  route: RouteOption;
  onBack: () => void;
}

const Details: React.FC<DetailsProps> = ({ route, onBack }) => {
  return (
    <div className="flex flex-col h-full bg-white">
      <div className="relative h-[40vh]">
        <Map showRoute className="h-full" />
        <button 
          onClick={onBack}
          className="absolute top-4 left-4 p-3 bg-white rounded-full shadow-lg text-gray-800"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
          </svg>
        </button>
      </div>

      <div className="flex-1 px-6 py-8 overflow-y-auto bg-white rounded-t-3xl -mt-6 z-10 shadow-2xl">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-black text-gray-900">{route.vehicleNameBn}</h1>
            <p className="text-gray-500 font-medium mt-1">গন্তব্যে পৌঁছানোর ধাপগুলো</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-black text-blue-600">৳{route.fare}</div>
            <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">আনুমানিক ভাড়া</div>
          </div>
        </div>

        <div className="space-y-10 relative">
          <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-blue-100"></div>
          
          {route.stepsBn.map((step, idx) => (
            <div key={idx} className="flex gap-6 relative">
              <div className={`z-10 w-4 h-4 rounded-full border-4 border-white shadow-sm ${idx === 0 ? 'bg-blue-600' : idx === route.stepsBn.length - 1 ? 'bg-red-500' : 'bg-blue-300'}`}></div>
              <div className="flex-1">
                <p className="text-lg font-semibold text-gray-800 leading-tight">{step}</p>
                <p className="text-sm text-gray-400 mt-1">
                  {idx === 0 ? 'আপনার বর্তমান অবস্থান থেকে' : idx === route.stepsBn.length - 1 ? 'আপনার গন্তব্য' : 'পরবর্তী ধাপ'}
                </p>
              </div>
            </div>
          ))}
        </div>

        <button className="w-full mt-12 py-5 bg-green-600 text-white rounded-2xl font-bold text-xl shadow-lg shadow-green-100 flex items-center justify-center gap-3">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.042 21.672 13.684 16.6m0 0-2.51 2.225.569-9.47 5.227 7.917-3.286-.672ZM12 2.25V4.5m5.834.166-1.591 1.591M20.25 10.5H18M16.5 16.5l-1.591-1.591m-9-1.591L4.318 14.89M3.75 10.5H6M4.5 4.5l1.591 1.591M12 18.75V21" />
          </svg>
          যাত্রা শুরু করুন (Navigate)
        </button>
      </div>
    </div>
  );
};

export default Details;
