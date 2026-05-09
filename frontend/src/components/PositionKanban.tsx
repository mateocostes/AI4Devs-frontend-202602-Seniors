import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DndContext, DragEndEvent, closestCenter } from '@dnd-kit/core';
import { Alert, Spinner, Container } from 'react-bootstrap';
import { ArrowLeft } from 'react-bootstrap-icons';

import { useInterviewFlow } from '../hooks/useInterviewFlow';
import { useCandidates } from '../hooks/useCandidates';
import { updateCandidateStage, Candidate, InterviewStep } from '../services/positionService';
import KanbanColumn from './KanbanColumn';
import CandidateCard from './CandidateCard';

const PositionKanban: React.FC = () => {
  const { id: positionId = '' } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: flowData, loading: flowLoading, error: flowError } = useInterviewFlow(positionId);
  const { candidates, loading: candidatesLoading, error: candidatesError, setCandidates } =
    useCandidates(positionId);

  const [stageUpdateError, setStageUpdateError] = useState<string | null>(null);

  const getCandidatesForStep = (stepName: string): Candidate[] =>
    candidates.filter((c) => c.currentInterviewStep === stepName);

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const draggedFullName = String(active.id);
    const targetStepName = String(over.id);

    const dragged = candidates.find((c) => c.fullName === draggedFullName);
    if (!dragged || dragged.currentInterviewStep === targetStepName) return;

    const targetStep = flowData?.interviewFlow.interviewSteps.find(
      (s: InterviewStep) => s.name === targetStepName,
    );
    if (!targetStep) return;

    // Optimistic update
    const previousCandidates = candidates;
    setCandidates((prev) =>
      prev.map((c) =>
        c.fullName === draggedFullName ? { ...c, currentInterviewStep: targetStepName } : c,
      ),
    );
    setStageUpdateError(null);

    try {
      const candidateId = dragged.id ?? 0;
      const appId = dragged.applicationId ?? 0;
      await updateCandidateStage(candidateId, appId, targetStep.id);
    } catch {
      // Rollback on error
      setCandidates(previousCandidates);
      setStageUpdateError(
        `No se pudo actualizar la fase de ${dragged.fullName}. Inténtalo de nuevo.`,
      );
    }
  };

  if (flowLoading || candidatesLoading) {
    return (
      <Container className="d-flex justify-content-center align-items-center mt-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Cargando...</span>
        </Spinner>
      </Container>
    );
  }

  if (flowError) {
    return (
      <Container className="mt-4">
        <Alert variant="danger" role="alert">
          {flowError}
        </Alert>
      </Container>
    );
  }

  const steps: InterviewStep[] =
    flowData?.interviewFlow.interviewSteps
      .slice()
      .sort((a, b) => a.orderIndex - b.orderIndex) ?? [];

  return (
    <Container fluid className="mt-4 px-4">
      <div className="d-flex align-items-center mb-4 gap-2">
        <button
          className="btn btn-link p-0 text-dark"
          onClick={() => navigate('/positions')}
          aria-label="Volver al listado de posiciones"
        >
          <ArrowLeft size={24} />
        </button>
        <h2 className="mb-0">{flowData?.positionName}</h2>
      </div>

      {candidatesError && (
        <Alert variant="warning" role="alert" className="mb-3">
          {candidatesError}
        </Alert>
      )}

      {stageUpdateError && (
        <Alert variant="danger" role="alert" className="mb-3" dismissible onClose={() => setStageUpdateError(null)}>
          {stageUpdateError}
        </Alert>
      )}

      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <div
          className="d-flex gap-3 overflow-auto pb-3"
          style={{ alignItems: 'flex-start' }}
        >
          {steps.map((step) => (
            <KanbanColumn key={step.id} id={step.name} name={step.name}>
              {getCandidatesForStep(step.name).map((candidate) => (
                <CandidateCard
                  key={candidate.fullName}
                  id={candidate.fullName}
                  fullName={candidate.fullName}
                  averageScore={candidate.averageScore}
                />
              ))}
            </KanbanColumn>
          ))}
        </div>
      </DndContext>
    </Container>
  );
};

export default PositionKanban;
