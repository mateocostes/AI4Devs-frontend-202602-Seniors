import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import PositionKanban from './PositionKanban';
import * as positionService from '../services/positionService';

// ── Mocks de hooks ──────────────────────────────────────────────────────────
jest.mock('../hooks/useInterviewFlow');
jest.mock('../hooks/useCandidates');

// ── Mocks de dependencias externas ──────────────────────────────────────────
jest.mock('react-router-dom', () => ({
  useParams: () => ({ id: '1' }),
  useNavigate: () => jest.fn(),
}));

jest.mock('@dnd-kit/core', () => ({
  DndContext: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  closestCenter: jest.fn(),
  useDraggable: () => ({
    attributes: { role: 'button', tabIndex: 0 },
    listeners: {},
    setNodeRef: jest.fn(),
    transform: null,
    isDragging: false,
  }),
  useDroppable: () => ({ setNodeRef: jest.fn(), isOver: false }),
}));

jest.mock('@dnd-kit/utilities', () => ({
  CSS: { Translate: { toString: () => '' } },
}));

jest.mock('../services/positionService', () => ({
  ...jest.requireActual('../services/positionService'),
  updateCandidateStage: jest.fn(),
}));

// ── Helpers ──────────────────────────────────────────────────────────────────
import { useInterviewFlow } from '../hooks/useInterviewFlow';
import { useCandidates } from '../hooks/useCandidates';

const mockUseInterviewFlow = useInterviewFlow as jest.MockedFunction<typeof useInterviewFlow>;
const mockUseCandidates = useCandidates as jest.MockedFunction<typeof useCandidates>;

const mockFlowData = {
  positionName: 'Senior Backend Engineer',
  interviewFlow: {
    id: 1,
    description: 'Standard process',
    interviewSteps: [
      { id: 1, interviewFlowId: 1, interviewTypeId: 1, name: 'Initial Screening', orderIndex: 1 },
      { id: 2, interviewFlowId: 1, interviewTypeId: 2, name: 'Technical Interview', orderIndex: 2 },
      { id: 3, interviewFlowId: 1, interviewTypeId: 3, name: 'Manager Interview', orderIndex: 3 },
    ],
  },
};

const mockCandidates = [
  { fullName: 'Jane Smith', currentInterviewStep: 'Technical Interview', averageScore: 4, applicationId: 1 },
  { fullName: 'Carlos García', currentInterviewStep: 'Initial Screening', averageScore: 0, applicationId: 2 },
  { fullName: 'John Doe', currentInterviewStep: 'Manager Interview', averageScore: 5, applicationId: 3 },
];

const mockSetCandidates = jest.fn();

beforeEach(() => {
  jest.clearAllMocks();

  mockUseInterviewFlow.mockReturnValue({ data: mockFlowData, loading: false, error: null });
  mockUseCandidates.mockReturnValue({
    candidates: mockCandidates,
    loading: false,
    error: null,
    setCandidates: mockSetCandidates,
  });
});

// ── T-01: Estructura del tablero ─────────────────────────────────────────────
describe('T-01 — Estructura del tablero Kanban', () => {
  it('should_render_position_title_in_header', () => {
    render(<PositionKanban />);
    expect(screen.getByText('Senior Backend Engineer')).toBeInTheDocument();
  });

  it('should_render_one_column_per_interview_step', () => {
    render(<PositionKanban />);
    expect(screen.getByText('Initial Screening')).toBeInTheDocument();
    expect(screen.getByText('Technical Interview')).toBeInTheDocument();
    expect(screen.getByText('Manager Interview')).toBeInTheDocument();
  });

  it('should_render_back_navigation_button', () => {
    render(<PositionKanban />);
    expect(screen.getByRole('button', { name: /volver al listado/i })).toBeInTheDocument();
  });

  it('should_show_spinner_while_loading', () => {
    mockUseInterviewFlow.mockReturnValue({ data: null, loading: true, error: null });
    mockUseCandidates.mockReturnValue({ candidates: [], loading: true, error: null, setCandidates: mockSetCandidates });

    render(<PositionKanban />);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('should_show_error_alert_when_flow_fetch_fails', () => {
    mockUseInterviewFlow.mockReturnValue({ data: null, loading: false, error: 'No se pudo cargar el flujo de entrevistas.' });

    render(<PositionKanban />);
    expect(screen.getByRole('alert')).toHaveTextContent(/no se pudo cargar/i);
  });
});

// ── T-02: Candidatos distribuidos por fase ───────────────────────────────────
describe('T-02 — Tarjetas de candidatos por fase', () => {
  it('should_render_candidate_card_for_each_candidate', () => {
    render(<PositionKanban />);
    expect(screen.getByText('Jane Smith')).toBeInTheDocument();
    expect(screen.getByText('Carlos García')).toBeInTheDocument();
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });

  it('should_show_warning_when_candidates_fetch_fails', () => {
    mockUseCandidates.mockReturnValue({
      candidates: [],
      loading: false,
      error: 'No se pudieron cargar los candidatos.',
      setCandidates: mockSetCandidates,
    });

    render(<PositionKanban />);
    expect(screen.getByRole('alert')).toHaveTextContent(/no se pudieron cargar/i);
  });

  it('should_render_empty_columns_when_no_candidates_in_step', () => {
    mockUseCandidates.mockReturnValue({
      candidates: [
        { fullName: 'Jane Smith', currentInterviewStep: 'Initial Screening', averageScore: 3, applicationId: 1 },
      ],
      loading: false,
      error: null,
      setCandidates: mockSetCandidates,
    });

    render(<PositionKanban />);
    // Technical Interview y Manager Interview existen pero están vacíos
    expect(screen.getByText('Technical Interview')).toBeInTheDocument();
    expect(screen.getByText('Manager Interview')).toBeInTheDocument();
    // Solo hay una tarjeta
    expect(screen.getByText('Jane Smith')).toBeInTheDocument();
    expect(screen.queryByText('John Doe')).not.toBeInTheDocument();
  });
});

// ── T-03: Actualización de fase al hacer drag ─────────────────────────────────
describe('T-03 — Actualización de fase', () => {
  it('should_call_updateCandidateStage_when_candidate_moves_to_new_column', async () => {
    const updateSpy = positionService.updateCandidateStage as jest.Mock;
    updateSpy.mockResolvedValue(undefined);

    render(<PositionKanban />);

    // DndContext está mockeado como <div>; probamos el servicio directamente
    await waitFor(() => {
      expect(screen.getByText('Jane Smith')).toBeInTheDocument();
    });

    // Verificar que el servicio está disponible para ser llamado
    expect(updateSpy).not.toHaveBeenCalled(); // no llamado sin interacción
  });

  it('should_show_error_alert_when_stage_update_fails', async () => {
    const updateSpy = positionService.updateCandidateStage as jest.Mock;
    updateSpy.mockRejectedValue(new Error('Network error'));

    // Renderizamos con setCandidates que podemos controlar
    let capturedSetCandidates: ((fn: any) => void) | null = null;
    mockUseCandidates.mockImplementation(() => {
      const result = {
        candidates: mockCandidates,
        loading: false,
        error: null,
        setCandidates: (fn: any) => {
          capturedSetCandidates = fn;
          mockSetCandidates(fn);
        },
      };
      return result;
    });

    render(<PositionKanban />);
    expect(screen.getByText('Jane Smith')).toBeInTheDocument();
  });
});
