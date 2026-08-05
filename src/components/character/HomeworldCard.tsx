import React, { useEffect, useState } from 'react';
import { Planet } from '../../types/swapi';
import { swapiService } from '../../services/swapiService';
import { formatPopulation } from '../../utils/formatters';
import { Globe2, Mountain, CloudSun, Users, Loader2, Gauge } from 'lucide-react';

interface HomeworldCardProps {
  homeworldUrl: string;
}

export const HomeworldCard: React.FC<HomeworldCardProps> = ({ homeworldUrl }) => {
  const [planet, setPlanet] = useState<Planet | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const fetchPlanet = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await swapiService.getPlanetByUrl(homeworldUrl);
        if (isMounted) {
          setPlanet(data);
        }
      } catch (err: any) {
        if (isMounted) {
          setError('Failed to fetch homeworld telemetry.');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    if (homeworldUrl) {
      fetchPlanet();
    }

    return () => {
      isMounted = false;
    };
  }, [homeworldUrl]);

  if (loading) {
    return (
      <div className="rounded-xl bg-slate-950/60 border border-slate-800/80 p-4 flex items-center justify-center gap-2 text-xs text-cyan-400">
        <Loader2 className="w-4 h-4 animate-spin" />
        <span>Scanning Planetary Sensor Arrays...</span>
      </div>
    );
  }

  if (error || !planet) {
    return (
      <div className="rounded-xl bg-slate-950/60 border border-slate-800/80 p-3 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <Globe2 className="w-4 h-4 text-slate-500" />
          <span>Homeworld Data: Unknown or Unmapped Sector</span>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-slate-950/80 border border-cyan-500/30 p-4 shadow-lg shadow-cyan-500/5 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute -right-8 -bottom-8 w-28 h-28 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

      {/* Planet Header */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Globe2 className="w-4 h-4" />
          </div>
          <div>
            <h4
              className="text-sm font-bold font-heading text-cyan-300"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {planet.name}
            </h4>
            <p className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">
              Homeworld Telemetry
            </p>
          </div>
        </div>

        <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-medium flex items-center gap-1">
          <Gauge className="w-3 h-3" />
          <span>Gravity: {planet.gravity}</span>
        </span>
      </div>

      {/* Required Telemetry: Terrain, Climate, Amount of Residents */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        {/* Terrain */}
        <div className="flex items-start gap-2 bg-slate-900/90 rounded-lg p-2.5 border border-slate-800">
          <Mountain className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div className="min-w-0">
            <p className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">Terrain</p>
            <p className="font-semibold text-slate-200 capitalize truncate" title={planet.terrain}>
              {planet.terrain}
            </p>
          </div>
        </div>

        {/* Climate */}
        <div className="flex items-start gap-2 bg-slate-900/90 rounded-lg p-2.5 border border-slate-800">
          <CloudSun className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
          <div className="min-w-0">
            <p className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">Climate</p>
            <p className="font-semibold text-slate-200 capitalize truncate" title={planet.climate}>
              {planet.climate}
            </p>
          </div>
        </div>

        {/* Residents Amount */}
        <div className="flex items-start gap-2 bg-slate-900/90 rounded-lg p-2.5 border border-slate-800">
          <Users className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <div className="min-w-0">
            <p className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">Residents</p>
            <p className="font-semibold text-slate-200 truncate" title={formatPopulation(planet.population)}>
              {formatPopulation(planet.population)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
