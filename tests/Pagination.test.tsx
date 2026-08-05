import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { App } from '../src/App';
import { swapiService } from '../src/services/swapiService';
import { Character } from '../src/types/swapi';

// Create 25 mock characters to test 12 per page pagination
const mockManyCharacters: Character[] = Array.from({ length: 25 }, (_, i) => ({
  name: `Character ${i + 1}`,
  height: `${170 + i}`,
  mass: `${70 + i}`,
  hair_color: 'brown',
  skin_color: 'fair',
  eye_color: 'blue',
  birth_year: '20BBY',
  gender: 'male',
  homeworld: 'https://swapi.info/api/planets/1',
  films: ['https://swapi.info/api/films/1'],
  species: [],
  vehicles: [],
  starships: [],
  created: '2014-12-09T13:50:51.644000Z',
  edited: '',
  url: `https://swapi.info/api/people/${i + 1}`,
}));

describe('Pagination Integration Test', () => {
  beforeEach(() => {
    vi.spyOn(swapiService, 'getPeople').mockResolvedValue(mockManyCharacters);
    vi.spyOn(swapiService, 'getAllPlanets').mockResolvedValue([]);
    vi.spyOn(swapiService, 'getAllSpecies').mockResolvedValue([]);
    vi.spyOn(swapiService, 'getAllFilms').mockResolvedValue([]);
  });

  it('paginates characters across multiple pages correctly', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Page 1 should display Character 1 to 12
    expect(await screen.findByText('Character 1')).toBeInTheDocument();
    expect(screen.getByText('Character 12')).toBeInTheDocument();
    expect(screen.queryByText('Character 13')).not.toBeInTheDocument();

    // Click Next Page button
    const nextPageBtn = screen.getByLabelText('Next page');
    await user.click(nextPageBtn);

    // Page 2 should now display Character 13 to 24
    expect(await screen.findByText('Character 13')).toBeInTheDocument();
    expect(screen.getByText('Character 24')).toBeInTheDocument();
    expect(screen.queryByText('Character 1')).not.toBeInTheDocument();
  });
});
