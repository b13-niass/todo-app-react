import api from '@/lib/api';
import { Todo, TodoFormData, TodosResponse } from '@/types/todo.types';

export const todoService = {
    async getAll(): Promise<TodosResponse> {
        const response = await api.get<TodosResponse>('/todos-public');
        return response.data as TodosResponse;
    },

    async getById(id: number): Promise<Todo> {
        const response = await api.get<{ success: boolean; data: Todo }>(`/todos/${id}`);
        return response.data.data;
    },

    async create(data: TodoFormData): Promise<Todo> {
        const response = await api.post<{ success: boolean; data: Todo }>('/todos', data);
        return response.data.data;
    },

    async update(id: number, data: TodoFormData): Promise<Todo> {
        const response = await api.put<{ success: boolean; data: Todo }>(`/todos/${id}`, data);
        return response.data.data;
    },

    async delete(id: number): Promise<void> {
        await api.delete(`/todos/${id}`);
    },
};