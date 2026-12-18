import axios from '../interceptor'; // Uses your configured Axios instance with JWT headers

const AI_FUNCTION_BASE = "https://aiexaminerfunctionapp-bffbhffke9ccaged.westus3-01.azurewebsites.net/api/generate-questions";

const AI_REQUEST_TIMEOUT_MS = 120000;

export interface AiGenerationResponse {
  success: boolean;
  result: string[];
}

const getAuthHeader = (): Record<string, string> => {
  const interceptorAuth = axios.defaults.headers.common['Authorization'];
  if (typeof interceptorAuth === 'string' && interceptorAuth.trim()) {
    return { Authorization: interceptorAuth };
  }

  const token =
    localStorage.getItem('token') ||
    localStorage.getItem('jwt') ||
    localStorage.getItem('accessToken') ||
    '';

  return token ? { Authorization: `Bearer ${token.replace(/^Bearer\s+/i, '')}` } : {};
};

const postAiFunction = async (
  endpoint: string,
  prompt: string,
  errorMessage: string
): Promise<AiGenerationResponse> => {
  try {
    console.log("hahaha");
    const response = await axios.post<AiGenerationResponse>(
      `${AI_FUNCTION_BASE}/${endpoint}?code=Yibd1ncBKBbfZpPiR4MMlAAIZlfhEcnaykQkL6b5dooJAzFureXSkQ==&&q=${encodeURIComponent(prompt)}`,
      null,
      {
        headers: getAuthHeader(),
        timeout: AI_REQUEST_TIMEOUT_MS,
      }
    );
    return response.data;
  } catch (error: any) {
    throw new Error(
      typeof error?.response?.data === 'string'
        ? error.response.data
        : error?.response?.data?.message || error?.message || errorMessage
    );
  }
};

export const generateExamQuestions = async (prompt: string): Promise<AiGenerationResponse> => {
  return postAiFunction(
    '',
    prompt,
    'Failed to generate AI questions.'
  );
};

export const evaluateSubmissionWithAi = async (
  participantId: number,
  isOfflinePdf = false
): Promise<AiGenerationResponse> => {
  /*const prompt = isOfflinePdf
    ? `Fetch student submission with participantId ${participantId}, inspect the offline PDF answer sheet if available, evaluate each question fairly up to its maxMarks, provide clear reasons, and save the AI evaluation results.`
    : `Fetch student submission with participantId ${participantId}, review the student's answers for each question up to its maxMarks, provide clear marking reasons, and save the AI evaluation results.`;
*/

const descriptiveRule = " For descriptive questions (questionType: 3), award 0 marks if the student's answer does not meet the minimum criteria of the question, for example if it is blank, irrelevant, off-topic, or does not address what the question asks. Do not give partial or sympathy marks for such answers. In your marking reason, state clearly that the answer did not meet the minimum criteria.";


const prompt = isOfflinePdf
    ?` Fetch student submission with participantId ${participantId}, inspect the offline PDF answer sheet if available, evaluate each question fairly up to its maxMarks, provide clear reasons, and save the AI evaluation results.${descriptiveRule}`
    : `Fetch student submission with participantId ${participantId}, review the student's answers for each question up to its maxMarks, provide clear marking reasons, and save the AI evaluation results.${descriptiveRule}`;
  try {
    // Prefer a dedicated evaluation function route if present on MCPFunctionApp
    return await postAiFunction(
      '',
      prompt,
      'Failed to evaluate submission with AI.'
    );
  } catch {
    // Fallback to existing generate-questions function if /evaluate-submission is not defined
    return postAiFunction(
      '',
      prompt,
      'Failed to evaluate submission with AI.'
    );
  }
};