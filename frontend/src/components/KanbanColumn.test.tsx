import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import KanbanColumn from './KanbanColumn';

jest.mock('@dnd-kit/core', () => ({
  useDroppable: () => ({ setNodeRef: jest.fn(), isOver: false }),
}));

describe('KanbanColumn', () => {
  it('should_render_column_name_as_header', () => {
    // ARRANGE
    render(<KanbanColumn id="step-1" name="Initial Screening">{null}</KanbanColumn>);

    // ASSERT
    expect(screen.getByText('Initial Screening')).toBeInTheDocument();
  });

  it('should_render_children_inside_droppable_area', () => {
    // ARRANGE
    render(
      <KanbanColumn id="step-1" name="Technical Interview">
        <div data-testid="child-card">Tarjeta</div>
      </KanbanColumn>,
    );

    // ASSERT
    expect(screen.getByTestId('child-card')).toBeInTheDocument();
  });

  it('should_have_accessible_region_with_aria_label', () => {
    // ARRANGE
    render(<KanbanColumn id="step-1" name="Manager Interview">{null}</KanbanColumn>);

    // ASSERT
    expect(screen.getByRole('list', { name: /Manager Interview/i })).toBeInTheDocument();
  });
});
