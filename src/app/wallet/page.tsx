import Link from 'next/link';
import { ArrowDownLeft, ArrowUpRight, Plus, History, Wallet } from 'lucide-react';

export default function WalletPage() {
  return (
    <div className="flex-1 min-h-screen bg-tippay-white flex flex-col">
      <header className="px-6 py-4 flex items-center justify-between bg-t-card shadow-sm sticky top-0 z-10 border-b border-tippay-blue/5">
        <h1 className="text-2xl font-black text-tippay-navy tracking-tight">My Wallet</h1>
        <div className="w-10 h-10 rounded-full bg-tippay-gold text-tippay-navy flex items-center justify-center font-black shadow-sm border border-tippay-gold-dark/20 text-lg">
          A
        </div>
      </header>

      <main className="flex-1 p-4 max-w-lg mx-auto w-full space-y-6 pt-6">
        {/* Balance Card - Using Primary Blue (30%) */}
        <div className="bento-card bg-tippay-blue text-white border-0 shadow-md relative overflow-hidden p-8">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <Wallet className="w-48 h-48 rotate-12" />
          </div>
          <p className="text-tippay-gold font-bold mb-2 relative z-10 text-sm uppercase tracking-widest">Available Balance</p>
          <h2 className="text-6xl font-black mb-10 relative z-10 tracking-tight">₹450</h2>
          <div className="flex gap-3 relative z-10">
            <button className="flex-1 bg-tippay-gold text-tippay-navy py-3.5 rounded-2xl font-black tap-effect flex items-center justify-center gap-2">
              <Plus className="w-5 h-5" /> Load
            </button>
            <button className="flex-1 bg-tippay-navy text-white py-3.5 rounded-2xl font-black tap-effect flex items-center justify-center gap-2 shadow-inner">
              <ArrowUpRight className="w-5 h-5" /> Withdraw
            </button>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="pt-2">
          <h3 className="font-extrabold text-tippay-navy mb-4 px-2 flex items-center gap-2 text-lg">
            <History className="w-5 h-5 text-tippay-blue/60" /> Recent Activity
          </h3>
          <div className="space-y-3">
            {[
              { id: 1, type: 'tip', amount: '-₹50', name: 'Ravi Kumar', role: 'Waiter', time: 'Today, 2:30 PM' },
              { id: 2, type: 'load', amount: '+₹500', name: 'Wallet Top-up', role: 'Razorpay', time: 'Yesterday' },
              { id: 3, type: 'tip', amount: '-₹20', name: 'Sunil', role: 'Delivery', time: 'Mar 10' }
            ].map(tx => (
              <div key={tx.id} className="bento-card py-4 px-5 flex items-center justify-between border-tippay-blue/5 hover:border-tippay-blue/10">
                <div className="flex gap-4 items-center">
                  <div className={`p-3 rounded-2xl ${tx.type === 'tip' ? 'bg-tippay-gold/20 text-tippay-gold-dark' : 'bg-tippay-blue/10 text-tippay-blue'}`}>
                    {tx.type === 'tip' ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownLeft className="w-5 h-5" />}
                  </div>
                  <div>
                    <p className="font-black text-tippay-navy text-lg">{tx.name}</p>
                    <p className="text-xs text-tippay-blue/70 font-semibold">{tx.role} • {tx.time}</p>
                  </div>
                </div>
                <div className={`font-black text-xl tracking-tight ${tx.type === 'tip' ? 'text-tippay-navy' : 'text-tippay-blue'}`}>
                  {tx.amount}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
