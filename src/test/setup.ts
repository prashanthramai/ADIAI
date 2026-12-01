import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';
import { webgl } from './webgl';

/**
 * jsdom has no WebGL. Swap three's WebGLRenderer for a fake that records
 * calls; `webgl.fail = true` simulates a browser without WebGL.
 */
vi.mock('three', async (importOriginal) => {
  const three = await importOriginal<typeof import('three')>();
  const { webgl } = await import('./webgl');
  class FakeRenderer {
    domElement: HTMLCanvasElement;
    render = vi.fn();
    dispose = vi.fn();
    setPixelRatio = vi.fn();
    setSize = vi.fn();
    setClearColor = vi.fn();
    constructor(opts?: { canvas?: HTMLCanvasElement }) {
      if (webgl.fail) throw new Error('WebGL unavailable');
      this.domElement = opts?.canvas ?? document.createElement('canvas');
    }
    getDrawingBufferSize(v: import('three').Vector2) {
      return v.set(800, 600);
    }
  }
  return { ...three, WebGLRenderer: FakeRenderer };
});

window.matchMedia = ((query: string) => ({
  matches: false,
  media: query,
  addEventListener: () => {},
  removeEventListener: () => {},
})) as unknown as typeof window.matchMedia;
Element.prototype.scrollIntoView = vi.fn();
Element.prototype.setPointerCapture = vi.fn();
Element.prototype.releasePointerCapture = vi.fn();
Element.prototype.hasPointerCapture = vi.fn(() => false);
window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;

afterEach(() => {
  cleanup();
  webgl.fail = false;
});
