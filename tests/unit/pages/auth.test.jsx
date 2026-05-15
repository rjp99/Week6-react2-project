import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import Login from '../../../src/pages/Auth/Login';
import Register from '../../../src/pages/Auth/Register';

describe('Auth Components', () => {
  describe('Login Component', () => {
    it('renders the login form fields', () => {
      render(<Login />);
      expect(screen.getByPlaceholderText(/enter your email/i)).toBeInTheDocument();
      expect(screen.getByPlaceholderText(/enter your password/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
    });

    it('renders the welcome title', () => {
      render(<Login />);
      expect(screen.getByText(/Welcome Back!/i)).toBeInTheDocument();
    });

    it('shows alert when login form is submitted', async () => {
      const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
      render(<Login />);

      await userEvent.type(screen.getByPlaceholderText(/enter your email/i), 'admin@gmail.com');
      await userEvent.type(screen.getByPlaceholderText(/enter your password/i), 'admin123');
      await userEvent.click(screen.getByRole('button', { name: /login/i }));

      expect(alertSpy).toHaveBeenCalledWith('Login functionality disabled for now');
      alertSpy.mockRestore();
    });

    it('email field is required', () => {
      render(<Login />);
      const emailInput = screen.getByPlaceholderText(/enter your email/i);
      expect(emailInput).toBeRequired();
    });

    it('password field is required', () => {
      render(<Login />);
      const passwordInput = screen.getByPlaceholderText(/enter your password/i);
      expect(passwordInput).toBeRequired();
    });
  });

  describe('Register Component', () => {
    it('renders the register form fields', () => {
      render(<Register />);
      expect(screen.getByPlaceholderText(/enter your full name/i)).toBeInTheDocument();
      expect(screen.getByPlaceholderText(/enter your email/i)).toBeInTheDocument();
      expect(screen.getByPlaceholderText(/create a password/i)).toBeInTheDocument();
      expect(screen.getByPlaceholderText(/confirm your password/i)).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /register/i })).toBeInTheDocument();
    });

    it('renders the create account title', () => {
      render(<Register />);
      expect(screen.getByText(/Create Account/i)).toBeInTheDocument();
    });

    it('shows error when passwords do not match', async () => {
      render(<Register />);

      await userEvent.type(screen.getByPlaceholderText(/enter your full name/i), 'John Doe');
      await userEvent.type(screen.getByPlaceholderText(/enter your email/i), 'john@example.com');
      await userEvent.type(screen.getByPlaceholderText(/create a password/i), 'password123');
      await userEvent.type(screen.getByPlaceholderText(/confirm your password/i), 'different123');
      await userEvent.click(screen.getByRole('button', { name: /register/i }));

      expect(screen.getByText(/Passwords do not match/i)).toBeInTheDocument();
    });

    it('shows alert when register form is submitted with matching passwords', async () => {
      const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
      render(<Register />);

      await userEvent.type(screen.getByPlaceholderText(/enter your full name/i), 'John Doe');
      await userEvent.type(screen.getByPlaceholderText(/enter your email/i), 'john@example.com');
      await userEvent.type(screen.getByPlaceholderText(/create a password/i), 'password123');
      await userEvent.type(screen.getByPlaceholderText(/confirm your password/i), 'password123');
      await userEvent.click(screen.getByRole('button', { name: /register/i }));

      expect(alertSpy).toHaveBeenCalledWith('Register functionality disabled for now');
      alertSpy.mockRestore();
    });
  });
});
