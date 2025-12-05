
import React, { useState, useEffect } from 'react';
import { UserState } from '../types';
import { openAd } from '../services/adService';

interface EarnSectionProps {
  userState: UserState;
  onReward: (amount: number) => void;
  incrementAdCount: () => void;
}

const DAILY_LIMIT = 200;
const REWARD_PER_AD = 1; // 1 Taka per Ad

const EarnSection: React.FC<EarnSectionProps> = ({ userState, onReward, incrementAdCount }) => {
  const [isWatching, setIsWatching] = useState(false);
  const [timer, setTimer] = useState(0);

  const remainingAds = DAILY_LIMIT - userState.adsWatchedToday;

  useEffect(() => {
    let interval: number;
    if (isWatching && timer > 0) {
      interval = window.setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (isWatching && timer === 0) {
      // Ad finished
      setIsWatching(false);
      onReward(REWARD_PER_AD);
      incrementAdCount();
      alert(`অভিনন্দন! আপনি ${REWARD_PER_AD} টাকা আয় করেছেন।`);
    }
    return () => clearInterval(interval);
  }, [isWatching, timer, onReward, incrementAdCount]);

  const handleWatchAd = () => {
    if (userState.adsWatchedToday >= DAILY_LIMIT) {
      alert("আজকের কোটা শেষ! কাল আবার চেষ্টা করুন।");
      return;
    }
    
    // Open Direct Link Ad
    openAd();

    setIsWatching(true);
    setTimer(10); // 10 seconds wait
  };

  const openLink = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <div className="p-6 pb-24 max-w-2xl mx-auto space-y-6">
       <div className="bg-gradient-to-r from-indigo-600 to-purple-700 p-6 rounded-2xl shadow-lg text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10 text-8xl font-serif">৳</div>
          <h2 className="text-2xl font-bold">ডেইলি টাস্ক</h2>
          <p className="opacity-90 mt-1 text-sm">বিজ্ঞাপন দেখুন এবং টাকা ইনকাম করুন</p>
          <div className="mt-6 flex justify-between items-end bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/10">
            <div>
               <p className="text-[10px] opacity-80 uppercase tracking-wider font-bold">আজকের সম্পন্ন</p>
               <p className="text-3xl font-bold">{userState.adsWatchedToday} <span className="text-base opacity-70">/ {DAILY_LIMIT}</span></p>
            </div>
            <div className="text-right">
               <p className="text-[10px] opacity-80 uppercase tracking-wider font-bold">প্রতি এডে</p>
               <p className="text-2xl font-bold text-yellow-300">{REWARD_PER_AD} ৳</p>
            </div>
          </div>
       </div>

       <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
         <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
            <span className="mr-2">📺</span> আপনার কাজ (Tasks)
         </h3>
         
         <button
           onClick={handleWatchAd}
           disabled={isWatching || remainingAds <= 0}
           className={`w-full py-5 px-6 rounded-xl font-bold text-lg shadow-md transition-all flex flex-col items-center justify-center space-y-1 relative overflow-hidden ${
             isWatching 
               ? 'bg-gray-100 text-gray-500 border border-gray-200' 
               : remainingAds <= 0 
                 ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                 : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-lg active:scale-95'
           }`}
         >
           {isWatching ? (
             <>
                <span className="animate-pulse text-sm">যাচাই করা হচ্ছে...</span>
                <span className="text-3xl font-mono text-indigo-600">{timer}s</span>
             </>
           ) : remainingAds <= 0 ? (
             <span>আজকের কাজ শেষ</span>
           ) : (
             <>
                <div className="flex items-center space-x-2 z-10">
                    <span>বিজ্ঞাপন দেখুন (১ টাকা)</span>
                </div>
                <span className="text-[10px] opacity-80 font-normal z-10">ক্লিক করে ১০ সেকেন্ড অপেক্ষা করুন</span>
             </>
           )}
         </button>
       </div>

       <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
         <h3 className="text-lg font-bold text-gray-800 mb-4">বোনাস অফার</h3>
         <div className="space-y-3">
            <button 
              onClick={() => openLink("https://t.me/earningplatformsr")}
              className="w-full flex items-center justify-between p-4 bg-blue-50 text-blue-800 rounded-xl hover:bg-blue-100 transition-colors border border-blue-100 text-left active:scale-98"
            >
               <div className="flex items-center space-x-3">
                 <span className="text-3xl">✈️</span>
                 <div>
                   <p className="font-bold">টেলিগ্রাম গ্রুপ</p>
                   <p className="text-xs opacity-75">পেমেন্ট প্রুফ দেখতে জয়েন করুন</p>
                 </div>
               </div>
               <span className="text-xs font-bold px-3 py-1 bg-blue-200 rounded-full text-blue-800">JOIN</span>
            </button>

            <button 
              onClick={() => openLink("https://t.me/hamsterearningbot")}
              className="w-full flex items-center justify-between p-4 bg-orange-50 text-orange-800 rounded-xl hover:bg-orange-100 transition-colors border border-orange-100 text-left active:scale-98"
            >
               <div className="flex items-center space-x-3">
                 <span className="text-3xl">🐹</span>
                 <div>
                   <p className="font-bold">হ্যামস্টার ইনকাম</p>
                   <p className="text-xs opacity-75">১০০% গ্যারান্টি পেমেন্ট</p>
                 </div>
               </div>
               <span className="text-xs font-bold px-3 py-1 bg-orange-200 rounded-full text-orange-800">START</span>
            </button>
         </div>
       </div>
    </div>
  );
};

export default EarnSection;