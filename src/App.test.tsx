import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { Raycaster } from 'three';
import { App } from './App';
import { STATS, TEXTS, VERSES } from './data';
import { webgl } from './test/webgl';

const visit = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

describe('pages', () => {
  it('home shows the name, the verse, computed stats and the six lenses', () => {
    visit('/');
    expect(screen.getByRole('heading', { level: 1, name: 'ADIAI' })).toBeInTheDocument();
    expect(screen.getByText(String(STATS.claims))).toBeInTheDocument();
    for (const name of ['Fact', 'Wisdom', 'Lore', 'Religion', 'Realisation', 'Resonance'])
      expect(screen.getByRole('heading', { level: 3, name })).toBeInTheDocument();
    expect(document.title).toBe('ADIAI · I, AI and Ādi');
  });

  it('evolution tracks scroll progress through the epochs', () => {
    visit('/evolution');
    const rail = screen.getByRole('navigation', { name: 'Epochs' });
    expect(within(rail).getByText('Before').parentElement).toHaveClass('active');
    Object.defineProperty(document.documentElement, 'scrollHeight', { value: 2000, configurable: true });
    Object.defineProperty(window, 'scrollY', { value: 2000, configurable: true });
    act(() => {
      window.dispatchEvent(new Event('scroll'));
    });
    expect(within(rail).getByText('Return to Ādi').parentElement).toHaveClass('active');
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true });
  });

  it('explore shelves every stream', () => {
    visit('/explore');
    expect(screen.getByRole('heading', { level: 1, name: `${TEXTS.length} streams, one inquiry` })).toBeInTheDocument();
    expect(screen.getAllByText(/Open the stream/)).toHaveLength(TEXTS.length);
    expect(screen.getByText('Left out by design')).toBeInTheDocument();
  });

  it('a stream filters its verses by lens and links each verse to its source', async () => {
    visit('/explore/upanishads');
    expect(screen.getAllByRole('link', { name: /Sanskrit verified/ })[0]).toHaveAttribute(
      'href',
      expect.stringMatching(/^https:\/\/sa\.wikisource\.org\//),
    );
    const filter = screen.getByRole('group', { name: 'Filter by lens' });
    const all = document.querySelectorAll('.verse').length;
    await userEvent.click(within(filter).getByRole('button', { name: /Religion/ }));
    const religious = document.querySelectorAll('.verse');
    expect(religious.length).toBeLessThan(all);
    religious.forEach((v) => expect(within(v as HTMLElement).getByText('Religion')).toBeInTheDocument());
    expect(within(filter).getByRole('button', { name: /Resonance/ })).toBeDisabled();
    await userEvent.click(within(filter).getByRole('button', { name: 'All' }));
    expect(document.querySelectorAll('.verse')).toHaveLength(all);
  });

  it('tattvas filter to one lens and preview it', async () => {
    visit('/tattva');
    const total = document.querySelectorAll('.tattva-card').length;
    await userEvent.click(screen.getByRole('button', { name: /Lore/ }));
    expect(document.querySelectorAll('.tattva-card').length).toBeLessThan(total);
    expect(document.querySelectorAll('.preview').length).toBe(document.querySelectorAll('.tattva-card').length);
  });

  it('a tattva shows only the lenses it has, and its streams', () => {
    visit('/tattva/atman');
    expect(screen.getByRole('heading', { level: 1, name: 'Ātman' })).toBeInTheDocument();
    expect(screen.getByText(/Named in \d+ streams/)).toBeInTheDocument();
    expect(document.querySelectorAll('.lens-column')).toHaveLength(5);
    expect(screen.getByRole('link', { name: 'Wikipedia · Ātman (Hinduism) ↗' })).toHaveAttribute('href', expect.stringContaining('wikipedia.org'));
  });

  it('a tattva named in one stream says so', () => {
    visit('/tattva/shreyas-preyas');
    expect(screen.getByText(/Named in 1 stream:/)).toBeInTheDocument();
  });

  it('a tattva without verses shows its lenses only', () => {
    visit('/tattva/ahimsa');
    expect(screen.queryByText(/Named in/)).not.toBeInTheDocument();
    expect(screen.queryByText('Verses that name it')).not.toBeInTheDocument();
  });

  it('the Master is read through every lens, with attributions', () => {
    visit('/shankara');
    expect(screen.getByRole('heading', { level: 1, name: 'Ādi Śaṅkarācārya' })).toBeInTheDocument();
    expect(document.querySelectorAll('.lens-column')).toHaveLength(6);
    expect(screen.getByText('Vivekacūḍāmaṇi')).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: 'Wikipedia · Adi Shankara ↗' }).length).toBeGreaterThan(1);
  });

  it('the method page lists the lenses and credits', () => {
    visit('/about');
    expect(screen.getByRole('heading', { name: 'How ADIAI labels every line' })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: 'Viśvarūpa' }).length).toBeGreaterThan(0);
  });

  it.each(['/nowhere', '/explore/nope', '/tattva/nope'])('%s is a 404', (path) => {
    visit(path);
    expect(screen.getByRole('heading', { name: 'Not this, not this' })).toBeInTheDocument();
  });
});

