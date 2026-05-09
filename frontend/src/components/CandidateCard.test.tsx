import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import CandidateCard from './CandidateCard';

jest.mock('@dnd-kit/core', () => ({
  useDraggable: () => ({
    attributes: { role: 'button', tabIndex: 0 },
    listeners: {},
    setNodeRef: jest.fn(),
    transform: null,
    isDragging: false,
  }),
}));

jest.mock('@dnd-kit/utilities', () => ({
  CSS: { Translate: { toString: () => '' } },
}));

describe('CandidateCard', () => {
  it('should_render_candidate_full_name', () => {
    // ARRANGE
    render(<CandidateCard id="jane-smith" fullName="Jane Smith" averageScore={4} />);

    // ASSERT
    expect(screen.getByText('Jane Smith')).toBeInTheDocument();
  });

  it('should_render_average_score', () => {
    // ARRANGE
    render(<CandidateCard id="jane-smith" fullName="Jane Smith" averageScore={4} />);

    // ASSERT
    expect(screen.getByText('4')).toBeInTheDocument();
  });

  it('should_render_score_zero_explicitly', () => {
    // ARRANGE — puntuación 0 debe mostrarse, no ocultarse
    render(<CandidateCard id="carlos" fullName="Carlos García" averageScore={0} />);

    // ASSERT
    expect(screen.getByText('0')).toBeInTheDocument();
  });

  it('should_have_accessible_aria_label_with_name_and_score', () => {
    // ARRANGE
    render(<CandidateCard id="john-doe" fullName="John Doe" averageScore={5} />);

    // ASSERT
    expect(screen.getByLabelText(/John Doe, puntuación 5/i)).toBeInTheDocument();
  });
});
