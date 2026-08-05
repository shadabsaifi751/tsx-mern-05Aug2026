import React from 'react';
import { useStarWars } from '../../context/StarWarsContext';
import { CharacterCard } from './CharacterCard';
import { SkeletonCard } from '../common/SkeletonCard';
import { ErrorState } from '../common/ErrorState';
import { Pagination } from '../common/Pagination';
import { SearchX, RotateCcw } from 'lucide-react';

export const CharacterGrid: React.FC = () => {
  const {
    paginatedCharacters,
    loading,
    error,
    refetchData,
    totalItems,
    resetFilters,
    pageSize,
  } = useStarWars();

  if (error) {
    return <ErrorState message={error} onRetry={refetchData} />;
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {Array.from({ length: pageSize }).map((_, i) => (
            <SkeletonCard key={`skel-${i}`} />
          ))}
        </div>
      </div>
    );
  }

  if (totalItems === 0) {
    return (
      <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-12 text-center my-10 backdrop-blur-md max-w-lg mx-auto">
        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto mb-4">
          <SearchX className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold font-heading text-slate-100 mb-2">
          No Beings Match Your Query
        </h3>
        <p className="text-xs text-slate-400 mb-6 leading-relaxed">
          No personnel in the Imperial or Rebellion registry matched your combined search query and filters.
        </p>
        <button
          onClick={resetFilters}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs font-heading transition-all shadow-lg shadow-amber-500/20 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Clear All Search & Filters</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {paginatedCharacters.map((character, index) => (
          <CharacterCard
            key={character.url || character.name}
            character={character}
            index={index}
          />
        ))}
      </div>

      {/* Bottom Pagination */}
      <Pagination />
    </div>
  );
};
