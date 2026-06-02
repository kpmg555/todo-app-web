"use client";
import { create } from "zustand";
import { User } from "../types";

interface AuthState {
  user: User | null;
  token: string | null;
  setAuth: (user: User, token: string) => void;
  clearAuth: () => void;
  restoreSession: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,

  setAuth: (user, token) => {
    localStorage.setItem("jwt_token", token);
    localStorage.setItem("user_data", JSON.stringify(user));
    set({ user, token });
  },

  clearAuth: () => {
    localStorage.removeItem("jwt_token");
    localStorage.removeItem("user_data");
    set({ user: null, token: null });
  },

  restoreSession: () => {
    const token = localStorage.getItem("jwt_token");
    const userData = localStorage.getItem("user_data");
    if (token && userData) {
      set({ token, user: JSON.parse(userData) });
    }
  },
}));
