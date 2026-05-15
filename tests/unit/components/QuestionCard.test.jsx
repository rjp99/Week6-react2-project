import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import QuestionCard from '../../../src/components/Question/QuestionCard';

describe('QuestionCard Component', () => {
  const mockQuestion = {
    _id: 'q1',
    title: 'How do I center a div?',
    description: 'I am trying to center a div using Flexbox.',
    tags: [{ name: 'CSS' }, { name: 'HTML' }],
    voteCount: 10,
    answerCount: 3,
    author: { _id: 'u1', name: 'user123' },
    createdAt: '2023-10-01T12:00:00Z',
  };

  it('renders the question title', () => {
    render(<QuestionCard question={mockQuestion} />);
    expect(screen.getByText('How do I center a div?')).toBeInTheDocument();
  });

  it('renders the question description', () => {
    render(<QuestionCard question={mockQuestion} />);
    expect(screen.getByText('I am trying to center a div using Flexbox.')).toBeInTheDocument();
  });

  it('renders the author name', () => {
    render(<QuestionCard question={mockQuestion} />);
    expect(screen.getByText('user123')).toBeInTheDocument();
  });

  it('renders the tags', () => {
    render(<QuestionCard question={mockQuestion} />);
    expect(screen.getByText('CSS')).toBeInTheDocument();
    expect(screen.getByText('HTML')).toBeInTheDocument();
  });

  it('renders the vote count', () => {
    render(<QuestionCard question={mockQuestion} />);
    expect(screen.getByText('10')).toBeInTheDocument();
  });

  it('renders the answer count', () => {
    render(<QuestionCard question={mockQuestion} />);
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('shows alert when upvote button is clicked', async () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    const { container } = render(<QuestionCard question={mockQuestion} />);

    await userEvent.click(container.querySelector('.vb-btn-up'));
    expect(alertSpy).toHaveBeenCalledWith('Upvoted!');
    alertSpy.mockRestore();
  });

  it('shows alert when downvote button is clicked', async () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    const { container } = render(<QuestionCard question={mockQuestion} />);

    await userEvent.click(container.querySelector('.vb-btn-down'));
    expect(alertSpy).toHaveBeenCalledWith('Downvoted!');
    alertSpy.mockRestore();
  });

  it('returns null when question is null', () => {
    const { container } = render(<QuestionCard question={null} />);
    expect(container.firstChild).toBeNull();
  });

  it('returns null when question has no _id', () => {
    const { container } = render(<QuestionCard question={{ title: 'No ID question' }} />);
    expect(container.firstChild).toBeNull();
  });

  it('shows "Anonymous" when author name is missing', () => {
    const questionWithoutAuthor = { ...mockQuestion, author: {} };
    render(<QuestionCard question={questionWithoutAuthor} />);
    expect(screen.getByText('Anonymous')).toBeInTheDocument();
  });
});
