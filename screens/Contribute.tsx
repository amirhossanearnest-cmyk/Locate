
import React, { useState } from 'react';

const Contribute: React.FC = () => {
  const [form, setForm] = useState({
    route: '',
    fare: '',
    vehicle: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for contributing! points awarded.');
  };

  return (
    <div className="flex flex-col h-full bg-blue-600">
      <div className="p-8 pt-12 pb-12">
        <h1 className="text-3xl font-black text-white">তথ্য দিন, পয়েন্ট নিন!</h1>
        <p className="text-blue-100 mt-2 text-lg">সঠিক তথ্য দিয়ে অন্যকে সাহায্য করুন এবং রিওয়ার্ড জিতুন।</p>
        
        <div className="mt-8 bg-blue-500/30 rounded-3xl p-6 flex items-center gap-4 border border-blue-400/30">
          <div className="w-14 h-14 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-2xl font-black text-blue-900">10</span>
          </div>
          <div>
            <p className="text-white font-bold text-lg">আপনার পয়েন্ট</p>
            <p className="text-blue-100 text-sm">আরো ১০ পয়েন্ট হলে রিওয়ার্ড আনলক হবে</p>
          </div>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-t-[40px] px-8 py-10 shadow-2xl overflow-y-auto">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-400 uppercase tracking-widest ml-1">রুট নির্বাচন করুন (Route)</label>
            <select 
              className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-blue-500 font-medium text-lg appearance-none"
              value={form.route}
              onChange={e => setForm({...form, route: e.target.value})}
            >
              <option value="">সিলেক্ট রুট...</option>
              <option value="1">উত্তরা - মতিঝিল</option>
              <option value="2">মিরপুর - ধানমন্ডি</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-400 uppercase tracking-widest ml-1">গাড়ির নাম (Vehicle Name)</label>
            <input 
              type="text"
              placeholder="যেমন: তুরাগ বা আবাবিল"
              className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-blue-500 font-medium text-lg"
              value={form.vehicle}
              onChange={e => setForm({...form, vehicle: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-400 uppercase tracking-widest ml-1">নতুন ভাড়া (New Fare)</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">৳</span>
              <input 
                type="number"
                placeholder="0.00"
                className="w-full pl-10 p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-blue-500 font-medium text-lg"
                value={form.fare}
                onChange={e => setForm({...form, fare: e.target.value})}
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-5 bg-blue-600 text-white rounded-2xl font-bold text-xl shadow-lg shadow-blue-100 active:scale-95 transition-transform mt-4"
          >
            আপডেট সাবমিট করুন
          </button>
        </form>

        <p className="mt-8 text-center text-gray-400 text-sm font-medium">
          তথ্য সঠিক হলে ২৪ ঘণ্টার মধ্যে আপনার পয়েন্ট যোগ হবে।
        </p>
      </div>
    </div>
  );
};

export default Contribute;
