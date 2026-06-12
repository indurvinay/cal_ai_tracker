import React, { useState } from 'react';
import { Flame, Sparkles, Check, ArrowRight, Mail, Lock, User, LogIn, ChevronLeft, ShieldCheck, Heart } from 'lucide-react';

interface AuthScreensProps {
  onAuthSuccess: (userName: string, isNewUser: boolean) => void;
  onQuickBypass: () => void;
}

export function AuthScreens({ onAuthSuccess, onQuickBypass }: AuthScreensProps) {
  const [screen, setScreen] = useState<'splash' | 'login' | 'signup'>('splash');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [error, setError] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please provide your registered email and password.');
      return;
    }

    if (password.length < 4) {
      setError('Password must be at least 4 characters for security.');
      return;
    }

    // Success login
    const parsedName = email.split('@')[0];
    const capitalizedName = parsedName.charAt(0).toUpperCase() + parsedName.slice(1);
    onAuthSuccess(capitalizedName, false);
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password) {
      setError('Please fill in all requested fields.');
      return;
    }

    if (!agreeTerms) {
      setError('You must accept the standard preview medical guidelines.');
      return;
    }

    if (password.length < 4) {
      setError('Please create a secure password (4+ alphanumeric keys).');
      return;
    }

    // Signup starts onboarding
    onAuthSuccess(name, true);
  };

  const loadDemoUser = () => {
    setEmail('alex.johnson@caltrack.ai');
    setPassword('secret123');
    setError('');
  };

  return (
    <div className="min-h-screen bg-[#080808] flex items-center justify-center p-4 relative overflow-hidden" id="auth-screens-wrapper">
      
      {/* GLOWING AMBIENT GRAPHICS */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-rose-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* CORE CONTAINER */}
      <div className="w-full max-w-md bg-[#121212] rounded-3xl border border-neutral-800 p-8 shadow-2xl relative z-10 transition-all">
        
        {/* LOGO COLUMN */}
        <div className="flex flex-col items-center text-center space-y-2 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-rose-500 flex items-center justify-center text-white shadow-xl shadow-rose-500/10 hover:rotate-6 transition-all duration-300">
            <Flame className="w-6 h-6 fill-white text-rose-500" />
          </div>
          <div>
            <div className="flex items-center justify-center gap-1.5">
              <span className="text-base font-black tracking-widest text-white">CALTRACK</span>
              <span className="text-[10px] font-black bg-rose-500/15 text-rose-400 border border-rose-500/25 px-2 py-0.5 rounded-full">AI</span>
            </div>
            <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider mt-0.5">Visional Calorie Sync & Macro Tracker</p>
          </div>
        </div>

        {/* SCREEN 1: SPLASH VIEW */}
        {screen === 'splash' && (
          <div className="space-y-6 animate-scaleUp">
            <div className="text-center space-y-2">
              <h2 className="text-xl font-black text-white tracking-tight leading-snug">
                Camera-to-Diet Metrics <br className="hidden sm:inline" />
                In One Instant Capture ✦
              </h2>
              <p className="text-xs text-neutral-400 max-w-sm mx-auto leading-relaxed">
                Snap any food plate, packaged label, or beverage to evaluate instantaneous calories, protein, and detailed macro ratios.
              </p>
            </div>

            {/* Quick benefit showcase boxes */}
            <div className="bg-neutral-950 p-4 rounded-2xl border border-neutral-900 space-y-3 font-medium">
              {[
                { title: 'AI Visional Analysis', desc: 'Identifies ingredients & logs portion size instantly.' },
                { title: 'Macro Circular Progress Rings', desc: 'Monitors exact calorie, protein, carb, & fat levels.' },
                { title: 'Calendar Streak Ledger', desc: 'Maintains long term adherence and weight deficits.' },
              ].map((b, idx) => (
                <div key={idx} className="flex gap-2.5 items-start">
                  <div className="w-4.5 h-4.5 rounded-full bg-rose-500/10 border border-rose-500/25 flex items-center justify-center text-rose-400 shrink-0 mt-0.5">
                    <Check className="w-3 h-3" />
                  </div>
                  <div>
                    <h4 className="text-[11px] font-bold text-white leading-tight">{b.title}</h4>
                    <p className="text-[10px] text-neutral-500 leading-tight mt-0.5">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={() => setScreen('signup')}
                className="w-full py-3.5 bg-rose-500 hover:bg-rose-600 text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-lg shadow-rose-500/10 hover:shadow-rose-500/20 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
              >
                Create Free Profile <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setScreen('login')}
                className="w-full py-3 bg-neutral-900 hover:bg-neutral-850 text-neutral-300 hover:text-white border border-neutral-800 rounded-xl text-xs font-bold uppercase tracking-wider transition-all"
              >
                Sign In to Account
              </button>
            </div>

            {/* QUICK SEED / BYPASS */}
            <div className="border-t border-neutral-900/80 pt-4 text-center">
              <button
                type="button"
                onClick={onQuickBypass}
                className="text-[11px] font-bold text-neutral-500 hover:text-rose-400 px-3 py-1 bg-neutral-950 rounded-lg hover:bg-neutral-900 transition border border-neutral-900"
                title="Bypass onboarding and view with loaded mock data"
              >
                ⚡ Bypass directly to Simulated Demo Account
              </button>
            </div>
          </div>
        )}

        {/* SCREEN 2: LOGIN VIEW */}
        {screen === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-4 animate-fadeIn">
            {/* Back button */}
            <button
              type="button"
              onClick={() => { setScreen('splash'); setError(''); }}
              className="text-xs text-neutral-500 hover:text-white flex items-center gap-1 select-none"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> Back to intro
            </button>

            <div className="space-y-1">
              <h3 className="text-lg font-extrabold text-white">Log in to CalTrack</h3>
              <p className="text-xs text-neutral-400 leading-normal">Welcome back! Key in your profile credentials below.</p>
            </div>

            {error && (
              <div className="p-3 bg-rose-500/5 border border-rose-500/10 text-[10px] text-rose-400 font-semibold rounded-xl text-left">
                {error}
              </div>
            )}

            <div className="space-y-3.5">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1.5">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@caltrack.ai"
                    className="w-full bg-neutral-900 border border-neutral-800 text-xs text-white rounded-xl pl-10 pr-4 py-2.5.5 py-3 focus:outline-none focus:border-rose-500 translation placeholder:text-neutral-600"
                  />
                  <Mail className="absolute left-3 top-3.5 w-4 h-4 text-neutral-500" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1.5">Secret Keys</label>
                <div className="relative">
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-neutral-900 border border-neutral-800 text-xs text-white rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-rose-500 translation placeholder:text-neutral-600"
                  />
                  <Lock className="absolute left-3 top-3.5 w-4 h-4 text-neutral-500" />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-rose-500 hover:bg-rose-600 text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-lg active:scale-[0.99] transition-all flex items-center justify-center gap-2 mt-4"
            >
              <LogIn className="w-4 h-4" /> Sign In Profile
            </button>

            {/* DEMO ACCELERATOR */}
            <div className="bg-[#141414] p-3.5 rounded-xl border border-neutral-800/85 text-center space-y-2 mt-3 flex flex-col items-center">
              <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-widest">Rapid Sandbox Testing?</span>
              <button
                type="button"
                onClick={loadDemoUser}
                className="py-1.5 px-4 bg-neutral-950 hover:bg-neutral-900 rounded-lg text-[10px] text-rose-400 font-extrabold border border-neutral-850 hover:border-neutral-700 transition"
              >
                Prepopulate Pro Demo User
              </button>
            </div>

            <div className="text-center pt-2">
              <p className="text-[11px] text-neutral-500">
                New user?{' '}
                <button
                  type="button"
                  onClick={() => { setScreen('signup'); setError(''); }}
                  className="text-rose-400 font-bold hover:underline"
                >
                  Create custom profile now
                </button>
              </p>
            </div>
          </form>
        )}

        {/* SCREEN 3: SIGNUP VIEW */}
        {screen === 'signup' && (
          <form onSubmit={handleSignupSubmit} className="space-y-4 animate-fadeIn">
            {/* Back button */}
            <button
              type="button"
              onClick={() => { setScreen('splash'); setError(''); }}
              className="text-xs text-neutral-500 hover:text-white flex items-center gap-1 select-none"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> Back to intro
            </button>

            <div className="space-y-1">
              <h3 className="text-lg font-extrabold text-white">Create secure profile</h3>
              <p className="text-xs text-neutral-400 leading-normal">Register your personal profile metrics securely in sandbox.</p>
            </div>

            {error && (
              <div className="p-3 bg-rose-500/5 border border-rose-500/10 text-[10px] text-rose-400 font-semibold rounded-xl text-left">
                {error}
              </div>
            )}

            <div className="space-y-3">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Your Name</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex"
                    className="w-full bg-neutral-900 border border-neutral-800 text-xs text-white rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-rose-500 placeholder:text-neutral-600"
                  />
                  <User className="absolute left-3 top-3 w-4 h-4 text-neutral-500" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full bg-neutral-900 border border-neutral-800 text-xs text-white rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-rose-500 placeholder:text-neutral-600"
                  />
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-neutral-500" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Password</label>
                <div className="relative">
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-neutral-900 border border-neutral-800 text-xs text-white rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-rose-500 placeholder:text-neutral-600"
                  />
                  <Lock className="absolute left-3 top-3 w-4 h-4 text-neutral-500" />
                </div>
              </div>
            </div>

            {/* Checkbox */}
            <div className="flex gap-2.5 items-start py-1">
              <input
                type="checkbox"
                id="medical-agree"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="mt-0.5 accent-rose-500 rounded border-neutral-800 bg-neutral-900 cursor-pointer w-4 h-4"
              />
              <label htmlFor="medical-agree" className="text-[10px] text-neutral-500 leading-normal cursor-pointer select-none">
                I agree to standard nutrition estimates and consent to use Mifflin-St Jeor metabolic computations.
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-rose-500 hover:bg-rose-600 text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-lg active:scale-[0.99] transition-all flex items-center justify-center gap-1.5 mt-2"
            >
              Continue to Metric intake <ArrowRight className="w-4 h-4" />
            </button>

            <div className="text-center pt-2">
              <p className="text-[11px] text-neutral-500">
                Already registered?{' '}
                <button
                  type="button"
                  onClick={() => { setScreen('login'); setError(''); }}
                  className="text-rose-400 font-bold hover:underline"
                >
                  Log In
                </button>
              </p>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}
