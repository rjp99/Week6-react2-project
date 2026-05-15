import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import AnswerList from '../../../src/components/Answer/AnswerList';

describe('AnswerList Component', () => {
  const mockAnswers = [
    {
      _id: 'a1',
      answerText: 'This is the first answer',
      author: { _id: 'u1', name: 'cssGuru' },
      voteCount: 5,
      createdAt: '2023-10-01T12:00:00Z',
    },
    {
      _id: 'a2',
      answerText: 'This is the second answer',
      author: { _id: 'u2', name: 'jsPro' },
      voteCount: 3,
      createdAt: '2023-10-02T12:00:00Z',
    },
  ];

  it('renders all answers', () => {
    render(<AnswerList answers={mockAnswers} />);
    expect(screen.getByText('This is the first answer')).toBeInTheDocument();
    expect(screen.getByText('This is the second answer')).toBeInTheDocument();
  });

  it('renders answer authors', () => {
    render(<AnswerList answers={mockAnswers} />);
    expect(screen.getByText('cssGuru')).toBeInTheDocument();
    expect(screen.getByText('jsPro')).toBeInTheDocument();
  });

  it('renders answer vote counts', () => {
    render(<AnswerList answers={mockAnswers} />);
    expect(screen.getByText('5')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('renders correct answer count in title', () => {
    render(<AnswerList answers={mockAnswers} />);
    expect(screen.getByText(/2 Answers/i)).toBeInTheDocument();
  });

  it('renders singular "Answer" for one answer', () => {
    render(<AnswerList answers={[mockAnswers[0]]} />);
    expect(screen.getByText(/1 Answer/)).toBeInTheDocument();
  });

  it('shows "No answers yet" when no answers provided', () => {
    render(<AnswerList answers={[]} />);
    expect(screen.getByText(/No answers yet/i)).toBeInTheDocument();
  });

  it('renders upvote and downvote buttons for each answer', () => {
    const { container } = render(<AnswerList answers={mockAnswers} />);
    const upvoteButtons = container.querySelectorAll('.vb-btn-up');
    const downvoteButtons = container.querySelectorAll('.vb-btn-down');

    expect(upvoteButtons).toHaveLength(2);
    expect(downvoteButtons).toHaveLength(2);
  });

  it('shows alert when upvote button is clicked', async () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    const { container } = render(<AnswerList answers={mockAnswers} />);

    const upvoteButtons = container.querySelectorAll('.vb-btn-up');
    await userEvent.click(upvoteButtons[0]);

    expect(alertSpy).toHaveBeenCalledWith('Upvoted!');
    alertSpy.mockRestore();
  });

  it('shows alert when downvote button is clicked', async () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    const { container } = render(<AnswerList answers={mockAnswers} />);

    const downvoteButtons = container.querySelectorAll('.vb-btn-down');
    await userEvent.click(downvoteButtons[0]);

    expect(alertSpy).toHaveBeenCalledWith('Downvoted!');
    alertSpy.mockRestore();
  });

  it('renders empty list when answers is undefined', () => {
    render(<AnswerList answers={undefined} />);
    expect(screen.getByText(/0 Answers/i)).toBeInTheDocument();
  });
});
