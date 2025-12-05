
import React, { useState } from 'react';
import { Transaction, UserState } from '../types';

interface WalletSectionProps {
  userState: UserState;
  onWithdraw: (amount: number, method: string, number: string) => void;
  transactions: Transaction[];
}

const WalletSection: React.FC<WalletSectionProps> = ({ userState, onWithdraw, transactions }) => {
  const [amount, setAmount] = useState<string>('');
  const [method, setMethod] = useState<string>('Bkash');
  const [number, setNumber] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const withdrawAmount = parseFloat(amount);
    
    if (isNaN(withdrawAmount) || withdrawAmount < 500) {
      alert("সর্বনিম্ন উত্তোলন ৫০০ টাকা (Minimum withdrawal is 500 Taka)");
      return;
    }
    if (withdrawAmount > userState.balance) {
      alert("পর্যাপ্ত ব্যালেন্স নেই (Insufficient balance)!");
      return;
    }
    if (number.length < 11) {
      alert("সঠিক নাম্বার দিন (Please enter a valid number)");
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
        onWithdraw(withdrawAmount, method, number);
        setAmount('');
        setNumber('');
        setLoading(false);
        alert("উত্তোলনের অনুরোধ সফল হয়েছে! (Withdrawal request submitted successfully!)");
    }, 1500);
  };

  return (
    <div className="p-6 pb-24 max-w-2xl mx-auto space-y-6">
      <div className="bg-gradient-to-br from-indigo-900 to-indigo-700 p-8 rounded-2xl shadow-xl text-white text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-white opacity-5 rounded-2xl transform rotate-12 scale-150"></div>
        <p className="text-indigo-200 text-sm uppercase tracking-wider font-semibold relative z-10">বর্তমান ব্যালেন্স (Current Balance)</p>
        <h1 className="text-5xl font-extrabold mt-2 tracking-tight relative z-10">৳ {userState.balance.toFixed(2)}</h1>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
        <h3 className="text-xl font-bold text-gray-800 mb-6">টাকা উত্তোলন (Withdraw)</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">পেমেন্ট মেথড (Select Method)</label>
                <div className="grid grid-cols-3 gap-3">
                    {['Bkash', 'Nagad', 'Rocket'].map((m) => (
                        <button
                            type="button"
                            key={m}
                            onClick={() => setMethod(m)}
                            className={`py-3 px-2 rounded-xl border text-sm font-bold transition-all ${
                                method === m 
                                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' 
                                : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                            }`}
                        >
                            {m}
                        </button>
                    ))}
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">অ্যাকাউন্ট নাম্বার (Account Number)</label>
                <input
                    type="number"
                    value={number}
                    onChange={(e) => setNumber(e.target.value)}
                    placeholder="017xxxxxxxx"
                    className="w-full p-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none bg-gray-50 focus:bg-white transition-all"
                    required
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">টাকার পরিমাণ (Min 500৳)</label>
                <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="500"
                    min="500"
                    className="w-full p-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none bg-gray-50 focus:bg-white transition-all"
                    required
                />
            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-4 rounded-xl shadow-lg shadow-indigo-200 transition-all active:scale-95 disabled:bg-gray-400 disabled:shadow-none"
            >
                {loading ? 'প্রসেসিং...' : 'টাকা উত্তোলন করুন'}
            </button>
        </form>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
        <h3 className="text-lg font-bold text-gray-800 mb-4">লেনদেনের ইতিহাস (History)</h3>
        {transactions.length === 0 ? (
            <div className="text-center text-gray-400 py-8 text-sm">কোন লেনদেন নেই</div>
        ) : (
            <div className="space-y-3">
                {transactions.map(tx => (
                    <div key={tx.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-xl border border-gray-100">
                        <div>
                            <p className="font-bold text-gray-800 text-sm">{tx.method} - {tx.number}</p>
                            <p className="text-[10px] text-gray-500 mt-1">{new Date(tx.date).toLocaleDateString()} • {new Date(tx.date).toLocaleTimeString()}</p>
                        </div>
                        <div className="text-right">
                            <p className="font-bold text-red-500 text-sm">- ৳{tx.amount}</p>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700 mt-1 inline-block font-medium">{tx.status}</span>
                        </div>
                    </div>
                ))}
            </div>
        )}
      </div>
    </div>
  );
};

export default WalletSection;