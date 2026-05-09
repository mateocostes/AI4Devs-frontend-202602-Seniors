import React from 'react';
import { useDroppable } from '@dnd-kit/core';

interface KanbanColumnProps {
  id: string;
  name: string;
  children: React.ReactNode;
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({ id, name, children }) => {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div className="d-flex flex-column" style={{ minWidth: '220px', flex: '1 1 220px' }}>
      <div className="bg-secondary text-white text-center py-2 px-3 rounded-top fw-semibold">
        {name}
      </div>
      <div
        ref={setNodeRef}
        role="list"
        aria-label={`Columna ${name}`}
        className={`flex-grow-1 p-2 rounded-bottom border border-top-0 d-flex flex-column gap-2 ${
          isOver ? 'bg-light border-primary' : 'bg-white'
        }`}
        style={{ minHeight: '200px', transition: 'background-color 0.15s' }}
      >
        {children}
      </div>
    </div>
  );
};

export default KanbanColumn;
