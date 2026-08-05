/**
 * Utilities for formatting Star Wars character data according to requirements.
 */

/**
 * Converts height in cm string to meters with 2 decimals (e.g., "172" -> "1.72 m")
 */
export function formatHeightInMeters(heightCm: string | undefined | null): string {
  if (!heightCm || heightCm === 'unknown' || heightCm === 'n/a' || heightCm === 'none') {
    return 'Unknown';
  }
  const numericHeight = parseFloat(heightCm.replace(/,/g, ''));
  if (isNaN(numericHeight)) {
    return heightCm;
  }
  const meters = numericHeight / 100;
  return `${meters.toFixed(2)} m`;
}

/**
 * Formats mass in kilograms (e.g., "77" -> "77 kg")
 */
export function formatMassInKg(massKg: string | undefined | null): string {
  if (!massKg || massKg === 'unknown' || massKg === 'n/a' || massKg === 'none') {
    return 'Unknown';
  }
  const clean = massKg.trim();
  if (clean.toLowerCase().endsWith('kg')) {
    return clean;
  }
  return `${clean} kg`;
}

/**
 * Formats ISO date string into strictly 'dd-MM-yyyy' format (e.g., "2014-12-09T13:50:51.644000Z" -> "09-12-2014")
 */
export function formatDateAdded(dateString: string | undefined | null): string {
  if (!dateString) return 'N/A';
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'N/A';
    
    const day = String(date.getUTCDate()).padStart(2, '0');
    const month = String(date.getUTCMonth() + 1).padStart(2, '0');
    const year = date.getUTCFullYear();
    
    return `${day}-${month}-${year}`;
  } catch {
    return 'N/A';
  }
}

/**
 * Formats resident population count with commas
 */
export function formatPopulation(pop: string | undefined | null): string {
  if (!pop || pop === 'unknown' || pop === 'n/a') {
    return 'Unknown';
  }
  const num = parseInt(pop.replace(/,/g, ''), 10);
  if (isNaN(num)) {
    return pop;
  }
  return num.toLocaleString('en-US');
}

/**
 * Extracts ID number from SWAPI URLs like "https://swapi.info/api/people/1"
 */
export function extractIdFromUrl(url: string | undefined | null): string {
  if (!url) return '1';
  const matches = url.match(/\/(\d+)\/?$/);
  return matches ? matches[1] : '1';
}

/**
 * Generates high quality Picsum photos seeded deterministically per character
 * and allows instant re-roll via refreshKey.
 */
export function getPicsumImageUrl(name: string, url: string, refreshKey = 0): string {
  const id = extractIdFromUrl(url);
  const cleanName = encodeURIComponent(name.toLowerCase().replace(/[^a-z0-9]/g, ''));
  // Unique seed per character + refresh iteration
  return `https://picsum.photos/seed/sw_${cleanName}_${id}_v${refreshKey}/600/750`;
}
