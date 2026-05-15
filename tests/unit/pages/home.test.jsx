import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Home from '../../../src/pages/Question/Home';

beforeEach(() => {
  vi.clearAllMocks();
  vi.spyOn(window, 'alert').mockImplementation(() => {});
});

describe('Home Component', () => {
  it('renders the "All Questions" heading', () => {
    render(<Home />);
    expect(screen.getByText(/All Questions/i)).toBeInTheDocument();
  });

  it('renders the Ask Question button', () => {
    render(<Home />);
    expect(screen.getByRole('button', { name: /ask question/i })).toBeInTheDocument();
  });

  it('shows alert when Ask Question button is clicked', async () => {
    render(<Home />);

    await userEvent.click(screen.getByRole('button', { name: /ask question/i }));
    expect(window.alert).toHaveBeenCalledWith('Ask Question clicked');
  });

  it('renders question titles from data', () => {
    render(<Home />);
    expect(screen.getByText(/How do I center a div using CSS Flexbox?/i)).toBeInTheDocument();
  });

  it('renders question count', () => {
    render(<Home />);
    expect(screen.getByText(/\d+ questions/i)).toBeInTheDocument();
  });

  it('renders multiple questions from data', () => {
    render(<Home />);
    const questionCards = screen.getAllByText(/Asked/i);
    expect(questionCards.length).toBeGreaterThan(0);
  });
});
