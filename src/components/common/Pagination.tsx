import React from 'react';
import { useStarWars } from '../../context/StarWarsContext';
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react';

export const Pagination: React.FC = () => {
  const {
    currentPage,
    totalPages,
    totalItems,
    pageSize,
    setPage,
    setPageSize,
  } = useStarWars();

  if (totalPages <= 1 && totalItems <= 12) {
    return null;
  }

  const startIndex = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endIndex = Math.min(currentPage * pageSize, totalItems);

  // Generate page numbers with smart ellipsis
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const delta = 1; // Number of adjacent pages around current

    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        (i >= currentPage - delta && i <= currentPage + delta)
      ) {
        pages.push(i);
      } else if (pages[pages.length - 1] !== '...') {
        pages.push('...');
      }
    }
    return pages;
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 border-t border-slate-800/80 mt-6">
      {/* Range Status Info */}
      <div className="text-xs text-slate-400">
        Showing <span className="text-amber-300 font-bold">{startIndex}</span>–
        <span className="text-amber-300 font-bold">{endIndex}</span> of{' '}
        <span className="text-slate-200 font-bold">{totalItems}</span> beings
      </div>

      {/* Page Buttons Row */}
      <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5">
        {/* Jump First */}
        <button
          onClick={() => setPage(1)}
          disabled={currentPage === 1}
          className="hidden xs:flex p-1.5 sm:p-2 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-amber-300 hover:border-slate-700 disabled:opacity-40 disabled:hover:text-slate-300 transition-all cursor-pointer"
          title="First page"
          aria-label="First page"
        >
          <ChevronsLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>

        {/* Previous */}
        <button
          onClick={() => setPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="p-1.5 sm:p-2 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-amber-300 hover:border-slate-700 disabled:opacity-40 disabled:hover:text-slate-300 transition-all cursor-pointer"
          title="Previous page"
          aria-label="Previous page"
        >
          <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>

        {/* Numbers */}
        <div className="flex items-center gap-1">
          {getPageNumbers().map((p, idx) => {
            if (p === '...') {
              return (
                <span key={`dots-${idx}`} className="px-1 sm:px-2 text-slate-500 text-xs">
                  …
                </span>
              );
            }
            const isCurrent = p === currentPage;
            return (
              <button
                key={`page-${p}`}
                onClick={() => setPage(Number(p))}
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isCurrent
                    ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/25 border border-amber-400'
                    : 'bg-slate-900/80 border border-slate-800 text-slate-300 hover:border-slate-700 hover:text-amber-300'
                }`}
                aria-current={isCurrent ? 'page' : undefined}
              >
                {p}
              </button>
            );
          })}
        </div>

        {/* Next */}
        <button
          onClick={() => setPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="p-1.5 sm:p-2 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-amber-300 hover:border-slate-700 disabled:opacity-40 disabled:hover:text-slate-300 transition-all cursor-pointer"
          title="Next page"
          aria-label="Next page"
        >
          <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>

        {/* Jump Last */}
        <button
          onClick={() => setPage(totalPages)}
          disabled={currentPage === totalPages}
          className="hidden xs:flex p-1.5 sm:p-2 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-amber-300 hover:border-slate-700 disabled:opacity-40 disabled:hover:text-slate-300 transition-all cursor-pointer"
          title="Last page"
          aria-label="Last page"
        >
          <ChevronsRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
      </div>

      {/* Page Size Selector */}
      <div className="flex items-center gap-2 text-xs text-slate-400">
        <span>Per page:</span>
        <select
          value={pageSize}
          onChange={(e) => setPageSize(Number(e.target.value))}
          className="bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-slate-200 focus:outline-none focus:border-amber-400 cursor-pointer"
        >
          <option value={12}>12 beings</option>
          <option value={24}>24 beings</option>
          <option value={48}>48 beings</option>
        </select>
      </div>
    </div>
  );
};
