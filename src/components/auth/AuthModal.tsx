import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Shield, Key, Lock, User, AlertCircle, X, Sparkles } from 'lucide-react';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, setIsAuthModalOpen, login, isLoading, error } = useAuth();
  const [username, setUsername] = useState('luke.skywalker');
  const [password, setPassword] = useState('force123');
  const [localError, setLocalError] = useState<string | null>(null);

  if (!isAuthModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    try {
      await login(username, password);
    } catch (err: any) {
      setLocalError(err.message || 'Authentication failed');
    }
  };

  const handleSelectDemoUser = (userKey: string, pass: string) => {
    setUsername(userKey);
    setPassword(pass);
    setLocalError(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-md bg-slate-900/95 border border-amber-500/30 rounded-2xl p-6 shadow-2xl text-slate-100 animate-modal-pop">
        {/* Close Button */}
        <button
          onClick={() => setIsAuthModalOpen(false)}
          className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-colors"
          title="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Key className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold font-heading text-amber-300">Galactic Access Gate</h3>
            <p className="text-xs text-slate-400">Mock JWT Authentication with Silent Refresh</p>
          </div>
        </div>

        {/* Preset Quick Logins */}
        <div className="mb-5">
          <label className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
            Quick Demo Presets:
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleSelectDemoUser('luke.skywalker', 'force123')}
              className={`flex items-center gap-2 p-2 rounded-xl border text-xs text-left transition-all ${
                username === 'luke.skywalker'
                  ? 'border-amber-400 bg-amber-500/15 text-amber-300'
                  : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700'
              }`}
            >
              <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center text-[10px] font-bold text-amber-400">
                LS
              </div>
              <div className="truncate">
                <p className="font-semibold truncate">Luke Skywalker</p>
                <p className="text-[10px] text-slate-500">Jedi Master</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleSelectDemoUser('darth.vader', 'darkside123')}
              className={`flex items-center gap-2 p-2 rounded-xl border text-xs text-left transition-all ${
                username === 'darth.vader'
                  ? 'border-red-500 bg-red-500/15 text-red-300'
                  : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700'
              }`}
            >
              <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center text-[10px] font-bold text-red-400">
                DV
              </div>
              <div className="truncate">
                <p className="font-semibold truncate">Darth Vader</p>
                <p className="text-[10px] text-slate-500">Sith Lord</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleSelectDemoUser('leia.organa', 'rebel123')}
              className={`flex items-center gap-2 p-2 rounded-xl border text-xs text-left transition-all ${
                username === 'leia.organa'
                  ? 'border-purple-400 bg-purple-500/15 text-purple-300'
                  : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700'
              }`}
            >
              <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center text-[10px] font-bold text-purple-400">
                LO
              </div>
              <div className="truncate">
                <p className="font-semibold truncate">Princess Leia</p>
                <p className="text-[10px] text-slate-500">Galactic Explorer</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleSelectDemoUser('admin', 'admin123')}
              className={`flex items-center gap-2 p-2 rounded-xl border text-xs text-left transition-all ${
                username === 'admin'
                  ? 'border-cyan-400 bg-cyan-500/15 text-cyan-300'
                  : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700'
              }`}
            >
              <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center text-[10px] font-bold text-cyan-400">
                AD
              </div>
              <div className="truncate">
                <p className="font-semibold truncate">Admin Council</p>
                <p className="text-[10px] text-slate-500">Full Access</p>
              </div>
            </button>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Username</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-colors"
                placeholder="Enter username"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition-colors"
                placeholder="Enter password"
                required
              />
            </div>
          </div>

          {(localError || error) && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{localError || error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold font-heading text-sm transition-all duration-200 shadow-lg shadow-amber-500/20 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            {isLoading ? 'Authorizing Transmission...' : 'Sign In With Holocron Key'}
          </button>
        </form>

        {/* Feature info */}
        <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400 flex items-start gap-2">
          <Shield className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
          <p>
            Uses client-side simulated JWT headers and signature verification with continuous background refresh (60s short TTL).
          </p>
        </div>
      </div>
    </div>
  );
};
