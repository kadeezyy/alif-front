export type UserRole = 'admin' | 'moderator';

export interface User {
  id: number;
  username: string;
  role: UserRole;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}

export interface Property {
  id: number;
  title: string;
  description: string;
  price: number;
  rooms: number;
  area: number;
  city: string;
  district: string;
  address: string;
  images: string[];
  status: 'pending' | 'approved' | 'rejected';
  contactName: string;
  contactPhone: string;
  createdAt: string;
}

export interface PropertyFilters {
  priceMin?: number;
  priceMax?: number;
  rooms?: number;
  areaMin?: number;
  areaMax?: number;
  city?: string;
  district?: string;
  search?: string;
}

export interface SellRequest {
  title: string;
  description: string;
  price: number;
  rooms: number;
  area: number;
  city: string;
  district: string;
  address: string;
  contactName: string;
  contactPhone: string;
  images: File[];
}

export interface Moderator {
  id: number;
  username: string;
  role: 'moderator';
  active: boolean;
  createdAt: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface CreateModeratorPayload {
  username: string;
  password: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}
