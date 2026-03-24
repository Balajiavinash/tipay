import { Users, CreditCard, Activity, CheckCircle, XCircle } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-tippay-white">
      <header className="bg-tippay-blue text-white px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-[0_4px_20px_rgba(15,76,129,0.3)] border-b border-tippay-blue">
        <h1 className="text-xl font-black flex items-center gap-2 tracking-tight">
          <Activity className="w-5 h-5 text-tippay-gold" />
          Tippay Admin
        </h1>
        <div className="text-xs font-black border border-tippay-gold/30 px-3.5 py-1.5 rounded-full bg-tippay-navy text-tippay-gold tracking-widest uppercase shadow-inner">
          Superadmin
        </div>
      </header>

      <main className="p-6 max-w-5xl mx-auto space-y-6 pt-8">
        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bento-card bg-t-card p-6 border border-tippay-blue/10 border-t-4 border-t-tippay-blue">
            <div className="flex items-center gap-3 text-tippay-blue/70 mb-3">
              <Activity className="w-5 h-5" />
              <h3 className="font-bold uppercase tracking-wider text-xs">Total Tip Volume</h3>
            </div>
            <p className="text-4xl font-black text-tippay-navy tracking-tight">₹1,45,200</p>
          </div>
          <div className="bento-card bg-t-card p-6 border border-tippay-gold/20 border-t-4 border-t-tippay-gold-dark">
            <div className="flex items-center gap-3 text-tippay-blue/70 mb-3">
              <Users className="w-5 h-5" />
              <h3 className="font-bold uppercase tracking-wider text-xs">Active Workers</h3>
            </div>
            <p className="text-4xl font-black text-tippay-navy tracking-tight">142</p>
          </div>
          <div className="bento-card bg-t-card p-6 border border-tippay-blue/10 border-t-4 border-t-tippay-navy">
            <div className="flex items-center gap-3 text-tippay-blue/70 mb-3">
              <CreditCard className="w-5 h-5" />
              <h3 className="font-bold uppercase tracking-wider text-xs">NFC Cards Issued</h3>
            </div>
            <p className="text-4xl font-black text-tippay-navy tracking-tight">150</p>
          </div>
        </div>

        {/* Verification Queue */}
        <div className="bento-card p-0 overflow-hidden border border-tippay-blue/10 shadow-[0_8px_30px_rgba(15,76,129,0.06)]">
          <div className="p-6 border-b border-tippay-blue/10 bg-t-card flex items-center">
            <h2 className="text-xl font-black text-tippay-navy flex items-center gap-3 tracking-tight">
              <Users className="w-6 h-6 text-tippay-blue" />
              Worker Verification Queue
            </h2>
          </div>
          <div className="divide-y divide-tippay-blue/5 bg-t-card">
            {[
              { id: 'W-001', name: 'Rakesh Sharma', phone: '+91 9876543210', status: 'Pending Verification', role: 'Barista' },
              { id: 'W-002', name: 'Anjali Desai', phone: '+91 8765432109', status: 'Pending Verification', role: 'Housekeeping' }
            ].map(worker => (
              <div key={worker.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between hover:bg-tippay-blue/5 transition-colors gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-1.5">
                    <h3 className="font-black text-tippay-navy text-xl">{worker.name}</h3>
                    <span className="text-xs bg-tippay-gold/20 text-tippay-gold-dark px-3 py-1.5 rounded-full font-black uppercase tracking-widest">Pending</span>
                  </div>
                  <p className="text-sm text-tippay-blue/80 font-bold">{worker.role} • {worker.phone} <span className="text-tippay-blue/20 mx-2">|</span> ID: {worker.id}</p>
                </div>
                <div className="flex gap-3">
                  <button className="p-3 text-tippay-navy bg-t-card hover:bg-tippay-gold/20 rounded-xl transition-colors border border-tippay-blue/20 tap-effect shadow-sm" title="Approve">
                    <CheckCircle className="w-6 h-6" />
                  </button>
                  <button className="p-3 text-red-500 bg-t-card hover:bg-red-50 rounded-xl transition-colors border border-tippay-blue/20 tap-effect shadow-sm" title="Reject">
                    <XCircle className="w-6 h-6" />
                  </button>
                  <button className="px-6 py-3 bg-tippay-blue text-white rounded-xl font-bold text-sm tap-effect shadow-sm hover:bg-tippay-navy transition-colors tracking-wide">
                    Assign Card
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
