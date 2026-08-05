import { describe, it, expect } from 'vitest';
import {
  formatHeightInMeters,
  formatMassInKg,
  formatDateAdded,
  formatPopulation,
  extractIdFromUrl,
} from '../src/utils/formatters';

describe('Star Wars Formatters', () => {
  describe('formatHeightInMeters', () => {
    it('converts height in cm to meters with 2 decimals', () => {
      expect(formatHeightInMeters('172')).toBe('1.72 m');
      expect(formatHeightInMeters('202')).toBe('2.02 m');
      expect(formatHeightInMeters('96')).toBe('0.96 m');
    });

    it('handles unknown or missing height gracefully', () => {
      expect(formatHeightInMeters('unknown')).toBe('Unknown');
      expect(formatHeightInMeters('n/a')).toBe('Unknown');
      expect(formatHeightInMeters('')).toBe('Unknown');
      expect(formatHeightInMeters(undefined)).toBe('Unknown');
    });
  });

  describe('formatMassInKg', () => {
    it('appends kg to mass values', () => {
      expect(formatMassInKg('77')).toBe('77 kg');
      expect(formatMassInKg('136')).toBe('136 kg');
      expect(formatMassInKg('75 kg')).toBe('75 kg');
    });

    it('handles unknown or missing mass gracefully', () => {
      expect(formatMassInKg('unknown')).toBe('Unknown');
      expect(formatMassInKg('none')).toBe('Unknown');
      expect(formatMassInKg('')).toBe('Unknown');
    });
  });

  describe('formatDateAdded', () => {
    it('formats ISO dates strictly into dd-MM-yyyy format', () => {
      expect(formatDateAdded('2014-12-09T13:50:51.644000Z')).toBe('09-12-2014');
      expect(formatDateAdded('2014-12-20T21:17:56.891000Z')).toBe('20-12-2014');
      expect(formatDateAdded('2023-01-05T08:00:00.000Z')).toBe('05-01-2023');
    });

    it('handles invalid dates gracefully', () => {
      expect(formatDateAdded('')).toBe('N/A');
      expect(formatDateAdded('invalid-date')).toBe('N/A');
    });
  });

  describe('formatPopulation', () => {
    it('formats numbers with commas', () => {
      expect(formatPopulation('200000')).toBe('200,000');
      expect(formatPopulation('1000000000')).toBe('1,000,000,000');
    });

    it('handles unknown population', () => {
      expect(formatPopulation('unknown')).toBe('Unknown');
    });
  });

  describe('extractIdFromUrl', () => {
    it('extracts numeric ID from SWAPI URL', () => {
      expect(extractIdFromUrl('https://swapi.info/api/people/1')).toBe('1');
      expect(extractIdFromUrl('https://swapi.info/api/people/84/')).toBe('84');
    });
  });
});
