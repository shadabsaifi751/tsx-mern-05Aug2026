export interface Character {
  name: string;
  height: string; // in cm in raw API
  mass: string; // in kg in raw API
  hair_color: string;
  skin_color: string;
  eye_color: string;
  birth_year: string;
  gender: string;
  homeworld: string; // URL e.g. "https://swapi.info/api/planets/1"
  films: string[]; // URLs e.g. ["https://swapi.info/api/films/1", ...]
  species: string[]; // URLs e.g. ["https://swapi.info/api/species/1"]
  vehicles: string[];
  starships: string[];
  created: string; // ISO 8601 string
  edited: string;
  url: string; // URL e.g. "https://swapi.info/api/people/1"
}

export interface Planet {
  name: string;
  rotation_period: string;
  orbital_period: string;
  diameter: string;
  climate: string;
  gravity: string;
  terrain: string;
  surface_water: string;
  population: string; // Amount of residents
  residents: string[];
  films: string[];
  created: string;
  edited: string;
  url: string;
}

export interface Species {
  name: string;
  classification: string;
  designation: string;
  average_height: string;
  skin_colors: string;
  hair_colors: string;
  eye_colors: string;
  average_lifespan: string;
  homeworld: string | null;
  language: string;
  people: string[];
  films: string[];
  created: string;
  edited: string;
  url: string;
}

export interface Film {
  title: string;
  episode_id: number;
  opening_crawl: string;
  director: string;
  producer: string;
  release_date: string;
  characters: string[];
  planets: string[];
  starships: string[];
  vehicles: string[];
  species: string[];
  created: string;
  edited: string;
  url: string;
}

export interface FilterOptions {
  searchQuery: string;
  homeworldUrl: string;
  filmUrl: string;
  speciesUrl: string;
  gender: string;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
}
