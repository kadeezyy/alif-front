import api from './axios';
import type { Property } from '../types';

export const moderationApi = {
  getPending: async () => {
    const response = await api.get<Property[]>('/moderation/pending');
    return response.data;
  },

  getById: async (id: number) => {
    const response = await api.get<Property>(`/moderation/${id}`);
    return response.data;
  },

  approve: async (id: number) => {
    const response = await api.put<Property>(`/moderation/${id}/approve`);
    return response.data;
  },

  reject: async (id: number) => {
    const response = await api.put<Property>(`/moderation/${id}/reject`);
    return response.data;
  },
};
