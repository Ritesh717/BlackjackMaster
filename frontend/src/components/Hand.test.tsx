import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Hand } from '../components/Hand';
import { Hand as HandType } from 'shared';

describe('Hand Component', () => {
  it('renders all cards in hand', () => {
    const hand: HandType = {
      cards: [
        { suit: 'spades', rank: 'A', value: 11 },
        { suit: 'hearts', rank: 'K', value: 10 }
      ],
      bet: 10, isDoubled: false, isSurrendered: false, isSplit: false
    };

    render(<Hand hand={hand} />);
    expect(screen.getAllByText('A').length).toBeGreaterThan(0);
    expect(screen.getAllByText('K').length).toBeGreaterThan(0);
  });

  it('displays correct total value', () => {
    const hand: HandType = {
      cards: [
        { suit: 'spades', rank: '5', value: 5 },
        { suit: 'hearts', rank: '5', value: 5 }
      ],
      bet: 10, isDoubled: false, isSurrendered: false, isSplit: false
    };

    render(<Hand hand={hand} />);
    // Total 10
    expect(screen.getByText('10')).toBeInTheDocument();
  });

  it('displays Blackjack label', () => {
    const hand: HandType = {
      cards: [
        { suit: 'spades', rank: 'A', value: 11 },
        { suit: 'hearts', rank: 'K', value: 10 }
      ],
      bet: 10, isDoubled: false, isSurrendered: false, isSplit: false
    };

    render(<Hand hand={hand} />);
    expect(screen.getByText('BJ')).toBeInTheDocument();
  });

  it('shows bet amount for player', () => {
    const hand: HandType = {
      cards: [{ suit: 'spades', rank: 'A', value: 11 }],
      bet: 50, isDoubled: false, isSurrendered: false, isSplit: false
    };

    render(<Hand hand={hand} isDealer={false} />);
    expect(screen.getByText('$50')).toBeInTheDocument();
  });

  it('hides bet amount for dealer', () => {
    const hand: HandType = {
      cards: [{ suit: 'spades', rank: 'A', value: 11 }],
      bet: 50, isDoubled: false, isSurrendered: false, isSplit: false
    };

    render(<Hand hand={hand} isDealer={true} />);
    expect(screen.queryByText('$50')).not.toBeInTheDocument();
  });
});
