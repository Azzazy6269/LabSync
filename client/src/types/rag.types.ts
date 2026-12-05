export interface RagSearchRequest {
  query: string;
}

export interface RagSearchResponse {
  response: string;
}

export interface RagChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  isError?: boolean;
}