import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { App } from '../src/App';
import { swapiService } from '../src/services/swapiService';
import { Character, Planet, Species, Film } from '../src/types/swapi';

const mockPeople: Character[] = [
  {
    name: 'Luke Skywalker',
    height: '172',
    mass: '77',
    hair_color: 'blond',
    skin_color: 'fair',
    eye_color: 'blue',
    birth_year: '19BBY',
    gender: 'male',
    homeworld: 'https://swapi.info/api/planets/1',
    films: ['https://swapi.info/api/films/1'],
    species: [],
    vehicles: [],
    starships: [],
    created: '2014-12-09T13:50:51.644000Z',
    edited: '',
    url: 'https://swapi.info/api/people/1',
  },
  {
    name: 'C-3PO',
    height: '167',
    mass: '75',
    hair_color: 'n/a',
    skin_color: 'gold',
    eye_color: 'yellow',
    birth_year: '112BBY',
    gender: 'n/a',
    homeworld: 'https://swapi.info/api/planets/1',
    films: ['https://swapi.info/api/films/1', 'https://swapi.info/api/films/2'],
    species: ['https://swapi.info/api/species/2'],
    vehicles: [],
    starships: [],
    created: '2014-12-10T15:10:51.357000Z',
    edited: '',
    url: 'https://swapi.info/api/people/2',
  },
  {
    name: 'Darth Vader',
    height: '202',
    mass: '136',
    hair_color: 'none',
    skin_color: 'white',
    eye_color: 'yellow',
    birth_year: '41.9BBY',
    gender: 'male',
    homeworld: 'https://swapi.info/api/planets/1',
    films: ['https://swapi.info/api/films/1'],
    species: [],
    vehicles: [],
    starships: [],
    created: '2014-12-10T15:18:20.704000Z',
    edited: '',
    url: 'https://swapi.info/api/people/4',
  },
];

const mockPlanets: Planet[] = [
  {
    name: 'Tatooine',
    rotation_period: '23',
    orbital_period: '304',
    diameter: '10465',
    climate: 'arid',
    gravity: '1 standard',
    terrain: 'desert',
    surface_water: '1',
    population: '200000',
    residents: [],
    films: [],
    created: '',
    edited: '',
    url: 'https://swapi.info/api/planets/1',
  },
];

const mockSpecies: Species[] = [
  {
    name: 'Droid',
    classification: 'artificial',
    designation: 'sentient',
    average_height: 'n/a',
    skin_colors: 'n/a',
    hair_colors: 'n/a',
    eye_colors: 'n/a',
    average_lifespan: 'indefinite',
    homeworld: null,
    language: 'n/a',
    people: [],
    films: [],
    created: '',
    edited: '',
    url: 'https://swapi.info/api/species/2',
  },
];

const mockFilms: Film[] = [
  {
    title: 'A New Hope',
    episode_id: 4,
    opening_crawl: '',
    director: 'George Lucas',
    producer: 'Gary Kurtz',
    release_date: '1977-05-25',
    characters: [],
    planets: [],
    starships: [],
    vehicles: [],
    species: [],
    created: '',
    edited: '',
    url: 'https://swapi.info/api/films/1',
  },
  {
    title: 'The Empire Strikes Back',
    episode_id: 5,
    opening_crawl: '',
    director: 'Irvin Kershner',
    producer: 'Gary Kurtz',
    release_date: '1980-05-21',
    characters: [],
    planets: [],
    starships: [],
    vehicles: [],
    species: [],
    created: '',
    edited: '',
    url: 'https://swapi.info/api/films/2',
  },
];

describe('Search and Filter Integration Tests', () => {
  beforeEach(() => {
    vi.spyOn(swapiService, 'getPeople').mockResolvedValue(mockPeople);
    vi.spyOn(swapiService, 'getAllPlanets').mockResolvedValue(mockPlanets);
    vi.spyOn(swapiService, 'getAllSpecies').mockResolvedValue(mockSpecies);
    vi.spyOn(swapiService, 'getAllFilms').mockResolvedValue(mockFilms);
  });

  it('filters characters by partial name search', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Initially all 3 characters are displayed
    expect(await screen.findByText('Luke Skywalker')).toBeInTheDocument();
    expect(screen.getByText('C-3PO')).toBeInTheDocument();
    expect(screen.getByText('Darth Vader')).toBeInTheDocument();

    // Type 'Vader' in search input
    const searchInput = screen.getByPlaceholderText(/search characters by name/i);
    await user.type(searchInput, 'Vader');

    // Only Darth Vader should be visible
    expect(screen.getByText('Darth Vader')).toBeInTheDocument();
    expect(screen.queryByText('Luke Skywalker')).not.toBeInTheDocument();
    expect(screen.queryByText('C-3PO')).not.toBeInTheDocument();
  });

  it('filters characters by species dropdown', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(await screen.findByText('Luke Skywalker')).toBeInTheDocument();

    // Select 'Droid' in species filter
    const speciesSelect = screen.getByLabelText(/filter by species/i);
    await user.selectOptions(speciesSelect, 'https://swapi.info/api/species/2');

    // Only C-3PO should be visible
    expect(screen.getByText('C-3PO')).toBeInTheDocument();
    expect(screen.queryByText('Luke Skywalker')).not.toBeInTheDocument();
    expect(screen.queryByText('Darth Vader')).not.toBeInTheDocument();
  });
});
