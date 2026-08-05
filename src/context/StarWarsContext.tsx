import React, { createContext, useContext, useEffect, useState, useMemo, useCallback } from 'react';
import { Character, Planet, Species, Film, FilterOptions } from '../types/swapi';
import { swapiService } from '../services/swapiService';

interface StarWarsContextType {
  // Data
  characters: Character[];
  planets: Planet[];
  species: Species[];
  films: Film[];
  filteredCharacters: Character[];
  paginatedCharacters: Character[];
  
  // Loading & Error States
  loading: boolean;
  error: string | null;
  refetchData: () => Promise<void>;
  
  // Offline Error Simulation
  simulateOffline: boolean;
  toggleSimulateOffline: () => void;

  // Search & Filters
  filters: FilterOptions;
  setSearchQuery: (query: string) => void;
  setHomeworldFilter: (url: string) => void;
  setFilmFilter: (url: string) => void;
  setSpeciesFilter: (url: string) => void;
  setGenderFilter: (gender: string) => void;
  resetFilters: () => void;
  hasActiveFilters: boolean;

  // Pagination
  currentPage: number;
  pageSize: number;
  totalPages: number;
  totalItems: number;
  setPage: (page: number) => void;
  setPageSize: (size: number) => void;

  // Modal State
  selectedCharacter: Character | null;
  setSelectedCharacter: (character: Character | null) => void;

  // Live image refresh map
  imageRefreshKeys: Record<string, number>;
  refreshImageForCharacter: (characterUrl: string) => void;
}

const StarWarsContext = createContext<StarWarsContextType | undefined>(undefined);

const INITIAL_FILTERS: FilterOptions = {
  searchQuery: '',
  homeworldUrl: '',
  filmUrl: '',
  speciesUrl: '',
  gender: '',
};

