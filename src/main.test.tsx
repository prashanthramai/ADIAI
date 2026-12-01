import { screen } from '@testing-library/react';

it('mounts the app into #root', async () => {
  document.body.innerHTML = '<div id="root"></div>';
  await import('./main');
  expect(await screen.findByRole('heading', { level: 1, name: 'ADIAI' })).toBeInTheDocument();
});
