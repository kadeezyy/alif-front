import api from './axios';
import type { CreateModeratorPayload, Moderator } from '../types';

export const adminApi = {
  getModerators: async () => {
    const response = await api.get<Moderator[]>('/admin/moderators');
    return response.data;
  },

  createModerator: async (data: CreateModeratorPayload) => {
    const response = await api.post<Moderator>('/admin/moderators', data);
    return response.data;
  },

  deleteModerator: async (id: number) => {
    await api.delete(`/admin/moderators/${id}`);
  },

  toggleModerator: async (id: number) => {
    const response = await api.put<Moderator>(`/admin/moderators/${id}/toggle`);
    return response.data;
  },
};
