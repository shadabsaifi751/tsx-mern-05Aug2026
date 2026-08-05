import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { App } from '../src/App';
import { swapiService } from '../src/services/swapiService';
import { Character, Planet, Film } from '../src/types/swapi';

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
    films: [
      'https://swapi.info/api/films/1',
      'https://swapi.info/api/films/2',
    ],
    species: [],
    vehicles: [],
    starships: [],
    created: '2014-12-09T13:50:51.644000Z',
    edited: '2014-12-20T21:17:56.891000Z',
    url: 'https://swapi.info/api/people/1',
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
    edited: '2014-12-20T21:17:50.313000Z',
    url: 'https://swapi.info/api/people/4',
  },
];

const mockPlanet: Planet = {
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
  created: '2014-12-09T13:50:49.641000Z',
  edited: '2014-12-20T20:58:18.411000Z',
  url: 'https://swapi.info/api/planets/1',
};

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
];

describe('Character Details Modal Integration Test', () => {
  beforeEach(() => {
    vi.spyOn(swapiService, 'getPeople').mockResolvedValue(mockPeople);
    vi.spyOn(swapiService, 'getAllPlanets').mockResolvedValue([mockPlanet]);
    vi.spyOn(swapiService, 'getAllSpecies').mockResolvedValue([]);
    vi.spyOn(swapiService, 'getAllFilms').mockResolvedValue(mockFilms);
    vi.spyOn(swapiService, 'getPlanetByUrl').mockResolvedValue(mockPlanet);
  });

  it('opens modal with the exact person information when a card is clicked', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Wait for character card to render
    const lukeCard = await screen.findByRole('button', { name: /Luke Skywalker/i });
    expect(lukeCard).toBeInTheDocument();

    // Click on Luke Skywalker card to open modal
    await user.click(lukeCard);

    // Verify modal dialog opens
    const modalDialog = await screen.findByRole('dialog');
    expect(modalDialog).toBeInTheDocument();

    // 1. Verify Header in modal contains exact name
    const modalNameHeader = within(modalDialog).getByRole('heading', { level: 2, name: 'Luke Skywalker' });
    expect(modalNameHeader).toBeInTheDocument();

    // 2. Verify Height is displayed in meters (172 cm -> 1.72 m)
    const heightElement = screen.getByTestId('character-height');
    expect(heightElement).toHaveTextContent('1.72 m');

    // 3. Verify Mass is displayed in kg (77 -> 77 kg)
    const massElement = screen.getByTestId('character-mass');
    expect(massElement).toHaveTextContent('77 kg');

    // 4. Verify Date added is in dd-MM-yyyy format ("2014-12-09..." -> "09-12-2014")
    const dateAddedElement = screen.getByTestId('character-date-added');
    expect(dateAddedElement).toHaveTextContent('09-12-2014');

    // 5. Verify Birth year is displayed
    const birthYearElement = screen.getByTestId('character-birth-year');
    expect(birthYearElement).toHaveTextContent('19BBY');

    // 6. Verify Homeworld info (Name, Terrain, Climate, Residents) inside modal
    await waitFor(() => {
      expect(within(modalDialog).getByText('Tatooine')).toBeInTheDocument();
      expect(within(modalDialog).getByText('desert')).toBeInTheDocument();
      expect(within(modalDialog).getByText('arid')).toBeInTheDocument();
      expect(within(modalDialog).getByText('200,000')).toBeInTheDocument();
    });

    // 7. Close modal and verify it closes
    const closeButton = within(modalDialog).getByLabelText('Close modal');
    await user.click(closeButton);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
