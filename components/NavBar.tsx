import React from 'react';
import { ViewState } from '../types';

interface NavBarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

const NavBar: React.FC<NavBarProps> = ({ currentView, setView }) => {
  const navItems = [
    { view: ViewState.HOME, label: 'Home', icon: '🏠' },
    { view: ViewState.ANALYZER, label: 'AI Scan', icon: '📸' },
    { view: ViewState.EARN, label: 'Task', icon: '💰' },
    { view: ViewState.QUIZ, label: 'Quiz', icon: '☪️' },
    { view: ViewState.WALLET, label: 'Wallet', icon: '🏦' },
  ];

  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] pb-safe z-50">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => (
          <button
            key={item.view}
            onClick={() => setView(item.view)}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors active:scale-95 ${
              currentView === item.view ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <span className="text-2xl">{item.icon}</span>
            <span className="text-[10px] font-bold tracking-wide">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default NavBar;