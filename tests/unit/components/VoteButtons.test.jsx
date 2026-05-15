import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import VoteButtons from '../../../src/components/Shared/VoteButtons';

describe('VoteButtons Component', () => {
  it('displays the vote count', () => {
    render(<VoteButtons voteCount={5} onUpvote={vi.fn()} onDownvote={vi.fn()} />);
    expect(screen.getByText('5')).toBeInTheDocument();
  });

  it('displays negative vote count', () => {
    render(<VoteButtons voteCount={-3} onUpvote={vi.fn()} onDownvote={vi.fn()} />);
    expect(screen.getByText('-3')).toBeInTheDocument();
  });

  it('displays zero vote count', () => {
    render(<VoteButtons voteCount={0} onUpvote={vi.fn()} onDownvote={vi.fn()} />);
    expect(screen.getByText('0')).toBeInTheDocument();
  });

  it('renders upvote and downvote buttons', () => {
    const { container } = render(<VoteButtons voteCount={5} onUpvote={vi.fn()} onDownvote={vi.fn()} />);
    expect(container.querySelector('.vb-btn-up')).toBeInTheDocument();
    expect(container.querySelector('.vb-btn-down')).toBeInTheDocument();
  });

  it('calls onUpvote when upvote button is clicked', async () => {
    const mockUpvote = vi.fn();
    const { container } = render(<VoteButtons voteCount={5} onUpvote={mockUpvote} onDownvote={vi.fn()} />);

    await userEvent.click(container.querySelector('.vb-btn-up'));
    expect(mockUpvote).toHaveBeenCalled();
  });

  it('calls onDownvote when downvote button is clicked', async () => {
    const mockDownvote = vi.fn();
    const { container } = render(<VoteButtons voteCount={5} onUpvote={vi.fn()} onDownvote={mockDownvote} />);

    await userEvent.click(container.querySelector('.vb-btn-down'));
    expect(mockDownvote).toHaveBeenCalled();
  });

  it('renders count with vb-count class', () => {
    const { container } = render(<VoteButtons voteCount={7} onUpvote={vi.fn()} onDownvote={vi.fn()} />);
    expect(container.querySelector('.vb-count')).toBeInTheDocument();
    expect(container.querySelector('.vb-count')).toHaveTextContent('7');
  });

  it('renders with outline variant classes', () => {
    const { container } = render(
      <VoteButtons voteCount={5} onUpvote={vi.fn()} onDownvote={vi.fn()} variant="outline" size="lg" />
    );
    expect(container.querySelector('.vb-btn-outline')).toBeInTheDocument();
  });
});
