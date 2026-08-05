import { Character, Planet, Species, Film } from '../types/swapi';

const BASE_URL = 'https://swapi.info/api';

class SwapiService {
  private cache = {
    people: null as Character[] | null,
    planets: new Map<string, Planet>(),
    species: new Map<string, Species>(),
    films: new Map<string, Film>(),
    allPlanets: null as Planet[] | null,
    allSpecies: null as Species[] | null,
    allFilms: null as Film[] | null,
  };

  // Flag to simulate API server down for testing error state
  public simulateOffline = false;

  public setSimulateOffline(val: boolean): void {
    this.simulateOffline = val;
  }

  /**
   * Fetches all Star Wars characters
   */
  async getPeople(forceRefresh = false): Promise<Character[]> {
    if (this.simulateOffline) {
      throw new Error('503 Service Unavailable: Galactic HoloNet Relay Connection Lost.');
    }

    if (!forceRefresh && this.cache.people) {
      return this.cache.people;
    }

    try {
      const res = await fetch(`${BASE_URL}/people`);
      if (!res.ok) {
        throw new Error(`API Error: ${res.status} ${res.statusText}`);
      }
      const data = (await res.json()) as Character[];
      this.cache.people = data;
      return data;
    } catch (err: any) {
      console.error('SWAPI getPeople error:', err);
      throw new Error(err.message || 'Failed to fetch Star Wars characters from API.');
    }
  }

  /**
   * Fetches all planets for filter dropdown & caching
   */
  async getAllPlanets(): Promise<Planet[]> {
    if (this.cache.allPlanets) {
      return this.cache.allPlanets;
    }
    try {
      const res = await fetch(`${BASE_URL}/planets`);
      if (!res.ok) throw new Error('Failed to fetch planets');
      const data = (await res.json()) as Planet[];
      this.cache.allPlanets = data;
      data.forEach((p) => this.cache.planets.set(p.url, p));
      return data;
    } catch (err) {
      console.warn('getAllPlanets error:', err);
      return [];
    }
  }

  /**
   * Fetches all species for filter dropdown & color themes
   */
  async getAllSpecies(): Promise<Species[]> {
    if (this.cache.allSpecies) {
      return this.cache.allSpecies;
    }
    try {
      const res = await fetch(`${BASE_URL}/species`);
      if (!res.ok) throw new Error('Failed to fetch species');
      const data = (await res.json()) as Species[];
      this.cache.allSpecies = data;
      data.forEach((s) => this.cache.species.set(s.url, s));
      return data;
    } catch (err) {
      console.warn('getAllSpecies error:', err);
      return [];
    }
  }

  /**
   * Fetches all films for filter dropdown & badges
   */
  async getAllFilms(): Promise<Film[]> {
    if (this.cache.allFilms) {
      return this.cache.allFilms;
    }
    try {
      const res = await fetch(`${BASE_URL}/films`);
      if (!res.ok) throw new Error('Failed to fetch films');
      const data = (await res.json()) as Film[];
      // Sort films chronologically by episode_id
      data.sort((a, b) => a.episode_id - b.episode_id);
      this.cache.allFilms = data;
      data.forEach((f) => this.cache.films.set(f.url, f));
      return data;
    } catch (err) {
      console.warn('getAllFilms error:', err);
      return [];
    }
  }

  /**
   * Fetches a specific planet by URL (with caching)
   */
  async getPlanetByUrl(url: string): Promise<Planet | null> {
    if (!url) return null;
    if (this.cache.planets.has(url)) {
      return this.cache.planets.get(url)!;
    }
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Planet fetch error: ${res.status}`);
      const data = (await res.json()) as Planet;
      this.cache.planets.set(url, data);
      return data;
    } catch (err) {
      console.error(`Error fetching planet at ${url}:`, err);
      return null;
    }
  }

  /**
   * Fetches a specific species by URL (with caching)
   */
  async getSpeciesByUrl(url: string): Promise<Species | null> {
    if (!url) return null;
    if (this.cache.species.has(url)) {
      return this.cache.species.get(url)!;
    }
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Species fetch error: ${res.status}`);
      const data = (await res.json()) as Species;
      this.cache.species.set(url, data);
      return data;
    } catch (err) {
      console.error(`Error fetching species at ${url}:`, err);
      return null;
    }
  }

  /**
   * Fetches a specific film by URL (with caching)
   */
  async getFilmByUrl(url: string): Promise<Film | null> {
    if (!url) return null;
    if (this.cache.films.has(url)) {
      return this.cache.films.get(url)!;
    }
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Film fetch error: ${res.status}`);
      const data = (await res.json()) as Film;
      this.cache.films.set(url, data);
      return data;
    } catch (err) {
      console.error(`Error fetching film at ${url}:`, err);
      return null;
    }
  }
}

export const swapiService = new SwapiService();
