import api from './axios';
import type { LoginCredentials, User } from '../types';

interface LoginResponse {
  token: string;
  user: User;
}

export const authApi = {
  login: async (credentials: LoginCredentials) => {
    const response = await api.post<LoginResponse>('/auth/login', credentials);
    return response.data;
  },

  me: async () => {
    const response = await api.get<User>('/auth/me');
    return response.data;
  },
};
