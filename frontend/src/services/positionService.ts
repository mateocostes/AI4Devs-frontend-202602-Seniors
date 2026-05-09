import axios from 'axios';

const BASE_URL = 'http://localhost:3010';

export interface InterviewStep {
  id: number;
  interviewFlowId: number;
  interviewTypeId: number;
  name: string;
  orderIndex: number;
}

export interface InterviewFlow {
  id: number;
  description: string;
  interviewSteps: InterviewStep[];
}

export interface InterviewFlowResponse {
  positionName: string;
  interviewFlow: InterviewFlow;
}

export interface Candidate {
  fullName: string;
  currentInterviewStep: string;
  averageScore: number;
  id?: number;           // candidateId — se usa como :id en la URL del PUT
  applicationId?: number; // applicationId — se manda en el body del PUT
}

export const getInterviewFlow = async (
  positionId: string,
  signal?: AbortSignal,
): Promise<InterviewFlowResponse> => {
  const response = await axios.get<{ interviewFlow: InterviewFlowResponse }>(
    `${BASE_URL}/position/${positionId}/interviewflow`,
    { signal },
  );
  return response.data.interviewFlow;
};

export const getCandidates = async (
  positionId: string,
  signal?: AbortSignal,
): Promise<Candidate[]> => {
  const response = await axios.get<Candidate[]>(
    `${BASE_URL}/position/${positionId}/candidates`,
    { signal },
  );
  return response.data;
};

export const updateCandidateStage = async (
  candidateId: number,
  applicationId: number,
  interviewStepId: number,
): Promise<void> => {
  await axios.put(`${BASE_URL}/candidates/${candidateId}`, {
    applicationId: String(applicationId),
    currentInterviewStep: String(interviewStepId),
  });
};
