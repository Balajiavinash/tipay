export default function WorkerRegistration() {
  return (
    <div className="min-h-screen bg-tippay-white flex items-center justify-center p-4">
      <div className="bento-card w-full max-w-md p-8 shadow-[0_12px_40px_rgba(15,76,129,0.08)] border-tippay-blue/10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-tippay-navy mb-2 tracking-tight">Join Tippay</h1>
          <p className="text-tippay-blue/70 font-medium">Register to receive instant direct tips via NFC.</p>
        </div>

        <form className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-tippay-navy mb-2 tracking-wide uppercase">Full Name</label>
            <input 
              type="text" 
              placeholder="e.g. Ravi Kumar"
              className="w-full px-4 py-3.5 rounded-xl border border-tippay-blue/20 bg-t-card text-tippay-navy focus:ring-4 focus:ring-tippay-blue/20 focus:border-tippay-blue outline-none transition-all shadow-sm font-medium placeholder:text-tippay-blue/30"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-tippay-navy mb-2 tracking-wide uppercase">Phone Number</label>
            <div className="flex shadow-sm rounded-xl">
              <span className="inline-flex items-center px-4 py-3.5 rounded-l-xl border border-r-0 border-tippay-blue/20 bg-tippay-white text-tippay-blue/70 font-bold">
                +91
              </span>
              <input 
                type="tel" 
                placeholder="98765 43210"
                className="w-full px-4 py-3.5 rounded-r-xl border border-tippay-blue/20 bg-t-card text-tippay-navy focus:ring-4 focus:ring-tippay-blue/20 focus:border-tippay-blue outline-none transition-all font-medium placeholder:text-tippay-blue/30"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-tippay-navy mb-2 tracking-wide uppercase">Workplace <span className="text-tippay-blue/50 normal-case tracking-normal">(Restaurant/Hotel)</span></label>
            <input 
              type="text" 
              placeholder="e.g. Taj Hotel"
              className="w-full px-4 py-3.5 rounded-xl border border-tippay-blue/20 bg-t-card text-tippay-navy focus:ring-4 focus:ring-tippay-blue/20 focus:border-tippay-blue outline-none transition-all shadow-sm font-medium placeholder:text-tippay-blue/30"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-tippay-navy mb-2 tracking-wide uppercase">Aadhaar Number <span className="text-tippay-blue/50 normal-case tracking-normal">(Verification)</span></label>
            <input 
              type="text" 
              placeholder="XXXX XXXX XXXX"
              className="w-full px-4 py-3.5 rounded-xl border border-tippay-blue/20 bg-t-card text-tippay-navy focus:ring-4 focus:ring-tippay-blue/20 focus:border-tippay-blue outline-none transition-all shadow-sm font-black tracking-widest placeholder:tracking-normal placeholder:font-medium placeholder:text-tippay-blue/30"
            />
          </div>

          <button 
            type="button"
            className="w-full py-4 mt-8 rounded-2xl bg-tippay-blue text-white font-black text-lg tap-effect shadow-[0_8px_20px_rgba(15,76,129,0.3)] hover:bg-tippay-navy transition-all outline-none focus:ring-4 focus:ring-tippay-blue/30"
          >
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
}
