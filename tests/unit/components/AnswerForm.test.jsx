import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import AnswerForm from '../../../src/components/Answer/AnswerForm';

describe('AnswerForm Component', () => {
  it('renders the form title', () => {
    render(<AnswerForm />);
    expect(screen.getByText(/your answer/i)).toBeInTheDocument();
  });

  it('renders the answer textarea', () => {
    render(<AnswerForm />);
    expect(screen.getByPlaceholderText(/write your answer here.../i)).toBeInTheDocument();
  });

  it('renders the Post Answer button', () => {
    render(<AnswerForm />);
    expect(screen.getByRole('button', { name: /post answer/i })).toBeInTheDocument();
  });

  it('allows typing in textarea', async () => {
    render(<AnswerForm />);
    const textarea = screen.getByPlaceholderText(/write your answer here.../i);

    await userEvent.type(textarea, 'This is a test answer');
    expect(textarea).toHaveValue('This is a test answer');
  });

  it('shows alert when form is submitted with text', async () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    render(<AnswerForm />);

    const textarea = screen.getByPlaceholderText(/write your answer here.../i);
    const submitButton = screen.getByRole('button', { name: /post answer/i });

    await userEvent.type(textarea, 'A valid answer');
    await userEvent.click(submitButton);

    expect(alertSpy).toHaveBeenCalledWith('Answer submitted!');
    alertSpy.mockRestore();
  });

  it('shows alert when form is submitted with empty textarea', async () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    render(<AnswerForm />);

    const submitButton = screen.getByRole('button', { name: /post answer/i });
    await userEvent.click(submitButton);

    expect(alertSpy).toHaveBeenCalledWith('Answer cannot be empty!');
    alertSpy.mockRestore();
  });

  it('has correct number of textarea rows', () => {
    render(<AnswerForm />);
    const textarea = screen.getByPlaceholderText(/write your answer here.../i);
    expect(textarea).toHaveAttribute('rows', '8');
  });

  it('clears textarea after successful submission', async () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    render(<AnswerForm />);

    const textarea = screen.getByPlaceholderText(/write your answer here.../i);
    await userEvent.type(textarea, 'A valid answer');
    await userEvent.click(screen.getByRole('button', { name: /post answer/i }));

    expect(textarea).toHaveValue('');
    alertSpy.mockRestore();
  });
});
