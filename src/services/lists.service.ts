import api from "../lib/api";
import { List } from "../types";

export const getLists = async (): Promise<List[]> => (await api.get("/lists")).data;
export const getList = async (id: string): Promise<List> => (await api.get(`/lists/${id}`)).data;
export const createList = async (payload: { title: string; color?: string }): Promise<List> => (await api.post("/lists", payload)).data;
export const updateList = async (id: string, payload: Partial<List>): Promise<List> => (await api.put(`/lists/${id}`, payload)).data;
export const deleteList = async (id: string): Promise<void> => { await api.delete(`/lists/${id}`); };
