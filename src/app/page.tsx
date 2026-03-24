import Link from 'next/link';
import { Wallet, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="flex-1 flex flex-col bg-tippay-white">
      <header className="px-6 py-4 flex justify-between items-center bg-t-card shadow-sm sticky top-0 z-10 border-b border-tippay-blue/5">
        <h1 className="text-2xl font-black text-tippay-blue tracking-tight">Tippay</h1>
        <Link href="/login" className="text-tippay-blue font-semibold tap-effect px-4 py-2 hover:bg-tippay-white rounded-full transition-colors border border-transparent hover:border-tippay-blue/20">
          Sign In
        </Link>
      </header>
      
      <main className="flex-1 px-4 py-12 max-w-lg mx-auto w-full">
        <section className="text-center mb-16 mt-4">
          <div className="inline-flex items-center justify-center p-5 bg-tippay-gold text-tippay-navy rounded-3xl mb-8 shadow-inner">
            <Zap className="w-10 h-10" />
          </div>
          <h2 className="text-5xl font-black text-tippay-navy mb-6 tracking-tight leading-tight">
            Tap.<br/>Appreciate.<br/>Reward.
          </h2>
          <p className="text-lg text-tippay-blue/80 mb-10 pb-2 font-medium">
            The frictionless way to tip service workers instantly. No cash, no awkward moments.
          </p>
          <div className="flex justify-center">
            <Link href="/login" className="w-full max-w-xs py-4 px-6 bg-tippay-blue text-white rounded-2xl font-black text-lg tap-effect flex justify-center items-center hover:bg-tippay-navy transition-all">
              Get Started
            </Link>
          </div>
        </section>

        <section className="space-y-5">
          <div className="bento-card flex items-center gap-5 p-5">
            <div className="p-4 bg-tippay-gold/30 text-tippay-gold-dark rounded-2xl">
              <Zap className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-extrabold text-tippay-navy text-lg">Instant Tipping</h3>
              <p className="text-tippay-blue/70 text-sm mt-1 font-medium">Just tap your phone and done.</p>
            </div>
          </div>
          
          <div className="bento-card flex items-center gap-5 p-5">
            <div className="p-4 bg-tippay-blue/10 text-tippay-blue rounded-2xl border border-tippay-blue/20">
              <Wallet className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-extrabold text-tippay-navy text-lg">Wallet Powered</h3>
              <p className="text-tippay-blue/70 text-sm mt-1 font-medium">Load once, tip everywhere securely.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
