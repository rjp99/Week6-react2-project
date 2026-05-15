import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import QuestionDetail from '../../../src/pages/Question/QuestionDetail';

beforeEach(() => {
  vi.clearAllMocks();
  vi.spyOn(window, 'alert').mockImplementation(() => {});
});

describe('QuestionDetail Component', () => {
  // q1 exists in data/questions.js
  const validId = 'q1';

  it('renders question title for a valid id', () => {
    render(<QuestionDetail id={validId} />);
    expect(screen.getByText(/How do I center a div using CSS Flexbox?/i)).toBeInTheDocument();
  });

  it('renders question description for a valid id', () => {
    render(<QuestionDetail id={validId} />);
    expect(screen.getByText(/I'm trying to center a div/i)).toBeInTheDocument();
  });

  it('renders the AnswerForm ("Your Answer" section)', () => {
    render(<QuestionDetail id={validId} />);
    expect(screen.getByText(/Your Answer/i)).toBeInTheDocument();
  });

  it('renders the Post Answer button', () => {
    render(<QuestionDetail id={validId} />);
    expect(screen.getByRole('button', { name: /post answer/i })).toBeInTheDocument();
  });

  it('renders the AnswerList with answer count', () => {
    render(<QuestionDetail id={validId} />);
    expect(screen.getByRole('heading', { name: /\d+ Answers?/i })).toBeInTheDocument();
  });

  it('shows "Question not found" for an invalid id', () => {
    render(<QuestionDetail id="non-existent-id" />);
    expect(screen.getByText(/Question not found/i)).toBeInTheDocument();
  });

  it('shows alert when upvote is clicked on the question', async () => {
    const { container } = render(<QuestionDetail id={validId} />);

    await userEvent.click(container.querySelector('.vb-btn-up'));
    expect(window.alert).toHaveBeenCalledWith('Upvoted!');
  });

  it('shows alert when downvote is clicked on the question', async () => {
    const { container } = render(<QuestionDetail id={validId} />);

    await userEvent.click(container.querySelector('.vb-btn-down'));
    expect(window.alert).toHaveBeenCalledWith('Downvoted!');
  });

  it('shows alert when Post Answer is submitted with empty text', async () => {
    render(<QuestionDetail id={validId} />);

    await userEvent.click(screen.getByRole('button', { name: /post answer/i }));
    expect(window.alert).toHaveBeenCalledWith('Answer cannot be empty!');
  });

  it('shows alert when Post Answer is submitted with text', async () => {
    render(<QuestionDetail id={validId} />);

    const textarea = screen.getByPlaceholderText(/write your answer here.../i);
    await userEvent.type(textarea, 'This is my answer');
    await userEvent.click(screen.getByRole('button', { name: /post answer/i }));

    expect(window.alert).toHaveBeenCalledWith('Answer submitted!');
  });
});
