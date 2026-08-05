import React, { useEffect } from 'react';
import { useStarWars } from '../../context/StarWarsContext';
import {
  formatHeightInMeters,
  formatMassInKg,
  formatDateAdded,
  getPicsumImageUrl,
} from '../../utils/formatters';
import { getSpeciesTheme } from '../../utils/speciesColors';
import { SpeciesBadge } from './SpeciesBadge';
import { HomeworldCard } from './HomeworldCard';
import {
  X,
  Ruler,
  Scale,
  Calendar,
  Clock,
  Film,
  Globe2,
  Palette,
  Eye,
  Rocket,
  ShieldCheck,
} from 'lucide-react';

export const CharacterModal: React.FC = () => {
  const { selectedCharacter, setSelectedCharacter, species, films, imageRefreshKeys } = useStarWars();

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCharacter(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setSelectedCharacter]);

  if (!selectedCharacter) return null;

  // Resolve species name for theme
  let speciesName = 'Human';
  if (selectedCharacter.species && selectedCharacter.species.length > 0) {
    const match = species.find((s) => s.url === selectedCharacter.species[0]);
    if (match) speciesName = match.name;
  }
  const theme = getSpeciesTheme(speciesName);

  const refreshCount = imageRefreshKeys[selectedCharacter.url] || 0;
  const imageUrl = getPicsumImageUrl(selectedCharacter.name, selectedCharacter.url, refreshCount);

  // Resolve film titles
  const characterFilms = films.filter((f) => selectedCharacter.films.includes(f.url));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-character-name"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-lg overflow-y-auto"
      onClick={() => setSelectedCharacter(null)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-pop relative w-full max-w-2xl bg-slate-900/95 border rounded-2xl shadow-2xl overflow-hidden my-auto font-sans"
        style={{
          fontFamily: "'Inter', sans-serif",
          borderColor: theme.border,
          boxShadow: `0 20px 50px -10px rgba(0, 0, 0, 0.8), 0 0 30px ${theme.glow}`,
        }}
      >
        {/* Hologram top scanner bar */}
        <div
          className="h-1.5 w-full bg-gradient-to-r"
          style={{
            background: `linear-gradient(90deg, transparent, ${theme.primary}, transparent)`,
          }}
        />

        {/* Modal Close Button (Lucide X) */}
        <button
          onClick={() => setSelectedCharacter(null)}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 rounded-full transition-colors z-20 cursor-pointer"
          title="Close dossier (Esc)"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header Banner */}
        <div className="relative p-4 sm:p-6 pb-3 sm:pb-4 flex flex-row items-center gap-3 sm:gap-5 border-b border-slate-800/80 bg-gradient-to-b from-slate-950/70 to-transparent pr-12">
          {/* Avatar Image */}
          <div
            className="relative w-16 h-16 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 shrink-0 shadow-lg"
            style={{ borderColor: theme.border }}
          >
            <img
              src={imageUrl}
              alt={selectedCharacter.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
          </div>

          {/* Title & Species */}
          <div className="flex-grow min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <SpeciesBadge speciesUrls={selectedCharacter.species} customName={speciesName} size="sm" />
              <span className="text-[10px] sm:text-[11px] text-slate-400 uppercase tracking-wider font-medium">
                ID: {selectedCharacter.url.replace(/\D/g, '') || '01'}
              </span>
            </div>

            {/* Modal Header Name - Space Grotesk */}
            <h2
              id="modal-character-name"
              className="text-xl sm:text-2xl md:text-3xl font-bold font-heading text-slate-100 tracking-wide truncate"
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                textShadow: `0 0 15px ${theme.glow}`,
              }}
            >
              {selectedCharacter.name}
            </h2>

            <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5 flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="capitalize">{selectedCharacter.gender}</span> •{' '}
              <span>Skin: {selectedCharacter.skin_color}</span> •{' '}
              <span>Eyes: {selectedCharacter.eye_color}</span>
            </p>
          </div>
        </div>

        {/* Modal Body Content */}
        <div className="p-4 sm:p-6 space-y-4 sm:space-y-5 max-h-[calc(85vh-160px)] overflow-y-auto">
          {/* Core Telemetry Grid: Height (m), Mass (kg), Birth Year, Date Added (dd-MM-yyyy) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
            {/* Height in meters (Lucide Ruler) */}
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3 flex flex-col justify-between">
              <div className="flex items-center justify-between text-slate-400 mb-1">
                <span className="text-[10px] uppercase tracking-wider font-medium">Height</span>
                <Ruler className="w-3.5 h-3.5 text-amber-400" />
              </div>
              <p
                className="text-base font-bold font-heading text-slate-100"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                data-testid="character-height"
              >
                {formatHeightInMeters(selectedCharacter.height)}
              </p>
              <span className="text-[9px] text-slate-500 mt-0.5">Displayed in meters</span>
            </div>

            {/* Mass in kg (Lucide Scale) */}
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3 flex flex-col justify-between">
              <div className="flex items-center justify-between text-slate-400 mb-1">
                <span className="text-[10px] uppercase tracking-wider font-medium">Mass</span>
                <Scale className="w-3.5 h-3.5 text-cyan-400" />
              </div>
              <p
                className="text-base font-bold font-heading text-slate-100"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                data-testid="character-mass"
              >
                {formatMassInKg(selectedCharacter.mass)}
              </p>
              <span className="text-[9px] text-slate-500 mt-0.5">Standard kg metric</span>
            </div>

            {/* Birth Year (Lucide Calendar) */}
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3 flex flex-col justify-between">
              <div className="flex items-center justify-between text-slate-400 mb-1">
                <span className="text-[10px] uppercase tracking-wider font-medium">Birth Year</span>
                <Calendar className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <p
                className="text-base font-bold font-heading text-slate-100"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                data-testid="character-birth-year"
              >
                {selectedCharacter.birth_year}
              </p>
              <span className="text-[9px] text-slate-500 mt-0.5">Galactic Standard</span>
            </div>

            {/* Date Added in dd-MM-yyyy format (Lucide Clock) */}
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3 flex flex-col justify-between">
              <div className="flex items-center justify-between text-slate-400 mb-1">
                <span className="text-[10px] uppercase tracking-wider font-medium">Date Added</span>
                <Clock className="w-3.5 h-3.5 text-purple-400" />
              </div>
              <p
                className="text-base font-bold font-heading text-slate-100"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                data-testid="character-date-added"
              >
                {formatDateAdded(selectedCharacter.created)}
              </p>
              <span className="text-[9px] text-slate-500 mt-0.5">dd-MM-yyyy format</span>
            </div>
          </div>

          {/* Homeworld Section (Lucide Globe2) */}
          <div>
            <h4
              className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5 font-heading"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              <Globe2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>Origin & Planetary Ecology</span>
            </h4>
            <HomeworldCard homeworldUrl={selectedCharacter.homeworld} />
          </div>

          {/* Film Appearances (Lucide Film) */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4
                className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 font-heading"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                <Film className="w-3.5 h-3.5 text-amber-400" />
                <span>Film Records ({selectedCharacter.films.length} Appearances)</span>
              </h4>
            </div>

            <div className="flex flex-wrap gap-2">
              {characterFilms.length > 0 ? (
                characterFilms.map((film) => (
                  <div
                    key={film.url}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950/80 border border-slate-800 text-xs text-slate-200"
                  >
                    <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-medium">
                      EP {film.episode_id}
                    </span>
                    <span className="font-medium">{film.title}</span>
                    <span className="text-[10px] text-slate-500">
                      ({film.release_date ? film.release_date.split('-')[0] : ''})
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-xs text-slate-400 italic">
                  Appears in {selectedCharacter.films.length} Star Wars saga films.
                </div>
              )}
            </div>
          </div>

          {/* Extra Attributes Details with Lucide Icons (Palette, Eye, Rocket) */}
          <div className="p-3.5 rounded-xl bg-slate-950/50 border border-slate-800/80 text-xs text-slate-400 grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="flex items-start gap-2">
              <Palette className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-medium">Hair Color</span>
                <span className="text-slate-200 font-medium capitalize">{selectedCharacter.hair_color}</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Eye className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-medium">Eye Color</span>
                <span className="text-slate-200 font-medium capitalize">{selectedCharacter.eye_color}</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Rocket className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <span className="text-slate-500 block text-[10px] uppercase font-medium">Starships Piloted</span>
                <span className="text-slate-200 font-medium">{selectedCharacter.starships.length} craft</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer with Lucide ShieldCheck */}
        <div className="p-4 px-6 border-t border-slate-800/80 bg-slate-950/60 flex items-center justify-between">
          <span className="text-[11px] text-slate-500 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
            <span>HoloNet Security Clearance: Level 4</span>
          </span>
          <button
            onClick={() => setSelectedCharacter(null)}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
          >
            Dismiss Dossier
          </button>
        </div>
      </div>
    </div>
  );
};
