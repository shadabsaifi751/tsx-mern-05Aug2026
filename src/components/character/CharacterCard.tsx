import React, { useState } from 'react';
import { Character } from '../../types/swapi';
import { useStarWars } from '../../context/StarWarsContext';
import { getPicsumImageUrl } from '../../utils/formatters';
import { getSpeciesTheme } from '../../utils/speciesColors';
import { SpeciesBadge } from './SpeciesBadge';
import { RefreshCw, Film, Sparkles, ExternalLink, Calendar, User } from 'lucide-react';

interface CharacterCardProps {
  character: Character;
  index: number;
}

export const CharacterCard: React.FC<CharacterCardProps> = ({ character, index }) => {
  const { setSelectedCharacter, species, imageRefreshKeys, refreshImageForCharacter } = useStarWars();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isRotating, setIsRotating] = useState(false);

  // Resolve species name for styling
  let speciesName = 'Human';
  if (character.species && character.species.length > 0) {
    const match = species.find((s) => s.url === character.species[0]);
    if (match) speciesName = match.name;
  }
  const theme = getSpeciesTheme(speciesName);

  // Dynamic Picsum Image URL with local refresh state
  const refreshCount = imageRefreshKeys[character.url] || 0;
  const imageUrl = getPicsumImageUrl(character.name, character.url, refreshCount);

  const handleRefreshImage = (e: React.MouseEvent) => {
    e.stopPropagation(); // prevent opening modal
    setIsRotating(true);
    setImageLoaded(false);
    refreshImageForCharacter(character.url);
    setTimeout(() => setIsRotating(false), 600);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => setSelectedCharacter(character)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setSelectedCharacter(character);
        }
      }}
      className="character-card group relative flex flex-col rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 focus:outline-none"
      style={{
        animationDelay: `${(index % 12) * 50}ms`,
        backgroundColor: 'rgba(15, 23, 42, 0.85)',
        border: `1px solid ${theme.border}`,
        boxShadow: `0 4px 20px -2px rgba(0, 0, 0, 0.5), 0 0 15px -3px ${theme.glow}`,
      }}
    >
      {/* Top Ambient Glow Gradient */}
      <div
        className="absolute inset-x-0 top-0 h-32 opacity-20 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at top, ${theme.primary}, transparent 70%)`,
        }}
      />

      {/* Image Container with Picsum Photo & Shuffle Action */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950">
        {!imageLoaded && (
          <div className="absolute inset-0 skeleton-shimmer flex items-center justify-center">
            <User className="w-8 h-8 text-slate-600 animate-pulse" />
          </div>
        )}
        <img
          src={imageUrl}
          alt={character.name}
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          loading="lazy"
        />

        {/* Live Refresh Image Button (Picsum Inspiration requirement) */}
        <button
          onClick={handleRefreshImage}
          className="absolute top-2.5 right-2.5 p-2 rounded-xl bg-slate-950/70 hover:bg-slate-900 border border-slate-700/60 text-slate-300 hover:text-amber-300 backdrop-blur-md shadow-md transition-all duration-200 hover:scale-110 group/btn z-10"
          title="Shuffle / Refresh random Picsum photo"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isRotating ? 'animate-spin text-amber-400' : ''}`} />
        </button>

        {/* Species Badge Floating on Image */}
        <div className="absolute bottom-2.5 left-2.5 z-10">
          <SpeciesBadge speciesUrls={character.species} customName={speciesName} size="sm" />
        </div>

        {/* Hover Holographic Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
      </div>

      {/* Card Content */}
      <div className="p-4 flex flex-col flex-grow justify-between relative z-10">
        <div>
          {/* Character Name Header */}
          <div className="flex items-center justify-between gap-2 mb-2">
            <h3
              className="font-bold text-base text-slate-100 group-hover:text-amber-300 transition-colors line-clamp-1 font-heading"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {character.name}
            </h3>
            <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-amber-400 shrink-0 opacity-0 group-hover:opacity-100 transition-all duration-200 transform group-hover:translate-x-0.5" />
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-2 text-xs text-slate-400 mb-3">
            <div className="flex items-center gap-1.5 bg-slate-900/60 rounded-lg p-1.5 border border-slate-800/80">
              <Calendar className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span className="truncate">Born: <strong className="text-slate-200">{character.birth_year}</strong></span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-900/60 rounded-lg p-1.5 border border-slate-800/80">
              <Film className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span className="truncate"><strong className="text-slate-200">{character.films.length}</strong> Films</span>
            </div>
          </div>
        </div>

        {/* Card Footer Call to Action */}
        <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400">
          <span className="flex items-center gap-1 group-hover:text-amber-300/80 transition-colors">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>View Holocron Dossier</span>
          </span>
          <span className="text-[10px] text-slate-500 uppercase font-medium">
            {character.gender}
          </span>
        </div>
      </div>
    </div>
  );
};
