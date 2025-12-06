import api from './api';
import { Product, PaginatedResponse } from '@/types';

interface ProductFilters {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
}

export const productsService = {
  async getAll(filters: ProductFilters = {}): Promise<PaginatedResponse<Product>> {
    const params = new URLSearchParams();
    if (filters.page) params.append('page', filters.page.toString());
    if (filters.limit) params.append('limit', filters.limit.toString());
    if (filters.search) params.append('search', filters.search);
    if (filters.category) params.append('category', filters.category);

    const response = await api.get<any, { data: PaginatedResponse<Product> }>(
      `/products?${params.toString()}`
    );
    return response.data;
  },

  async getOne(id: string): Promise<Product> {
    const response = await api.get<any, { data: Product }>(`/products/${id}`);
    return response.data;
  },

  async create(data: Partial<Product>): Promise<Product> {
    const response = await api.post<any, { data: Product }>('/products', data);
    return response.data;
  },

  async update(id: string, data: Partial<Product>): Promise<Product> {
    const response = await api.patch<any, { data: Product }>(`/products/${id}`, data);
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/products/${id}`);
  },

  async updateStock(id: string, quantity: number): Promise<Product> {
    const response = await api.patch<any, { data: Product }>(
      `/products/${id}/stock`,
      { quantity }
    );
    return response.data;
  },
};
