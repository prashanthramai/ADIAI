import { Raycaster } from 'three';
import { buildLayout } from '../lib/cosmosLayout';
import { webgl } from '../test/webgl';
import { createCosmos } from './cosmos';
import { createSmoke } from './smoke';

/** Manual animation frames, so ticks are deterministic. */
let frames: FrameRequestCallback[] = [];
const runFrames = (n: number) => {
  for (let i = 0; i < n; i++) {
    const queue = frames;
    frames = [];
    queue.forEach((cb) => cb(0));
  }
};

beforeEach(() => {
  frames = [];
  vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => frames.push(cb));
  vi.stubGlobal('cancelAnimationFrame', vi.fn());
});
afterEach(() => vi.unstubAllGlobals());

describe('createSmoke', () => {
  it('returns null without WebGL', () => {
    webgl.fail = true;
    expect(createSmoke(document.createElement('canvas'), { epoch: 0, dim: false, still: false })).toBeNull();
  });

  it('animates, follows the epoch, resizes and disposes', () => {
    const smoke = createSmoke(document.createElement('canvas'), { epoch: 0.2, dim: true, still: false })!;
    expect(frames).toHaveLength(1);
    smoke.setEpoch(0.9);
    runFrames(3);
    window.dispatchEvent(new Event('resize'));
    smoke.dispose();
    expect(cancelAnimationFrame).toHaveBeenCalled();
  });

  it('draws a single still frame per epoch under reduced motion', () => {
    const smoke = createSmoke(document.createElement('canvas'), { epoch: 0, dim: false, still: true })!;
    expect(frames).toHaveLength(0);
    smoke.setEpoch(0.5);
    smoke.dispose();
  });
});

describe('createCosmos', () => {
  const layout = buildLayout();
  const make = (still = false) => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const onSelect = vi.fn();
    const onFocus = vi.fn();
    const handle = createCosmos(container, layout, { onSelect, onFocus, still });
    return { container, handle, onSelect, onFocus };
  };

  it('returns null without WebGL', () => {
    webgl.fail = true;
    expect(make().handle).toBeNull();
  });

  it('renders galaxies with labels that focus a stream', () => {
    const { container, onFocus, handle } = make();
    runFrames(1); // labels are placed on the first render
    const labels = container.querySelectorAll<HTMLButtonElement>('.cosmos-label');
    expect(labels).toHaveLength(layout.galaxies.length);
    labels[0]!.click();
    expect(onFocus).toHaveBeenCalledWith('vedas');
    handle!.dispose();
    expect(container.childElementCount).toBe(0);
  });

  it('picks a star on click, clears on empty space and ignores drags', () => {
    const { container, onSelect, handle } = make(true);
    const canvas = container.querySelector('canvas')!;
    const hit = vi.spyOn(Raycaster.prototype, 'intersectObject');
    const click = (x: number, y = 10) => {
      canvas.dispatchEvent(new MouseEvent('pointerdown', { clientX: 10, clientY: 10 }));
      canvas.dispatchEvent(new MouseEvent('pointerup', { clientX: x, clientY: y }));
    };

    hit.mockReturnValueOnce([{ index: 0 } as never]);
    click(10);
    expect(onSelect).toHaveBeenLastCalledWith(layout.nodes[0]!.id);

    hit.mockReturnValueOnce([]);
    click(11);
    expect(onSelect).toHaveBeenLastCalledWith(null);

    onSelect.mockClear();
    click(200, 200);
    expect(onSelect).not.toHaveBeenCalled();
    hit.mockRestore();
    handle!.dispose();
  });

  it('flies to a galaxy and back home, then settles', () => {
    const { handle } = make();
    handle!.focus('rudra');
    runFrames(200);
    handle!.focus(null);
    runFrames(200);
    handle!.dispose();
  });

  it('sizes itself from its container when it has one', () => {
    const { container, handle } = make();
    Object.defineProperty(container, 'clientWidth', { value: 640 });
    Object.defineProperty(container, 'clientHeight', { value: 480 });
    expect(() => window.dispatchEvent(new Event('resize'))).not.toThrow();
    handle!.dispose();
  });
});
