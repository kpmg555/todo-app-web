"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { login, register } from "@/src/services/auth.service";
import { useAuthStore } from "@/src/store/auth.store";

export default function LoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isRegister, setIsRegister] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return setError("Completa todos los campos");
    setError("");
    setLoading(true);
    try {
      const fn = isRegister ? register : login;
      const { user, token } = await fn(email, password);
      setAuth(user, token);
      router.push("/");
    } catch (e: any) {
      setError(e.response?.data?.error || e.message || "Error al iniciar sesión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-gray-800 mb-1">
          {isRegister ? "Crear cuenta" : "Bienvenido"}
        </h1>
        <p className="text-slate-400 mb-8">
          {isRegister ? "Regístrate para continuar" : "Inicia sesión para continuar"}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 outline-none focus:border-indigo-400"
          />
          <input
            type="password"
            placeholder="Contraseña (mín. 6 caracteres)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 outline-none focus:border-indigo-400"
          />
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-500 text-white rounded-xl py-3 font-semibold hover:bg-indigo-600 transition disabled:opacity-60"
          >
            {loading ? "Cargando..." : isRegister ? "Crear cuenta" : "Iniciar sesión"}
          </button>
        </form>

        <button
          onClick={() => setIsRegister(!isRegister)}
          className="mt-4 w-full text-center text-indigo-500 text-sm hover:underline"
        >
          {isRegister ? "¿Ya tienes cuenta? Inicia sesión" : "¿No tienes cuenta? Regístrate"}
        </button>
      </div>
    </div>
  );
}
