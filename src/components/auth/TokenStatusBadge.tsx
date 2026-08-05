import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { ShieldCheck, LogOut, RefreshCw, Key, Code2 } from 'lucide-react';
import { decodeJWT } from '../../utils/jwt';

export const TokenStatusBadge: React.FC = () => {
  const {
    user,
    tokens,
    isAuthenticated,
    secondsRemaining,
    isRefreshing,
    manualRefreshToken,
    logout,
    setIsAuthModalOpen,
  } = useAuth();

  const [showTokenDetails, setShowTokenDetails] = useState(false);
  const [imageError, setImageError] = useState(false);

  if (!isAuthenticated || !user || !tokens) {
    return (
      <button
        onClick={() => setIsAuthModalOpen(true)}
        className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs font-semibold text-amber-300 bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 transition-all duration-200 shadow-sm cursor-pointer whitespace-nowrap"
        title="Sign in with demo credentials to test JWT Auth"
      >
        <Key className="w-3.5 h-3.5" />
        <span className="hidden xs:inline">JWT Login</span>
        <span className="xs:hidden">Login</span>
      </button>
    );
  }

  const decodedPayload = decodeJWT(tokens.accessToken);

  return (
    <div className="relative">
      <div className="flex items-center gap-1.5 sm:gap-2 bg-slate-900/90 border border-slate-800 rounded-xl p-1 sm:p-1.5 pr-2 sm:pr-2.5 shadow-lg backdrop-blur-md">
        {/* User Avatar with Lucide fallback & Role Indicator */}
        <div className="relative flex items-center shrink-0">
          {!imageError && user.avatar ? (
            <img
              src={user.avatar}
              alt={user.name}
              onError={() => setImageError(true)}
              className="w-6 h-6 sm:w-7 sm:h-7 rounded-full object-cover border border-amber-400/50"
            />
          ) : (
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gradient-to-tr from-amber-500 to-cyan-500 flex items-center justify-center text-slate-950 font-bold text-[10px] border border-amber-400/50">
              {user.name ? user.name.charAt(0) : 'U'}
            </div>
          )}
          <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-emerald-500 ring-2 ring-slate-950" />
        </div>

        {/* User Details */}
        <div className="flex flex-col text-left min-w-0">
          <div className="flex items-center gap-1 sm:gap-1.5">
            <span className="text-[11px] sm:text-xs font-semibold text-slate-200 truncate max-w-[70px] xs:max-w-[100px] sm:max-w-none">
              {user.name}
            </span>
            <span className="hidden sm:inline-block text-[9px] sm:text-[10px] px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-medium whitespace-nowrap">
              {user.role}
            </span>
          </div>

          {/* Token Expiry & Silent Refresh Indicator */}
          <div className="flex items-center gap-1 text-[9px] sm:text-[10px] text-slate-400 whitespace-nowrap">
            <ShieldCheck className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-400 shrink-0" />
            <span className="hidden xs:inline">TTL:</span>
            <span className={`font-bold ${secondsRemaining <= 15 ? 'text-amber-400 animate-pulse' : 'text-emerald-400'}`}>
              {secondsRemaining}s
            </span>
            {isRefreshing && (
              <span className="hidden sm:flex items-center gap-0.5 text-cyan-400 text-[9px] animate-pulse">
                <RefreshCw className="w-2.5 h-2.5 animate-spin" />
                Renewing...
              </span>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-0.5 sm:gap-1 ml-0.5 sm:ml-1 border-l border-slate-800 pl-1 sm:pl-1.5 shrink-0">
          <button
            onClick={() => manualRefreshToken()}
            disabled={isRefreshing}
            className="p-1 text-slate-400 hover:text-cyan-400 hover:bg-slate-800 rounded transition-colors cursor-pointer"
            title="Manually trigger silent refresh now"
            aria-label="Refresh token"
          >
            <RefreshCw className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${isRefreshing ? 'animate-spin text-cyan-400' : ''}`} />
          </button>

          <button
            onClick={() => setShowTokenDetails(!showTokenDetails)}
            className="p-1 text-slate-400 hover:text-amber-400 hover:bg-slate-800 rounded transition-colors cursor-pointer"
            title="Inspect Decoded JWT Claims"
            aria-label="View JWT claims"
          >
            <Code2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </button>

          <button
            onClick={logout}
            className="p-1 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded transition-colors cursor-pointer"
            title="Logout"
            aria-label="Logout"
          >
            <LogOut className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </button>
        </div>
      </div>

      {/* Floating JWT Claims Drawer / Popover */}
      {showTokenDetails && (
        <div className="absolute right-0 top-full mt-2 w-72 sm:w-80 max-w-[calc(100vw-1.5rem)] bg-slate-900/95 border border-slate-700/80 rounded-xl p-3 shadow-2xl backdrop-blur-xl z-50 text-left animate-modal-pop">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
              <Key className="w-3.5 h-3.5 text-amber-400" />
              <span>Decoded JWT Payload</span>
            </div>
            <button
              onClick={() => setShowTokenDetails(false)}
              className="text-slate-400 hover:text-slate-200 text-xs cursor-pointer p-1"
              aria-label="Close JWT payload"
            >
              ✕
            </button>
          </div>

          <div className="space-y-2 text-xs">
            <div className="p-2 rounded bg-slate-950 text-[11px] text-cyan-300 overflow-x-auto border border-slate-800 max-h-48 overflow-y-auto">
              <pre>{JSON.stringify(decodedPayload, null, 2)}</pre>
            </div>
            <div className="text-[11px] text-slate-400 leading-relaxed">
              <p>
                <strong className="text-slate-300">Silent Refresh:</strong> When token reaches &le; 10s TTL, an automatic background renew occurs without page interruption.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
