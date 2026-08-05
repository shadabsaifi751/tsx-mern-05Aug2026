import React from 'react';
import { useStarWars } from '../../context/StarWarsContext';
import { AlertOctagon, RefreshCw, Radio, Terminal } from 'lucide-react';

interface ErrorStateProps {
  message?: string;
  onRetry: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ message, onRetry }) => {
  const { simulateOffline, toggleSimulateOffline } = useStarWars();

  return (
    <div className="w-full max-w-xl mx-auto my-12 p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-rose-500/40 shadow-2xl shadow-rose-500/10 backdrop-blur-xl text-center">
      {/* Flashing Alert Beacon */}
      <div className="relative w-16 h-16 mx-auto mb-5 flex items-center justify-center">
        <div className="absolute inset-0 rounded-2xl bg-rose-500/20 animate-ping" />
        <div className="relative w-14 h-14 rounded-2xl bg-rose-500/15 border border-rose-500/40 flex items-center justify-center text-rose-400">
          <AlertOctagon className="w-7 h-7" />
        </div>
      </div>

      {/* Error Titles */}
      <h3 className="text-xl sm:text-2xl font-bold font-heading text-rose-300 tracking-wide mb-2">
        TRANSMISSION DISRUPTED
      </h3>

      <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-left my-4 text-xs text-rose-300/90 flex items-start gap-2">
        <Terminal className="w-4 h-4 shrink-0 text-rose-400 mt-0.5" />
        <p className="break-all leading-relaxed">
          {message || '503: Unable to connect to SWAPI server endpoint.'}
        </p>
      </div>

      <p className="text-xs text-slate-400 mb-6 leading-relaxed">
        The Galactic Archive relay encountered an unrecoverable signal loss. Verify your network or re-attempt the sub-space link.
      </p>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          onClick={onRetry}
          className="w-full sm:w-auto px-6 py-3 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold font-heading transition-all duration-200 shadow-lg shadow-rose-500/25 flex items-center justify-center gap-2 cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Re-establish HoloNet Uplink</span>
        </button>

        {simulateOffline && (
          <button
            onClick={toggleSimulateOffline}
            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors border border-slate-700 cursor-pointer flex items-center justify-center gap-1.5"
          >
            <Radio className="w-3.5 h-3.5 text-emerald-400" />
            <span>Turn Off Simulated Offline</span>
          </button>
        )}
      </div>
    </div>
  );
};