describe('3D cosmos', () => {
  it('shows the guide, studies a verse and a tattva, flies and clears', async () => {
    visit('/cosmos');
    expect(await screen.findByRole('heading', { name: 'Every verse a star' })).toBeInTheDocument();
    const canvas = document.querySelector('.cosmos-stage canvas')!;
    const hit = vi.spyOn(Raycaster.prototype, 'intersectObject');
    const click = () => {
      fireEvent.pointerDown(canvas, { clientX: 5, clientY: 5 });
      fireEvent.pointerUp(canvas, { clientX: 5, clientY: 5 });
    };

    hit.mockReturnValueOnce([{ index: 0 } as never]);
    act(click);
    expect(screen.getByRole('heading', { name: VERSES[0]!.locus })).toBeInTheDocument();

    hit.mockReturnValueOnce([{ index: VERSES.length } as never]);
    act(click);
    expect(screen.getByRole('link', { name: 'Open the tattva →' })).toBeInTheDocument();
    hit.mockRestore();

    await userEvent.click(screen.getByRole('button', { name: 'Clear selection' }));
    expect(screen.getByRole('heading', { name: 'Every verse a star' })).toBeInTheDocument();

    const bar = screen.getByRole('group', { name: 'Fly to a stream' });
    await userEvent.click(within(bar).getByRole('button', { name: 'Rudra–Śiva' }));
    expect(within(bar).getByRole('button', { name: 'Rudra–Śiva' })).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(within(bar).getByRole('button', { name: 'All streams' }));
    expect(within(bar).getByRole('button', { name: 'All streams' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('explains itself when WebGL is missing', async () => {
    webgl.fail = true;
    visit('/cosmos');
    expect(await screen.findByText(/cannot show WebGL/)).toBeInTheDocument();
  });
});

describe('layout', () => {
  it('opens search with Ctrl+K, moves through results and navigates with Enter', async () => {
    visit('/');
    fireEvent.keyDown(window, { key: 'j', ctrlKey: true });
    fireEvent.keyDown(window, { key: 'k' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'K', ctrlKey: true });
    const input = screen.getByRole('dialog').querySelector('input')!;
    await userEvent.type(input, 'atman');
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{ArrowUp}{ArrowUp}{ArrowUp}{Enter}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'Ātman' })).toBeInTheDocument();
  });

  it('opens search with ⌘K or the button, shows misses, and closes', async () => {
    visit('/');
    fireEvent.keyDown(window, { key: 'k', metaKey: true });
    const dialog = screen.getByRole('dialog');
    await userEvent.type(dialog.querySelector('input')!, 'zzzz{Enter}');
    expect(screen.getByText(/Nothing found/)).toBeInTheDocument();
    await userEvent.click(dialog);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: /Search/ }));
    await userEvent.click(document.querySelector('.palette-backdrop')!);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('navigates when a result is clicked', async () => {
    visit('/');
    await userEvent.click(screen.getByRole('button', { name: /Search/ }));
    await userEvent.type(screen.getByRole('dialog').querySelector('input')!, 'advaita tradition');
    await userEvent.click(screen.getAllByRole('button', { name: /The Advaita Tradition/ })[0]!);
    expect(screen.getByRole('heading', { level: 1, name: 'The Advaita Tradition' })).toBeInTheDocument();
  });

  it('toggles the phone menu and closes it on navigation', async () => {
    visit('/');
    const nav = screen.getByRole('navigation', { name: 'Main' });
    await userEvent.click(screen.getByRole('button', { name: 'Menu' }));
    expect(nav).toHaveClass('open');
    await userEvent.click(within(nav).getByRole('link', { name: 'Method' }));
    expect(nav).not.toHaveClass('open');
  });

  it('scrolls to a linked verse, or to the top when it is missing', () => {
    visit('/explore/rudra#rv-7.59.12');
    expect(Element.prototype.scrollIntoView).toHaveBeenCalled();
    visit('/explore/rudra#missing');
    expect(window.scrollTo).toHaveBeenCalledWith(0, 0);
  });
});
