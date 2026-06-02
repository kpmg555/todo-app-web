"use client";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { search } from "@/src/services/search.service";

export default function SearchPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["search", query],
    queryFn: () => search(query),
    enabled: query.length > 1,
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Buscar</h1>
      <input
        autoFocus
        className="w-full border border-gray-200 rounded-xl px-4 py-3 mb-6 text-gray-800 outline-none focus:border-indigo-400"
        placeholder="Buscar listas y tareas..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {isLoading && <p className="text-slate-400 text-center">Buscando...</p>}

      {data && (
        <div>
          {data.results.lists.length > 0 && (
            <div className="mb-6">
              <p className="font-semibold text-gray-600 mb-2">Listas ({data.results.lists.length})</p>
              <div className="space-y-2">
                {data.results.lists.map((list) => (
                  <div key={list.id} onClick={() => router.push(`/lists/${list.id}`)}
                    className="bg-white rounded-xl p-4 border border-gray-100 flex items-center gap-2 cursor-pointer hover:border-indigo-200">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: list.color }} />
                    <span className="font-semibold text-gray-800">{list.title}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.results.tasks.length > 0 && (
            <div>
              <p className="font-semibold text-gray-600 mb-2">Tareas ({data.results.tasks.length})</p>
              <div className="space-y-2">
                {data.results.tasks.map((task) => (
                  <div key={task.id} onClick={() => router.push(`/lists/${task.listId}`)}
                    className="bg-white rounded-xl p-4 border border-gray-100 cursor-pointer hover:border-indigo-200">
                    <p className={`text-gray-800 ${task.completed ? "line-through text-slate-400" : ""}`}>{task.title}</p>
                    <p className="text-slate-400 text-sm">en {task.list.title}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.results.total === 0 && <p className="text-center text-slate-400 mt-10">Sin resultados para "{query}"</p>}
        </div>
      )}
    </div>
  );
}