export const StarWarsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [planets, setPlanets] = useState<Planet[]>([]);
  const [species, setSpecies] = useState<Species[]>([]);
  const [films, setFilms] = useState<Film[]>([]);

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [simulateOffline, setSimulateOfflineState] = useState<boolean>(false);

  const [filters, setFilters] = useState<FilterOptions>(INITIAL_FILTERS);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSizeState] = useState<number>(12);

  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [imageRefreshKeys, setImageRefreshKeys] = useState<Record<string, number>>({});

  const loadData = useCallback(async (forceRefresh = false) => {
    setLoading(true);
    setError(null);
    try {
      // Fetch characters, planets, species, and films concurrently
      const [peopleData, planetsData, speciesData, filmsData] = await Promise.all([
        swapiService.getPeople(forceRefresh),
        swapiService.getAllPlanets(),
        swapiService.getAllSpecies(),
        swapiService.getAllFilms(),
      ]);

      setCharacters(peopleData);
      setPlanets(planetsData);
      setSpecies(speciesData);
      setFilms(filmsData);
    } catch (err: any) {
      console.error('Error loading Star Wars data:', err);
      setError(err.message || 'Failed to communicate with Galactic Archive API.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const toggleSimulateOffline = () => {
    const nextVal = !simulateOffline;
    setSimulateOfflineState(nextVal);
    swapiService.setSimulateOffline(nextVal);
    if (nextVal) {
      setError('503 Service Unavailable: Galactic HoloNet Relay Connection Lost.');
    } else {
      loadData(true);
    }
  };

  // Filter handlers
  const setSearchQuery = (query: string) => {
    setFilters((prev) => ({ ...prev, searchQuery: query }));
    setCurrentPage(1);
  };

  const setHomeworldFilter = (url: string) => {
    setFilters((prev) => ({ ...prev, homeworldUrl: url }));
    setCurrentPage(1);
  };

  const setFilmFilter = (url: string) => {
    setFilters((prev) => ({ ...prev, filmUrl: url }));
    setCurrentPage(1);
  };

  const setSpeciesFilter = (url: string) => {
    setFilters((prev) => ({ ...prev, speciesUrl: url }));
    setCurrentPage(1);
  };

  const setGenderFilter = (gender: string) => {
    setFilters((prev) => ({ ...prev, gender }));
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setFilters(INITIAL_FILTERS);
    setCurrentPage(1);
  };

  const hasActiveFilters = useMemo(() => {
    return (
      filters.searchQuery.trim() !== '' ||
      filters.homeworldUrl !== '' ||
      filters.filmUrl !== '' ||
      filters.speciesUrl !== '' ||
      filters.gender !== ''
    );
  }, [filters]);

  // Combined Search and Multi-Filtering
  const filteredCharacters = useMemo(() => {
    return characters.filter((char) => {
      // Name Search (partial and complete matching)
      if (filters.searchQuery.trim() !== '') {
        const query = filters.searchQuery.toLowerCase().trim();
        const matchesName = char.name.toLowerCase().includes(query);
        if (!matchesName) return false;
      }

      // Homeworld Filter
      if (filters.homeworldUrl && char.homeworld !== filters.homeworldUrl) {
        return false;
      }

      // Film Filter
      if (filters.filmUrl && !char.films.includes(filters.filmUrl)) {
        return false;
      }

      // Species Filter
      if (filters.speciesUrl) {
        // Special case: If filtering for 'Human' species, characters with empty species[] are considered Human
        const isHumanSpecies = filters.speciesUrl.endsWith('/species/1') || filters.speciesUrl.toLowerCase().includes('human');
        if (isHumanSpecies) {
          const isExplicitHuman = char.species.includes(filters.speciesUrl);
          const isImplicitHuman = char.species.length === 0;
          if (!isExplicitHuman && !isImplicitHuman) return false;
        } else {
          if (!char.species.includes(filters.speciesUrl)) {
            return false;
          }
        }
      }

      // Gender Filter
      if (filters.gender && char.gender.toLowerCase() !== filters.gender.toLowerCase()) {
        return false;
      }

      return true;
    });
  }, [characters, filters]);

  // Pagination calculations
  const totalItems = filteredCharacters.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  // Ensure current page does not exceed total pages
  const validCurrentPage = Math.min(currentPage, totalPages);

  const paginatedCharacters = useMemo(() => {
    const startIndex = (validCurrentPage - 1) * pageSize;
    return filteredCharacters.slice(startIndex, startIndex + pageSize);
  }, [filteredCharacters, validCurrentPage, pageSize]);

  const setPage = (page: number) => {
    const clamped = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(clamped);
    // Smooth scroll to top of character grid
    window.scrollTo({ top: 400, behavior: 'smooth' });
  };

  const setPageSize = (size: number) => {
    setPageSizeState(size);
    setCurrentPage(1);
  };

  // Re-roll image on character card
  const refreshImageForCharacter = (characterUrl: string) => {
    setImageRefreshKeys((prev) => ({
      ...prev,
      [characterUrl]: (prev[characterUrl] || 0) + 1,
    }));
  };

  return (
    <StarWarsContext.Provider
      value={{
        characters,
        planets,
        species,
        films,
        filteredCharacters,
        paginatedCharacters,
        loading,
        error,
        refetchData: () => loadData(true),
        simulateOffline,
        toggleSimulateOffline,
        filters,
        setSearchQuery,
        setHomeworldFilter,
        setFilmFilter,
        setSpeciesFilter,
        setGenderFilter,
        resetFilters,
        hasActiveFilters,
        currentPage: validCurrentPage,
        pageSize,
        totalPages,
        totalItems,
        setPage,
        setPageSize,
        selectedCharacter,
        setSelectedCharacter,
        imageRefreshKeys,
        refreshImageForCharacter,
      }}
    >
      {children}
    </StarWarsContext.Provider>
  );
};

export const useStarWars = (): StarWarsContextType => {
  const context = useContext(StarWarsContext);
  if (!context) {
    throw new Error('useStarWars must be used within a StarWarsProvider');
  }
  return context;
};
