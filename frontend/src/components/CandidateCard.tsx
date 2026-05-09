import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';

interface CandidateCardProps {
  id: string;
  fullName: string;
  averageScore: number;
}

const CandidateCard: React.FC<CandidateCardProps> = ({ id, fullName, averageScore }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id });

  const style: React.CSSProperties = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.5 : 1,
    cursor: isDragging ? 'grabbing' : 'grab',
    touchAction: 'none',
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      aria-label={`${fullName}, puntuación ${averageScore}`}
      className="card shadow-sm p-2"
      {...listeners}
      {...attributes}
    >
      <p className="mb-1 fw-semibold">{fullName}</p>
      <p className="mb-0 text-muted small">
        Puntuación media:{' '}
        <span className="fw-bold text-dark">{averageScore}</span>
      </p>
    </div>
  );
};

export default CandidateCard;
