import {api} from './axios';
import type { RagSearchRequest, RagSearchResponse } from '../types/rag.types';

export const ragApi = {
  searchGlobalLab: async (payload: RagSearchRequest): Promise<RagSearchResponse> => {
    const { data } = await api.post<RagSearchResponse>(
      '/knowledge-base/search',
      payload,
      { timeout: 30000 }
    );
    return data;
  },
};