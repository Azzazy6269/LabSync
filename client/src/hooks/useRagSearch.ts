import { useState, useCallback } from 'react';
import { AxiosError } from 'axios';
import { ragApi } from '../api/rag.api';
import type { RagChatMessage } from '../types/rag.types';

export const useRagSearch = () => {
  const [messages, setMessages] = useState<RagChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendQuery = useCallback(async (rawQuery: string) => {
    const query = rawQuery.trim();
    if (!query || isLoading) return;

    const userMessage: RagChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: query,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const data = await ragApi.searchGlobalLab({ query });

      const assistantMessage: RagChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: data.response,
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string }>;
      const errorText =
        axiosError.response?.data?.message ||
        'Failed to retrieve data from the knowledge base, please try again.';

      const errorMessage: RagChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: errorText,
        timestamp: new Date().toISOString(),
        isError: true,
      };

      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);

  const clearChat = useCallback(() => {
    setMessages([]);
  }, []);

  return {
    messages,
    isLoading,
    sendQuery,
    clearChat,
  };
};