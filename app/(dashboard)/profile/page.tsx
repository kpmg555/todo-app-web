"use client";
import { useAuthStore } from "@/src/store/auth.store";
import { useRouter } from "next/navigation";
import { logout } from "@/src/services/auth.service";

export default function ProfilePage() {
  const router = useRouter();
  const { user, clearAuth } = useAuthStore();

  const handleLogout = async () => {
    if (!confirm("¿Cerrar sesión?")) return;
    await logout();
    clearAuth();
    router.push("/login");
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-8">Perfil</h1>

      <div className="bg-white rounded-xl p-6 mb-4 border border-gray-100">
        <div className="w-16 h-16 rounded-full bg-indigo-500 flex items-center justify-center mb-4">
          <span className="text-white text-2xl font-bold">
            {user?.name?.[0] ?? user?.email?.[0] ?? "U"}
          </span>
        </div>
        <p className="text-xl font-semibold text-gray-800">{user?.name ?? "Usuario"}</p>
        <p className="text-slate-400">{user?.email}</p>
      </div>

      <div className="bg-white rounded-xl p-4 mb-6 border border-gray-100">
        <p className="font-semibold text-gray-700 mb-1">Acerca de</p>
        <p className="text-slate-400 text-sm">Todo App — Mini Proyecto Final</p>
        <p className="text-slate-400 text-sm">Next.js + Firebase + Railway</p>
      </div>

      <button
        onClick={handleLogout}
        className="w-full bg-red-500 text-white rounded-xl py-3 font-semibold hover:bg-red-600 transition"
      >
        Cerrar sesión
      </button>
    </div>
  );
}
