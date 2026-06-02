"use client";
import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "@/src/store/auth.store";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { token, clearAuth, restoreSession } = useAuthStore();

  useEffect(() => {
    restoreSession();
  }, []);

  useEffect(() => {
    if (!token && typeof window !== "undefined") {
      const stored = localStorage.getItem("jwt_token");
      if (!stored) router.push("/login");
    }
  }, [token]);

  const handleLogout = async () => {
    const { logout } = await import("@/src/services/auth.service");
    await logout();
    clearAuth();
    router.push("/login");
  };

  const navItems = [
    { href: "/", label: "Inicio" },
    { href: "/search", label: "Buscar" },
    { href: "/profile", label: "Perfil" },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b border-gray-100 px-6 py-4 flex justify-between items-center">
        <span className="text-xl font-bold text-indigo-500">Todo App</span>
        <div className="flex gap-6 items-center">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium ${pathname === item.href ? "text-indigo-500" : "text-gray-500 hover:text-gray-800"}`}
            >
              {item.label}
            </Link>
          ))}
          <button
            onClick={handleLogout}
            className="text-sm text-red-400 hover:text-red-600 font-medium"
          >
            Salir
          </button>
        </div>
      </nav>
      <main className="max-w-4xl mx-auto px-4 py-8">{children}</main>
    </div>
  );
}
