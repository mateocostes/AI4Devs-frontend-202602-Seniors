import { useState, useEffect } from 'react';
import { getCandidates, Candidate } from '../services/positionService';

interface UseCandidatesResult {
  candidates: Candidate[];
  loading: boolean;
  error: string | null;
  setCandidates: React.Dispatch<React.SetStateAction<Candidate[]>>;
}

export const useCandidates = (positionId: string): UseCandidatesResult => {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchCandidates = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await getCandidates(positionId, controller.signal);
        setCandidates(result);
      } catch (err: unknown) {
        if (err instanceof Error && err.name !== 'CanceledError') {
          setError('No se pudieron cargar los candidatos.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchCandidates();
    return () => controller.abort();
  }, [positionId]);

  return { candidates, loading, error, setCandidates };
};
