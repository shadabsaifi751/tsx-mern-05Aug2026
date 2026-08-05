import React from 'react';
import { useStarWars } from '../../context/StarWarsContext';
import { TokenStatusBadge } from '../auth/TokenStatusBadge';
import { Radio, WifiOff, Database } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { characters, simulateOffline, toggleSimulateOffline, loading } = useStarWars();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <h1 className="text-sm sm:text-base md:text-lg font-bold font-heading tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-100 whitespace-nowrap">
                GALACTIC ARCHIVES
              </h1>
              <span className="hidden sm:inline-block text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/20">
                SWAPI 2.0
              </span>
            </div>
            <p className="hidden md:block text-[11px] text-slate-400 tracking-wide truncate">
              Official Star Wars Imperial & Rebellion Personnel Registry
            </p>
          </div>
        </div>

        {/* Right Section Actions */}
        <div className="flex items-center gap-2.5 sm:gap-4">
          {/* Total Records Counter */}
          <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300">
            <Database className="w-3.5 h-3.5 text-cyan-400" />
            <span>Archive:</span>
            <span className="font-bold text-amber-300">
              {loading ? 'Scanning...' : `${characters.length} Beings`}
            </span>
          </div>

          {/* Simulate Network Error / Offline Toggle Button */}
          <button
            onClick={toggleSimulateOffline}
            className={`hidden md:flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 border cursor-pointer ${simulateOffline
              ? 'bg-rose-500/20 text-rose-300 border-rose-500/50 shadow-lg shadow-rose-500/20 animate-pulse'
              : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700'
              }`}
            title="Toggle simulated 503 HoloNet server down error state"
          >
            {simulateOffline ? (
              <>
                <WifiOff className="w-3.5 h-3.5 text-rose-400" />
                <span className="hidden sm:inline">Offline Mode (Simulated)</span>
                <span className="sm:hidden">Offline</span>
              </>
            ) : (
              <>
                <Radio className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden sm:inline">HoloNet Online</span>
                <span className="sm:hidden">Online</span>
              </>
            )}
          </button>

          {/* JWT Auth Status Badge */}
          <TokenStatusBadge />
        </div>
      </div>
    </header>
  );
};
