import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Card } from '../components/Card';
import { Card as CardType } from 'shared';

describe('Card Component', () => {
  const aceOfSpades: CardType = { suit: 'spades', rank: 'A', value: 11 };
  const tenOfHearts: CardType = { suit: 'hearts', rank: '10', value: 10 };

  it('renders rank and suit correctly', () => {
    render(<Card card={aceOfSpades} />);
    // Should show 'A' and spade symbol multiple times (top-left, bottom-right)
    expect(screen.getAllByText('A').length).toBeGreaterThan(0);
    expect(screen.getAllByText('♠').length).toBeGreaterThan(0);
  });

  it('renders red color for hearts', () => {
    render(<Card card={tenOfHearts} />);
    const rankElements = screen.getAllByText('10');
    // Check the first one (top-left)
    expect(rankElements[0]).toHaveClass('text-red-600');
  });

  it('renders black color for spades', () => {
    render(<Card card={aceOfSpades} />);
    const rankElements = screen.getAllByText('A');
    expect(rankElements[0]).toHaveClass('text-black');
  });

  it('renders hidden card back', () => {
    render(<Card card={aceOfSpades} hidden={true} />);
    expect(screen.queryByText('A')).not.toBeInTheDocument();
    expect(screen.getByText('BM')).toBeInTheDocument(); // Logo on back
  });
});
