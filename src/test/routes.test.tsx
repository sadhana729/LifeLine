import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { App } from '../App';

describe('App Route Navigation and Smoke Tests', () => {
  it('renders home page by default', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByText(/One Small Action/i)).toBeDefined();
    expect(screen.getByText(/A World of Impact/i)).toBeDefined();
  });

  it('renders the learn awareness hub page at /learn', () => {
    render(
      <MemoryRouter initialEntries={['/learn']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByText(/Knowledge for everyday life/i)).toBeDefined();
    expect(screen.getByText(/The Lifeline Pathway/i)).toBeDefined();
  });

  it('renders first aid module at /learn/first-aid', () => {
    render(
      <MemoryRouter initialEntries={['/learn/first-aid']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { level: 1, name: /First Aid Essentials/i })).toBeDefined();
    expect(screen.getByText(/Emergency Response Action Checklist/i)).toBeDefined();
  });

  it('renders blood donation module at /learn/blood-donation', () => {
    render(
      <MemoryRouter initialEntries={['/learn/blood-donation']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { level: 1, name: /The Gift of Blood/i })).toBeDefined();
    expect(screen.getByText(/Myth or Fact\? Test Your Assumptions/i)).toBeDefined();
  });

  it('renders mental health module at /learn/mental-health', () => {
    render(
      <MemoryRouter initialEntries={['/learn/mental-health']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { level: 1, name: /Mental Well-being/i })).toBeDefined();
    expect(screen.getByText(/5-4-3-2-1 Sensory Grounding Activity/i)).toBeDefined();
  });

  it('renders disaster preparedness module at /learn/disaster-preparedness', () => {
    render(
      <MemoryRouter initialEntries={['/learn/disaster-preparedness']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { level: 1, name: /Disaster Preparedness/i })).toBeDefined();
    expect(screen.getByText(/72-Hour Emergency Kit Checklist/i)).toBeDefined();
  });

  it('renders interactive missions at /missions', () => {
    render(
      <MemoryRouter initialEntries={['/missions']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { level: 1, name: /Mission: You Decide/i })).toBeDefined();
  });

  it('renders awareness quiz at /quiz', () => {
    render(
      <MemoryRouter initialEntries={['/quiz']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByText(/How aware are you\?/i)).toBeDefined();
  });

  it('renders 7-day challenge at /challenge', () => {
    render(
      <MemoryRouter initialEntries={['/challenge']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByText(/Seven days\. Seven small acts\./i)).toBeDefined();
  });

  it('renders about page at /about', () => {
    render(
      <MemoryRouter initialEntries={['/about']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByText(/Awareness is a form of care/i)).toBeDefined();
    expect(screen.getByText(/About Youth Red Cross \(YRC\)/i)).toBeDefined();
  });

  it('renders 404 page on unknown routes', () => {
    render(
      <MemoryRouter initialEntries={['/some-unknown-random-route']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByText(/Page Not Found/i)).toBeDefined();
  });
});
