import api from "../lib/api";
import { Task } from "../types";

export const getTasks = async (listId: string): Promise<Task[]> => (await api.get(`/lists/${listId}/tasks`)).data;
export const createTask = async (listId: string, payload: { title: string }): Promise<Task> => (await api.post(`/lists/${listId}/tasks`, payload)).data;
export const updateTask = async (id: string, payload: Partial<Task>): Promise<Task> => (await api.put(`/tasks/${id}`, payload)).data;
export const toggleTask = async (id: string): Promise<Task> => (await api.patch(`/tasks/${id}/toggle`)).data;
export const deleteTask = async (id: string): Promise<void> => { await api.delete(`/tasks/${id}`); };
