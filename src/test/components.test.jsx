import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Navbar from '../components/ui/Navbar';
import Footer from '../components/ui/Footer';
import TemplatesPage from '../templates';
import CustomWebsiteDevelopment from '../pages/CustomWebsiteDevelopment';
import { ThemeProvider } from '../lib/theme';
import templateList from '../templates/data';

describe('Core UI & Conversion Components', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    globalThis.fetch = vi.fn(() =>
      Promise.resolve({
        ok: false,
        status: 401,
        json: () => Promise.resolve({ error: 'Please sign in to continue.' }),
      })
    );
  });

  it('renders Navbar with key product links and theme toggle', () => {
    render(
      <ThemeProvider>
        <MemoryRouter>
          <Navbar />
        </MemoryRouter>
      </ThemeProvider>
    );
    expect(screen.getByRole('link', { name: 'Resume Builder' })).toHaveAttribute('href', '/templates/resume');
    expect(screen.getByRole('link', { name: 'Website Builder' })).toHaveAttribute('href', '/templates/website');
    expect(screen.getByRole('link', { name: 'Custom Websites' })).toHaveAttribute('href', '/custom-website-development');
    expect(screen.getByRole('link', { name: 'Get Started' })).toHaveAttribute('href', '/signup');
    const themeBtn = screen.getByRole('button', { name: /Theme:/i });
    fireEvent.click(themeBtn);
    expect(document.documentElement.dataset.theme).toBe('light');
    fireEvent.click(themeBtn);
    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('exposes all 16 distinct templates in the catalog', () => {
    expect(templateList).toHaveLength(16);
    const ids = new Set(templateList.map((t) => t.id));
    expect(ids.size).toBe(16);
  });

  it('renders Footer with Lalit Saini portfolio link and Custom Website Development CTA', () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    );
    expect(screen.getByText(/Need a custom website\? Let's work together\./i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Contact Me for Custom Website/i })).toHaveAttribute(
      'href',
      '/custom-website-development'
    );
    expect(screen.getByRole('link', { name: /Visit My Portfolio/i })).toHaveAttribute(
      'href',
      'https://w3lalit.vercel.app/'
    );
  });

  it('filters templates and opens/closes the preview modal', () => {
    render(
      <MemoryRouter>
        <TemplatesPage defaultType="website" />
      </MemoryRouter>
    );
    const searchInput = screen.getByPlaceholderText('Search role, skill, or name');
    fireEvent.change(searchInput, { target: { value: 'zzzz-no-match' } });
    expect(screen.getByText(/No layouts match your current filter/i)).toBeInTheDocument();

    fireEvent.change(searchInput, { target: { value: '' } });
    const previewButtons = screen.getAllByRole('button', { name: 'Preview' });
    fireEvent.click(previewButtons[0]);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('validates Custom Website Development inquiry form and submits cleanly', async () => {
    globalThis.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        status: 201,
        json: () => Promise.resolve({ message: 'Your project inquiry has been received.' }),
      })
    );

    render(
      <MemoryRouter>
        <CustomWebsiteDevelopment />
      </MemoryRouter>
    );

    // Invalid empty submit shows validation error
    fireEvent.click(screen.getByRole('button', { name: /Submit Project Inquiry/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/full name/i);

    // Fill valid inquiry
    fireEvent.change(screen.getByPlaceholderText('Your name'), { target: { value: 'Priya Sharma' } });
    fireEvent.change(screen.getByPlaceholderText('you@example.com'), { target: { value: 'priya@example.com' } });
    fireEvent.change(screen.getByPlaceholderText(/Describe your business/i), {
      target: { value: 'We need a clean business website with services, portfolio, and an inquiry form.' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Submit Project Inquiry/i }));
    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(/inquiry has been received/i);
    });
  });
});
