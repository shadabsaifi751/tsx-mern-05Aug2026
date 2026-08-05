import React from 'react';
import { Loader2, Sparkles, Orbit } from 'lucide-react';

interface HyperspaceLoaderProps {
  message?: string;
}

export const HyperspaceLoader: React.FC<HyperspaceLoaderProps> = ({
  message = 'Transmitting Data Through Hyperspace HoloNet...',
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      {/* Lucide Animated Loader Center */}
      <div className="relative w-20 h-20 mb-6 flex items-center justify-center">
        <Orbit className="absolute inset-0 w-full h-full text-cyan-500/30 animate-spin" style={{ animationDuration: '6s' }} />
        <Loader2 className="w-10 h-10 text-amber-400 animate-spin" />
        <Sparkles className="absolute w-4 h-4 text-cyan-300 animate-ping" />
      </div>

      <h3
        className="text-lg font-bold font-heading text-amber-300 tracking-wide mb-2"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        ACCESSING GALACTIC ARCHIVES
      </h3>
      <p className="text-xs text-slate-400 max-w-sm leading-relaxed font-body">
        {message}
      </p>
    </div>
  );
};
