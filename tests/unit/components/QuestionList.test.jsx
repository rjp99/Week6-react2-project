import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import QuestionList from '../../../src/components/Question/QuestionList';

describe('QuestionList Component', () => {
  const mockQuestions = [
    {
      _id: 'q1',
      title: 'First Question',
      description: 'Description of first question',
      tags: [{ name: 'CSS' }],
      voteCount: 5,
      author: { _id: 'u1', name: 'Alice' },
      createdAt: '2023-10-01T12:00:00Z',
    },
    {
      _id: 'q2',
      title: 'Second Question',
      description: 'Description of second question',
      tags: [{ name: 'React' }],
      voteCount: 3,
      author: { _id: 'u2', name: 'Bob' },
      createdAt: '2023-10-02T12:00:00Z',
    },
  ];

  it('renders all question titles', () => {
    render(<QuestionList questions={mockQuestions} loading={false} />);
    expect(screen.getByText('First Question')).toBeInTheDocument();
    expect(screen.getByText('Second Question')).toBeInTheDocument();
  });

  it('renders question descriptions', () => {
    render(<QuestionList questions={mockQuestions} loading={false} />);
    expect(screen.getByText('Description of first question')).toBeInTheDocument();
    expect(screen.getByText('Description of second question')).toBeInTheDocument();
  });

  it('shows "No questions found" when no questions provided', () => {
    render(<QuestionList questions={[]} loading={false} />);
    expect(screen.getByText(/No questions found/i)).toBeInTheDocument();
  });

  it('shows loading spinner when loading is true', () => {
    render(<QuestionList questions={[]} loading={true} />);
    expect(screen.getByText(/Loading questions.../i)).toBeInTheDocument();
  });

  it('renders vote counts for all questions', () => {
    render(<QuestionList questions={mockQuestions} loading={false} />);
    expect(screen.getByText('5')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('renders author names', () => {
    render(<QuestionList questions={mockQuestions} loading={false} />);
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByText('Bob')).toBeInTheDocument();
  });

  it('renders upvote and downvote buttons for each question', () => {
    const { container } = render(<QuestionList questions={mockQuestions} loading={false} />);
    const upvoteButtons = container.querySelectorAll('.vb-btn-up');
    const downvoteButtons = container.querySelectorAll('.vb-btn-down');

    expect(upvoteButtons).toHaveLength(2);
    expect(downvoteButtons).toHaveLength(2);
  });

  it('shows "Be the first to ask!" when no questions found', () => {
    render(<QuestionList questions={[]} loading={false} />);
    expect(screen.getByText(/Be the first to ask!/i)).toBeInTheDocument();
  });
});
