import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import QuestionContent from '../../../src/components/Question/QuestionContent';

describe('QuestionContent Component', () => {
  const mockQuestion = {
    _id: 'q1',
    title: 'How do I center a div using CSS Flexbox?',
    description: 'I am trying to center a div both vertically and horizontally.',
    tags: [{ name: 'CSS' }, { name: 'HTML' }],
    voteCount: 23,
    author: { _id: 'u1', name: 'user123' },
    createdAt: '2023-10-01T12:00:00Z',
  };

  it('renders the question title', () => {
    render(<QuestionContent question={mockQuestion} />);
    expect(screen.getByText('How do I center a div using CSS Flexbox?')).toBeInTheDocument();
  });

  it('renders the question description', () => {
    render(<QuestionContent question={mockQuestion} />);
    expect(screen.getByText('I am trying to center a div both vertically and horizontally.')).toBeInTheDocument();
  });

  it('renders the vote count', () => {
    render(<QuestionContent question={mockQuestion} />);
    expect(screen.getAllByText('23').length).toBeGreaterThanOrEqual(1);
  });

  it('renders the author name', () => {
    render(<QuestionContent question={mockQuestion} />);
    expect(screen.getByText('user123')).toBeInTheDocument();
  });

  it('renders the tags', () => {
    render(<QuestionContent question={mockQuestion} />);
    expect(screen.getByText('CSS')).toBeInTheDocument();
    expect(screen.getByText('HTML')).toBeInTheDocument();
  });

  it('shows alert when upvote button is clicked', async () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    const { container } = render(<QuestionContent question={mockQuestion} />);

    await userEvent.click(container.querySelector('.vb-btn-up'));
    expect(alertSpy).toHaveBeenCalledWith('Upvoted!');
    alertSpy.mockRestore();
  });

  it('shows alert when downvote button is clicked', async () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    const { container } = render(<QuestionContent question={mockQuestion} />);

    await userEvent.click(container.querySelector('.vb-btn-down'));
    expect(alertSpy).toHaveBeenCalledWith('Downvoted!');
    alertSpy.mockRestore();
  });

  it('renders "votes" label for vote count', () => {
    render(<QuestionContent question={mockQuestion} />);
    expect(screen.getByText(/votes/i)).toBeInTheDocument();
  });
});
