import api from './axios';
import type { Property, PropertyFilters, SellRequest } from '../types';

export const propertiesApi = {
  getAll: async (filters?: PropertyFilters) => {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== '') {
          params.append(key, String(value));
        }
      });
    }
    const response = await api.get<Property[]>('/properties', { params });
    return response.data;
  },

  getById: async (id: number) => {
    const response = await api.get<Property>(`/properties/${id}`);
    return response.data;
  },

  createSellRequest: async (data: SellRequest) => {
    const formData = new FormData();
    formData.append('title', data.title);
    formData.append('description', data.description);
    formData.append('price', String(data.price));
    formData.append('rooms', String(data.rooms));
    formData.append('area', String(data.area));
    formData.append('city', data.city);
    formData.append('district', data.district);
    formData.append('address', data.address);
    formData.append('contactName', data.contactName);
    formData.append('contactPhone', data.contactPhone);
    data.images.forEach((image) => {
      formData.append('images', image);
    });

    const response = await api.post<Property>('/properties', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },
};
