import React, { useRef, useEffect } from 'react';
import { useStarWars } from '../../context/StarWarsContext';
import {
  Search,
  Globe2,
  Film as FilmIcon,
  Sparkles,
  X,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';

export const SearchAndFilter: React.FC = () => {
  const {
    filters,
    setSearchQuery,
    setHomeworldFilter,
    setFilmFilter,
    setSpeciesFilter,
    setGenderFilter,
    resetFilters,
    hasActiveFilters,
    planets,
    films,
    species,
    totalItems,
    characters,
  } = useStarWars();

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  // Global keyboard shortcut '/' to focus search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Helper to find filter labels for active pills
  const selectedPlanet = planets.find((p) => p.url === filters.homeworldUrl);
  const selectedFilm = films.find((f) => f.url === filters.filmUrl);
  const selectedSpecies = species.find((s) => s.url === filters.speciesUrl);

  return (
    <div className="w-full bg-slate-900/80 border border-slate-800/90 rounded-2xl p-4 sm:p-5 shadow-xl backdrop-blur-xl mb-8 space-y-4">
      {/* Top Search Bar Row */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
        {/* Search Input */}
        <div className="relative flex-grow">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            ref={searchInputRef}
            type="text"
            value={filters.searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search characters by name (e.g. Skywalker, Vader, Yoda)..."
            aria-label="Search character by name"
            className="w-full bg-slate-950/80 border border-slate-800 rounded-xl pl-10 pr-10 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-400/80 focus:ring-1 focus:ring-amber-400/80 transition-all font-sans"
          />
          {filters.searchQuery ? (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-200"
              title="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <span className="hidden sm:inline-block absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-slate-500 border border-slate-800 bg-slate-900 px-1.5 py-0.5 rounded font-medium">
              /
            </span>
          )}
        </div>

        {/* Quick Results Badge */}
        <div className="flex items-center justify-between md:justify-end gap-2 text-xs text-slate-400 shrink-0">
          <span>Found:</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-amber-300 font-bold">
            {totalItems} of {characters.length}
          </span>
        </div>
      </div>

      {/* Filter Dropdowns Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
        {/* Homeworld Filter */}
        <div className="relative">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
            <Globe2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>Homeworld</span>
          </div>
          <select
            value={filters.homeworldUrl}
            onChange={(e) => setHomeworldFilter(e.target.value)}
            aria-label="Filter by Homeworld"
            className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-400 transition-colors cursor-pointer"
          >
            <option value="">All Worlds & Systems</option>
            {planets.map((planet) => (
              <option key={planet.url} value={planet.url}>
                {planet.name}
              </option>
            ))}
          </select>
        </div>

        {/* Film Filter */}
        <div className="relative">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
            <FilmIcon className="w-3.5 h-3.5 text-amber-400" />
            <span>Film / Episode</span>
          </div>
          <select
            value={filters.filmUrl}
            onChange={(e) => setFilmFilter(e.target.value)}
            aria-label="Filter by Film"
            className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-400 transition-colors cursor-pointer"
          >
            <option value="">All Saga Films</option>
            {films.map((film) => (
              <option key={film.url} value={film.url}>
                EP {film.episode_id}: {film.title}
              </option>
            ))}
          </select>
        </div>

        {/* Species Filter */}
        <div className="relative">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Species Classification</span>
          </div>
          <select
            value={filters.speciesUrl}
            onChange={(e) => setSpeciesFilter(e.target.value)}
            aria-label="Filter by Species"
            className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-400 transition-colors cursor-pointer"
          >
            <option value="">All Biological Classifications</option>
            {species.map((s) => (
              <option key={s.url} value={s.url}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        {/* Gender Filter */}
        <div className="relative">
          <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
            <SlidersHorizontal className="w-3.5 h-3.5 text-purple-400" />
            <span>Gender Identity</span>
          </div>
          <select
            value={filters.gender}
            onChange={(e) => setGenderFilter(e.target.value)}
            aria-label="Filter by Gender"
            className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-400 transition-colors cursor-pointer"
          >
            <option value="">All Genders</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="hermaphrodite">Hermaphrodite</option>
            <option value="n/a">N/A (Droids / Synthetics)</option>
          </select>
        </div>
      </div>

      {/* Active Filter Badges & Reset Bar */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80">
          <span className="text-[11px] text-slate-400">Active Filters:</span>

          {filters.searchQuery && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs bg-amber-500/10 border border-amber-500/30 text-amber-300">
              Name: &ldquo;{filters.searchQuery}&rdquo;
              <button onClick={() => setSearchQuery('')} className="hover:text-white">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {selectedPlanet && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
              World: {selectedPlanet.name}
              <button onClick={() => setHomeworldFilter('')} className="hover:text-white">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {selectedFilm && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs bg-amber-500/10 border border-amber-500/30 text-amber-300">
              Film: {selectedFilm.title}
              <button onClick={() => setFilmFilter('')} className="hover:text-white">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {selectedSpecies && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
              Species: {selectedSpecies.name}
              <button onClick={() => setSpeciesFilter('')} className="hover:text-white">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          {filters.gender && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs bg-purple-500/10 border border-purple-500/30 text-purple-300">
              Gender: {filters.gender}
              <button onClick={() => setGenderFilter('')} className="hover:text-white">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}

          <button
            onClick={resetFilters}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs text-rose-300 hover:bg-rose-500/20 border border-rose-500/30 transition-colors ml-auto cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset All Filters</span>
          </button>
        </div>
      )}
    </div>
  );
};
