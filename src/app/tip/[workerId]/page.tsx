'use client';
import { useState } from 'react';
import { CheckCircle2, Heart } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function TipPage() {
  const params = useParams();
  const workerId = params.workerId as string;
  const [selectedTip, setSelectedTip] = useState<number>(20);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleTip = () => {
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-t-card flex flex-col items-center justify-center p-6 text-center">
        <div className="w-28 h-28 bg-tippay-gold/20 rounded-full flex items-center justify-center mb-8 animate-bounce shadow-lg shadow-tippay-gold/10">
          <CheckCircle2 className="w-14 h-14 text-tippay-gold-dark" />
        </div>
        <h2 className="text-4xl font-black text-tippay-navy mb-4 tracking-tight">Tip Sent!</h2>
        <p className="text-tippay-blue/80 mb-10 max-w-xs text-lg font-medium">
          Ravi Kumar has received ₹{selectedTip}. Thank you for your appreciation!
        </p>
        <Link href="/wallet" className="w-full max-w-xs py-4 rounded-2xl bg-tippay-blue text-white font-black tap-effect block shadow-md">
          Back to Wallet
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-tippay-white flex flex-col p-4">
      <main className="flex-1 max-w-md w-full mx-auto flex flex-col justify-center space-y-6 pt-12">
        {/* Worker Profile Card */}
        <div className="bento-card text-center relative pt-16 pb-8 mb-4 border-0 shadow-sm">
          <div className="absolute -top-14 left-1/2 -translate-x-1/2">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ravi" 
              alt="Worker" 
              className="w-28 h-28 rounded-full border-[6px] border-t-card shadow-md bg-tippay-gold/10 p-1"
            />
          </div>
          <h2 className="text-3xl font-black text-tippay-navy tracking-tight">Ravi Kumar</h2>
          <p className="text-tippay-gold-dark font-black tracking-wide mb-2 uppercase text-sm mt-1">Taj Hotel</p>
          <p className="text-xs text-tippay-blue/50 font-mono font-bold">ID: {workerId}</p>
        </div>

        {/* Tip Selection */}
        <div className="space-y-4">
          <h3 className="font-extrabold text-tippay-navy text-center text-lg">Select Tip Amount</h3>
          <div className="grid grid-cols-3 gap-4">
            {[10, 20, 50].map(amt => (
              <button
                key={amt}
                onClick={() => setSelectedTip(amt)}
                className={`py-5 rounded-2xl font-black text-2xl tap-effect border-2 transition-all ${
                  selectedTip === amt 
                    ? 'border-tippay-blue bg-tippay-blue text-white shadow-md scale-105' 
                    : 'border-transparent bg-t-card text-tippay-navy shadow-sm hover:shadow-md hover:border-tippay-blue/20'
                }`}
              >
                ₹{amt}
              </button>
            ))}
          </div>
          <div className="bento-card py-2 px-6 flex items-center border-2 border-transparent hover:border-tippay-blue/10 focus-within:!border-tippay-blue focus-within:shadow-md transition-all bg-t-card">
            <span className="text-tippay-blue/40 font-black text-2xl mr-2">₹</span>
            <input 
              type="number" 
              placeholder="Custom"
              className="w-full py-4 outline-none font-black text-2xl text-tippay-navy placeholder:text-tippay-blue/30 bg-transparent"
              value={selectedTip || ''}
              onChange={(e) => setSelectedTip(Number(e.target.value))}
            />
          </div>
        </div>

        {/* Pay Button */}
        <button 
          onClick={handleTip}
          className="w-full py-5 mt-6 rounded-3xl bg-tippay-gold text-tippay-navy font-black text-xl tap-effect flex items-center justify-center gap-3 shadow-[0_8px_20px_rgba(247,231,206,0.5)] hover:shadow-lg transition-all"
        >
          <Heart className="w-6 h-6 fill-current text-tippay-navy" />
          Pay ₹{selectedTip}
        </button>
      </main>
    </div>
  );
}
