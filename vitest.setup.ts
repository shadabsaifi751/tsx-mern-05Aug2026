import '@testing-library/jest-dom';
import { vi } from 'vitest';

// Polyfill localStorage for node/jsdom environments
const createLocalStorageMock = () => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
};

if (typeof window !== 'undefined') {
  window.scrollTo = vi.fn();

  Object.defineProperty(window, 'localStorage', {
    value: createLocalStorageMock(),
    writable: true,
  });

  // Polyfill HTMLCanvasElement getContext
  HTMLCanvasElement.prototype.getContext = () => {
    const mockGradient = {
      addColorStop: () => {},
    };
    return {
      fillRect: () => {},
      clearRect: () => {},
      getImageData: () => ({ data: [] }),
      putImageData: () => {},
      createImageData: () => [],
      setTransform: () => {},
      drawImage: () => {},
      save: () => {},
      fillText: () => {},
      restore: () => {},
      beginPath: () => {},
      moveTo: () => {},
      lineTo: () => {},
      closePath: () => {},
      stroke: () => {},
      arc: () => {},
      fill: () => {},
      createRadialGradient: () => mockGradient,
      createLinearGradient: () => mockGradient,
    } as any;
  };
}
