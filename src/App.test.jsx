import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from '@mui/material/styles';
import { vi } from 'vitest';

import App from './App.jsx';
import theme from './theme.js';

const renderApp = () => render(
  <ThemeProvider theme={theme}>
    <App />
  </ThemeProvider>
);

beforeEach(() => {
  window.history.replaceState(null, '', '/');
});

afterEach(() => {
  vi.restoreAllMocks();
});

test('redirects to the about page and renders its introduction', () => {
  renderApp();
  expect(screen.getByText("Hello! I'm Aung.")).toBeInTheDocument();
});

test('renders the drawer with navigation links', () => {
  renderApp();
  const nav = within(screen.getByRole('navigation'));
  expect(nav.getByText('Aung Khant')).toBeInTheDocument();
  expect(nav.getByRole('link', { name: /GitHub/ })).toBeInTheDocument();
});

test('recovers from an unknown hash route', () => {
  window.history.replaceState(null, '', '/#/not-found');
  renderApp();
  expect(screen.getByRole('heading', { name: "Hello! I'm Aung." })).toBeInTheDocument();
});

test.each(['/#/projects/', '/#/Projects'])('renders the Projects heading for %s', url => {
  window.history.replaceState(null, '', url);
  renderApp();
  expect(screen.getByRole('heading', { name: 'Projects', level: 1 })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'React Algorithm Visualizer', level: 2 })).toBeInTheDocument();
});

test('closes the mobile drawer after selecting a page', async () => {
  const matchMedia = window.matchMedia;
  vi.spyOn(window, 'matchMedia').mockImplementation(query => ({
    ...matchMedia(query),
    matches: query.includes('max-width'),
  }));
  const user = userEvent.setup();
  renderApp();

  await user.click(screen.getByRole('button', { name: 'Open navigation menu' }));
  await user.click(within(screen.getByRole('navigation')).getByRole('link', { name: 'Projects' }));

  expect(await screen.findByRole('heading', { name: 'Projects', level: 1 })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Open navigation menu' })).toHaveAttribute('aria-expanded', 'false');
});

test('opens projects from About and exposes named links and toggleable details', async () => {
  const user = userEvent.setup();
  renderApp();
  expect(screen.getByRole('img', { name: 'Portrait of Aung Khant Min' })).toBeInTheDocument();
  await user.click(screen.getByRole('link', { name: 'See my projects!' }));
  expect(within(screen.getByRole('navigation')).getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'page');
  expect(screen.getByRole('link', { name: 'React Algorithm Visualizer: GitHub repository' })).toBeInTheDocument();
  expect(screen.queryByRole('link', { name: 'Network Manager: Demo' })).not.toBeInTheDocument();

  const detailsButton = screen.getByRole('button', { name: 'More information about React Algorithm Visualizer' });
  const panel = document.getElementById(detailsButton.getAttribute('aria-controls'));
  expect(panel).not.toBeVisible();
  await user.click(detailsButton);
  expect(detailsButton).toHaveAttribute('aria-expanded', 'true');
  expect(panel).toBeVisible();
  await user.click(detailsButton);
  expect(panel).not.toBeVisible();
});
