// Injection token: services ask for LLM_PROVIDER, not for a specific class.
export const LLM_PROVIDER = 'LLM_PROVIDER';

export interface LlmRequest {
  // instructions: role, rules, the answer format
  system: string;
  // the message to answer
  user: string;
  maxTokens: number;
}

// Sends a prompt to a language model and returns its text reply.
export interface LlmProvider {
  complete(request: LlmRequest): Promise<string>;
}
