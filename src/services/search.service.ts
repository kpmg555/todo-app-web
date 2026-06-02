import api from "../lib/api";
import { SearchResults } from "../types";

export const search = async (q: string): Promise<SearchResults> => (await api.get(`/search?q=${encodeURIComponent(q)}`)).data;
