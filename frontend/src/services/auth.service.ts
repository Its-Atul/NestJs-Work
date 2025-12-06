import api from './api';
import { AuthResponse, LoginCredentials, RegisterData, User } from '@/types';

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await api.post<any, AuthResponse>('/auth/login', credentials);
    return response;
  },

  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await api.post<any, AuthResponse>('/auth/register', data);
    return response;
  },

  async getProfile(): Promise<User> {
    const response = await api.get<any, { data: User }>('/auth/profile');
    return response.data;
  },

  setToken(token: string) {
    localStorage.setItem('accessToken', token);
  },

  getToken(): string | null {
    return localStorage.getItem('accessToken');
  },

  removeToken() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('user');
  },
};
