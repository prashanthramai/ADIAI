import { render } from '@testing-library/react';
import { webgl } from '../test/webgl';
import { SmokeCanvas } from './SmokeCanvas';
import { Mark } from './ui';

describe('SmokeCanvas', () => {
  it('loads the smoke after first paint, follows the epoch and cleans up', async () => {
    const { rerender, unmount, container } = render(<SmokeCanvas epoch={0.1} />);
    expect(container.querySelector('canvas.smoke')).toBeInTheDocument();
    await vi.dynamicImportSettled();
    rerender(<SmokeCanvas epoch={0.7} />);
    unmount();
  });

  it('does nothing if unmounted before three.js arrives', async () => {
    const { unmount } = render(<SmokeCanvas epoch={0.1} dim />);
    unmount();
    await vi.dynamicImportSettled();
  });

  it('survives a browser without WebGL', async () => {
    webgl.fail = true;
    const { rerender, unmount } = render(<SmokeCanvas epoch={0.1} />);
    await vi.dynamicImportSettled();
    rerender(<SmokeCanvas epoch={0.4} />);
    unmount();
  });
});

describe('Mark', () => {
  it('scales', () => {
    const { container } = render(<Mark size={40} />);
    expect(container.querySelector('svg')).toHaveAttribute('width', '40');
  });
});
