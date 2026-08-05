import React from 'react';
import { StarWarsProvider } from './context/StarWarsContext';
import { AuthProvider } from './context/AuthContext';
import { StarfieldBackground } from './components/common/StarfieldBackground';
import { Navbar } from './components/common/Navbar';
import { SearchAndFilter } from './components/common/SearchAndFilter';
import { CharacterGrid } from './components/character/CharacterGrid';
import { CharacterModal } from './components/character/CharacterModal';
import { AuthModal } from './components/auth/AuthModal';
import { Sparkles } from 'lucide-react';

const AppContent: React.FC = () => {
  return (
    <div className="relative min-h-screen flex flex-col text-slate-100 selection:bg-amber-400 selection:text-slate-950">
      {/* 3D Starfield Animated Canvas */}
      <StarfieldBackground />

      {/* Futuristic Navbar */}
      <Navbar />

      {/* Main Container */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <section className="text-center my-6 sm:my-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-medium shadow-sm animate-pulse">
            <Sparkles className="w-3.5 h-3.5" />
            <span>HoloNet Transmission Active • SWAPI v2 Dataset</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-amber-200/90 leading-tight">
            DISCOVER THE GALAXY
          </h1>

          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Explore comprehensive dossiers on legendary Jedi, Sith lords, galactic smugglers, and droids. Species-coded holograms, planetary telemetry, and dynamic multi-filters.
          </p>
        </section>

        {/* Combined Search & Filter Bar */}
        <SearchAndFilter />

        {/* Characters Grid with Pagination & Loading */}
        <CharacterGrid />
      </main>

      {/* Holographic Modals */}
      <CharacterModal />
      <AuthModal />

      {/* Footer */}
      <footer className="w-full border-t border-slate-800/80 bg-slate-950/90 py-8 px-4 text-center text-xs text-slate-500 mt-16">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap justify-center md:justify-start items-center gap-2 text-slate-400">
            <span className="font-heading font-bold text-slate-300">Galactic Archives</span>
            <span>• Developed for MERN + TypeScript Evaluation</span>
          </div>
          <div>
            Powered by <a href="https://swapi.info" target="_blank" rel="noreferrer" className="text-amber-400 hover:underline">SWAPI.info</a> & <a href="https://picsum.photos" target="_blank" rel="noreferrer" className="text-amber-400 hover:underline">Picsum Photos</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <StarWarsProvider>
        <AppContent />
      </StarWarsProvider>
    </AuthProvider>
  );
};

export default App;
