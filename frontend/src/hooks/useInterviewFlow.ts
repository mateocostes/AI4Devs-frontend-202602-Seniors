import { useState, useEffect } from 'react';
import { getInterviewFlow, InterviewFlowResponse } from '../services/positionService';

interface UseInterviewFlowResult {
  data: InterviewFlowResponse | null;
  loading: boolean;
  error: string | null;
}

export const useInterviewFlow = (positionId: string): UseInterviewFlowResult => {
  const [data, setData] = useState<InterviewFlowResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchFlow = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await getInterviewFlow(positionId, controller.signal);
        setData(result);
      } catch (err: unknown) {
        if (err instanceof Error && err.name !== 'CanceledError') {
          setError('No se pudo cargar el flujo de entrevistas.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchFlow();
    return () => controller.abort();
  }, [positionId]);

  return { data, loading, error };
};
