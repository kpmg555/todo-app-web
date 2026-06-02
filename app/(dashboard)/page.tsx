"use client";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { getLists, createList, deleteList } from "@/src/services/lists.service";

export default function HomePage() {
  const router = useRouter();
  const qc = useQueryClient();
  const [title, setTitle] = useState("");
  const [showForm, setShowForm] = useState(false);

  const { data: lists, isLoading } = useQuery({ queryKey: ["lists"], queryFn: getLists });

  const create = useMutation({
    mutationFn: () => createList({ title }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["lists"] }); setTitle(""); setShowForm(false); },
  });

  const remove = useMutation({
    mutationFn: deleteList,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["lists"] }),
  });

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Mis Listas</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-indigo-500 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-indigo-600 transition"
        >
          + Nueva
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl p-4 mb-4 border border-gray-200">
          <input
            className="w-full border border-gray-200 rounded-lg px-3 py-2 mb-3 text-gray-800 outline-none focus:border-indigo-400"
            placeholder="Nombre de la lista..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && title && create.mutate()}
          />
          <div className="flex gap-2">
            <button
              onClick={() => title && create.mutate()}
              className="flex-1 bg-indigo-500 text-white rounded-lg py-2 text-sm font-semibold hover:bg-indigo-600"
            >
              Crear
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="flex-1 bg-gray-100 text-gray-600 rounded-lg py-2 text-sm"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {isLoading && <p className="text-slate-400 text-center mt-10">Cargando...</p>}

      <div className="space-y-3">
        {lists?.map((list) => (
          <div
            key={list.id}
            className="bg-white rounded-xl p-4 border border-gray-100 flex justify-between items-center hover:border-indigo-200 transition cursor-pointer"
            onClick={() => router.push(`/lists/${list.id}`)}
          >
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: list.color }} />
              <div>
                <p className="font-semibold text-gray-800">{list.title}</p>
                <p className="text-slate-400 text-sm">{list._count?.tasks ?? 0} tareas</p>
              </div>
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); if (confirm("¿Eliminar lista?")) remove.mutate(list.id); }}
              className="text-red-400 hover:text-red-600 text-lg"
            >
              🗑
            </button>
          </div>
        ))}
        {lists?.length === 0 && <p className="text-center text-slate-400 mt-10">No tienes listas aún</p>}
      </div>
    </div>
  );
}
