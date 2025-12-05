
import React, { useState, useEffect } from 'react';
import { UserState, ViewState, Transaction } from './types';
import NavBar from './components/NavBar';
import ImageAnalyzer from './components/ImageAnalyzer';
import EarnSection from './components/EarnSection';
import WalletSection from './components/WalletSection';
import QuizSection from './components/QuizSection';
import { openAd } from './services/adService';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.HOME);
  const [isLoading, setIsLoading] = useState(true);
  const [showAdPopup, setShowAdPopup] = useState(false);
  
  // Initialize state from local storage or defaults
  const [userState, setUserState] = useState<UserState>(() => {
    const saved = localStorage.getItem('userState');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Reset daily counter if date changed
      const today = new Date().toISOString().split('T')[0];
      if (parsed.lastAdWatchDate !== today) {
        return { ...parsed, adsWatchedToday: 0, lastAdWatchDate: today };
      }
      return parsed;
    }
    return {
      balance: 0,
      adsWatchedToday: 0,
      lastAdWatchDate: new Date().toISOString().split('T')[0]
    };
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : [];
  });

  // Simulate Splash Screen
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // 2-Minute Ad Timer Logic
  useEffect(() => {
    const adInterval = setInterval(() => {
      setShowAdPopup(true);
    }, 120000); // 120,000 ms = 2 minutes

    return () => clearInterval(adInterval);
  }, []);

  const handleAdPopupClick = () => {
    openAd();
    setShowAdPopup(false);
  };

  // Persist state
  useEffect(() => {
    localStorage.setItem('userState', JSON.stringify(userState));
  }, [userState]);

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const handleReward = (amount: number) => {
    setUserState(prev => ({
      ...prev,
      balance: prev.balance + amount
    }));
  };

  const handleIncrementAdCount = () => {
     setUserState(prev => ({
       ...prev,
       adsWatchedToday: prev.adsWatchedToday + 1,
       lastAdWatchDate: new Date().toISOString().split('T')[0]
     }));
  };

  const handleWithdraw = (amount: number, method: string, number: string) => {
    setUserState(prev => ({
      ...prev,
      balance: prev.balance - amount
    }));

    const newTx: Transaction = {
      id: Date.now().toString(),
      amount,
      method,
      number,
      date: new Date().toISOString(),
      status: 'Pending'
    };

    setTransactions(prev => [newTx, ...prev]);
  };

  const renderContent = () => {
    switch (view) {
      case ViewState.HOME:
        return (
          <div className="p-6 pb-24 text-center space-y-6 animate-fade-in">
             <div className="bg-white p-8 rounded-2xl shadow-md border border-gray-100">
               <h2 className="text-3xl font-bold text-gray-800 mb-2">স্বাগতম!</h2>
               <p className="text-gray-500 mb-8">live on অ্যাপে কাজ করে আয় করুন।</p>
               
               <div className="grid grid-cols-2 gap-4">
                 <button onClick={() => setView(ViewState.EARN)} className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-6 rounded-2xl hover:shadow-md transition-all active:scale-95 border border-indigo-200">
                    <span className="text-4xl block mb-3">💰</span>
                    <span className="font-bold text-indigo-700 text-lg">টাস্ক</span>
                 </button>
                 <button onClick={() => setView(ViewState.ANALYZER)} className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-2xl hover:shadow-md transition-all active:scale-95 border border-purple-200">
                    <span className="text-4xl block mb-3">📸</span>
                    <span className="font-bold text-purple-700 text-lg">AI স্ক্যান</span>
                 </button>
                 <button onClick={() => setView(ViewState.QUIZ)} className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 rounded-2xl hover:shadow-md transition-all active:scale-95 border border-emerald-200">
                    <span className="text-4xl block mb-3">☪️</span>
                    <span className="font-bold text-emerald-700 text-lg">কুইজ</span>
                 </button>
                 <button onClick={() => setView(ViewState.WALLET)} className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-2xl hover:shadow-md transition-all active:scale-95 border border-orange-200">
                    <span className="text-4xl block mb-3">🏦</span>
                    <span className="font-bold text-orange-700 text-lg">ওয়ালেট</span>
                 </button>
               </div>

               <div className="mt-8 bg-blue-50 p-4 rounded-xl border border-blue-100">
                  <p className="text-sm text-blue-800 font-medium">প্রতিদিন ২০০টি বিজ্ঞাপন দেখুন এবং কুইজ খেলে আনলিমিটেড আয় করুন!</p>
               </div>
             </div>
          </div>
        );
      case ViewState.ANALYZER:
        return <div className="animate-fade-in"><ImageAnalyzer /></div>;
      case ViewState.EARN:
        return <div className="animate-fade-in"><EarnSection 
                  userState={userState} 
                  onReward={handleReward} 
                  incrementAdCount={handleIncrementAdCount}
                /></div>;
      case ViewState.QUIZ:
        return <div className="animate-fade-in"><QuizSection onReward={handleReward} /></div>;
      case ViewState.WALLET:
        return <div className="animate-fade-in"><WalletSection 
                  userState={userState} 
                  onWithdraw={handleWithdraw} 
                  transactions={transactions} 
                /></div>;
      default:
        return null;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-indigo-600 flex flex-col items-center justify-center text-white">
         <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-white mb-6"></div>
         <h1 className="text-4xl font-bold tracking-wider mb-2">live on</h1>
         <p className="text-indigo-200 text-sm tracking-widest uppercase">Earning App</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <div className="max-w-md mx-auto min-h-screen bg-gray-50 relative shadow-2xl overflow-hidden">
        {/* Header */}
        <header className="bg-white px-4 py-3 shadow-sm sticky top-0 z-10 flex items-center justify-between border-b border-gray-100">
            <h1 className="text-xl font-black text-indigo-800 flex items-center tracking-tight">
              <span className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-1.5 rounded-lg mr-2 shadow-sm text-sm">LO</span> 
              live on
            </h1>
            <div className="bg-indigo-50 px-3 py-1.5 rounded-full border border-indigo-100 shadow-sm flex items-center space-x-2">
               <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider">Balance</span>
               <span className="text-sm font-bold text-indigo-800">৳ {userState.balance.toFixed(2)}</span>
            </div>
        </header>

        <main>
          {renderContent()}
        </main>

        <NavBar currentView={view} setView={setView} />

        {/* 2-Minute Ad Popup */}
        {showAdPopup && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
             <div className="bg-white rounded-2xl p-6 max-w-sm w-full text-center shadow-2xl border-4 border-indigo-100 relative">
                <button 
                  onClick={() => setShowAdPopup(false)} 
                  className="absolute top-2 right-2 text-gray-300 hover:text-gray-500"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <div className="text-6xl mb-4 animate-bounce">🎁</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">বোনাস সংগ্রহ করুন!</h3>
                <p className="text-gray-500 mb-6 text-sm">অ্যাপটি চালিয়ে যেতে এখনই বিজ্ঞাপনটি দেখুন।</p>
                <button 
                  onClick={handleAdPopupClick}
                  className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all active:scale-95"
                >
                  বিজ্ঞাপন দেখুন (Bonus)
                </button>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;