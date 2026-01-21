
import React from 'react';

export const ICONS = {
  Home: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
    </svg>
  ),
  Contribute: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
  ),
  Saved: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z" />
    </svg>
  ),
  Profile: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
    </svg>
  ),
  Bus: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.129-1.125V8.417c0-.441-.26-.835-.659-1.026l-1.954-.937c-.39-.187-.824-.282-1.264-.282H4.875c-.621 0-1.125.504-1.125 1.125v10.5M16.5 18.75h-9m9 0a1.5 1.5 0 0 1 3 0m-3 0a1.5 1.5 0 0 0 3 0m-3-12h1.125c.621 0 1.125.504 1.125 1.125v10.5m-15.75-1.125h15.75M8.25 9.75h3.75m-3.75 3h3.75m3.75-3h3.75m-3.75 3h3.75" />
    </svg>
  ),
  Train: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z" />
    </svg>
  )
};

export const MOCK_ROUTES: any[] = [
  {
    id: '1',
    vehicleType: 'bus',
    vehicleName: 'Turag Transport',
    vehicleNameBn: 'তুরাগ ট্রান্সপোর্ট',
    pickupPoint: 'Uttara House Building',
    pickupPointBn: 'উত্তরা হাউস বিল্ডিং',
    fare: 45,
    estimatedTime: '45 mins',
    estimatedTimeBn: '৪৫ মিনিট',
    steps: ['Walk to House Building', 'Wait at Bus Stand', 'Get on Turag Bus', 'Alight at Farmgate'],
    stepsBn: ['হাউস বিল্ডিং পর্যন্ত হাঁটুন', 'বাস স্ট্যান্ডে অপেক্ষা করুন', 'তুরাগ বাসে উঠুন', 'ফার্মগেটে নামুন']
  },
  {
    id: '2',
    vehicleType: 'bus',
    vehicleName: 'Bikash Paribahan',
    vehicleNameBn: 'বিকাশ পরিবহন',
    pickupPoint: 'Airport Road',
    pickupPointBn: 'এয়ারপোর্ট রোড',
    fare: 35,
    estimatedTime: '55 mins',
    estimatedTimeBn: '৫৫ মিনিট',
    steps: ['Walk to Airport Station', 'Take Bikash Bus', 'Exit at Mohakhali'],
    stepsBn: ['এয়ারপোর্ট স্টেশনে হাঁটুন', 'বিকাশ বাসে উঠুন', 'মহাখালীতে নামুন']
  },
  {
    id: '3',
    vehicleType: 'train',
    vehicleName: 'Dhaka Metro Rail',
    vehicleNameBn: 'ঢাকা মেট্রো রেল',
    pickupPoint: 'Uttara North Station',
    pickupPointBn: 'উত্তরা উত্তর স্টেশন',
    fare: 60,
    estimatedTime: '20 mins',
    estimatedTimeBn: '২০ মিনিট',
    steps: ['Reach Metro Station', 'Buy Ticket/Pass', 'Take Train (Line 6)', 'Exit at Motijheel'],
    stepsBn: ['মেট্রো স্টেশনে পৌঁছান', 'টিকিট/পাস কিনুন', 'ট্রেন ধরুন (লাইন ৬)', 'মতিঝিলে নামুন']
  }
];
