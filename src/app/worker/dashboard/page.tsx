import { Wallet, TrendingUp, IndianRupee, History, Download } from 'lucide-react';

export default function WorkerDashboard() {
  return (
    <div className="flex-1 min-h-screen bg-tippay-white flex flex-col">
      <header className="px-6 py-4 flex items-center justify-between bg-t-card shadow-[0_2px_10px_rgba(15,76,129,0.05)] sticky top-0 z-10 border-b border-tippay-blue/5">
        <div>
          <h1 className="text-xl font-black text-tippay-navy tracking-tight">Dashboard</h1>
          <p className="text-xs text-tippay-gold-dark font-black tracking-wide uppercase mt-0.5">Ravi Kumar • Taj Hotel</p>
        </div>
        <div className="w-11 h-11 rounded-full bg-tippay-gold/20 text-tippay-blue flex items-center justify-center font-bold border-2 border-t-card shadow-sm p-0.5">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ravi" alt="Profile" className="w-full h-full rounded-full" />
        </div>
      </header>

      <main className="flex-1 p-4 max-w-lg mx-auto w-full space-y-5 pt-6">
        
        {/* Earnings Overview Card */}
        <div className="bento-card bg-tippay-blue text-white shadow-[0_12px_24px_rgba(15,76,129,0.3)] p-8 relative overflow-hidden border-0">
          <div className="absolute top-[-20%] right-[-10%] opacity-10 pointer-events-none">
            <TrendingUp className="w-48 h-48 text-tippay-white" />
          </div>
          <p className="text-tippay-gold font-bold mb-1 relative z-10 uppercase text-xs tracking-widest">Today's Earnings</p>
          <div className="flex items-baseline gap-3 relative z-10 mb-8">
            <span className="text-6xl font-black tracking-tight">₹450</span>
            <span className="text-tippay-navy font-black text-sm bg-tippay-gold px-2.5 py-1.5 rounded-xl flex items-center gap-1 shadow-sm">
              <TrendingUp className="w-3.5 h-3.5" /> +12%
            </span>
          </div>
          
          <div className="grid grid-cols-2 gap-4 relative z-10 border-t border-tippay-gold/20 pt-5">
            <div>
              <p className="text-tippay-white/70 text-xs font-semibold uppercase tracking-wider mb-1">This Week</p>
              <p className="font-black text-2xl tracking-tight">₹2,840</p>
            </div>
            <div>
              <p className="text-tippay-white/70 text-xs font-semibold uppercase tracking-wider mb-1">Lifetime</p>
              <p className="font-black text-2xl tracking-tight">₹12,450</p>
            </div>
          </div>
        </div>

        {/* Withdrawal Button */}
        <button className="w-full bg-t-card text-tippay-navy border border-tippay-blue/10 py-4.5 rounded-2xl font-black tap-effect flex items-center justify-center gap-3 shadow-sm hover:border-tippay-blue/30 transition-all outline-none">
          <Download className="w-5 h-5 text-tippay-blue" />
          Withdraw to Bank Account
        </button>

        {/* Transaction History */}
        <div className="pt-2">
          <h3 className="font-extrabold text-tippay-navy mb-4 px-2 flex items-center gap-2 text-lg tracking-tight">
            <History className="w-5 h-5 text-tippay-blue/60" /> Recent Tips
          </h3>
          <div className="space-y-3">
            {[
              { id: 1, amount: '₹50', time: 'Today, 2:30 PM', customer: 'Anonymous' },
              { id: 2, amount: '₹100', time: 'Today, 1:15 PM', customer: 'Arjun Mehta' },
              { id: 3, amount: '₹20', time: 'Yesterday, 8:45 PM', customer: 'Anonymous' }
            ].map(tx => (
              <div key={tx.id} className="bento-card py-4 px-5 flex items-center justify-between hover:shadow-[0_8px_20px_rgba(15,76,129,0.08)] transition-all border border-tippay-blue/5">
                <div className="flex gap-4 items-center">
                  <div className="p-3 bg-tippay-gold/20 text-tippay-gold-dark rounded-2xl">
                    <IndianRupee className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-black text-tippay-navy text-lg">{tx.customer}</p>
                    <p className="text-xs text-tippay-blue/70 font-semibold">{tx.time}</p>
                  </div>
                </div>
                <div className="font-black text-tippay-navy text-xl">
                  +{tx.amount}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
