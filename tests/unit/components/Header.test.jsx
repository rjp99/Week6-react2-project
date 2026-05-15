import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import Header from '../../../src/components/Header/Header';

describe('Header Component', () => {
  it('renders the logo', () => {
    render(<Header isDarkMode={false} toggleTheme={vi.fn()} />);
    expect(screen.getByText('DevAnswers')).toBeInTheDocument();
  });

  it('shows Login and Sign Up buttons when not authenticated', () => {
    render(<Header isDarkMode={false} toggleTheme={vi.fn()} />);
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign up/i })).toBeInTheDocument();
  });

  it('shows alert when Login button is clicked', async () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    render(<Header isDarkMode={false} toggleTheme={vi.fn()} />);

    await userEvent.click(screen.getByRole('button', { name: /login/i }));
    expect(alertSpy).toHaveBeenCalledWith('Login clicked');
    alertSpy.mockRestore();
  });

  it('shows alert when Sign Up button is clicked', async () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    render(<Header isDarkMode={false} toggleTheme={vi.fn()} />);

    await userEvent.click(screen.getByRole('button', { name: /sign up/i }));
    expect(alertSpy).toHaveBeenCalledWith('Sign up clicked');
    alertSpy.mockRestore();
  });

  it('calls toggleTheme when theme toggle button is clicked', async () => {
    const mockToggleTheme = vi.fn();
    render(<Header isDarkMode={false} toggleTheme={mockToggleTheme} />);

    // Theme toggle is the button in header-right before Login/Sign Up
    const buttons = screen.getAllByRole('button');
    // Order: [0] hamburger, [1] theme toggle, [2] Login, [3] Sign Up
    await userEvent.click(buttons[1]);
    expect(mockToggleTheme).toHaveBeenCalled();
  });

  it('renders the theme toggle button', () => {
    render(<Header isDarkMode={false} toggleTheme={vi.fn()} />);
    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBeGreaterThanOrEqual(2);
  });
});
