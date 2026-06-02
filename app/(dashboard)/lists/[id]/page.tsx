"use client";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { getList } from "@/src/services/lists.service";
import { getTasks, createTask, toggleTask, deleteTask } from "@/src/services/tasks.service";

export default function ListDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const qc = useQueryClient();
  const [newTask, setNewTask] = useState("");

  const { data: list, isLoading: loadingList } = useQuery({ queryKey: ["list", id], queryFn: () => getList(id) });
  const { data: tasks, isLoading: loadingTasks } = useQuery({ queryKey: ["tasks", id], queryFn: () => getTasks(id) });

  const create = useMutation({
    mutationFn: () => createTask(id, { title: newTask }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["tasks", id] }); setNewTask(""); },
  });

  const toggle = useMutation({
    mutationFn: toggleTask,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks", id] }),
  });

  const remove = useMutation({
    mutationFn: deleteTask,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks", id] }),
  });

  if (loadingList || loadingTasks) return <p className="text-center text-slate-400 mt-10">Cargando...</p>;

  return (
    <div>
      <button onClick={() => router.back()} className="text-indigo-500 text-sm mb-4 hover:underline">← Volver</button>

      <div className="flex items-center gap-2 mb-6">
        <div className="w-4 h-4 rounded-full" style={{ backgroundColor: list?.color }} />
        <h1 className="text-2xl font-bold text-gray-800">{list?.title}</h1>
      </div>

      <div className="flex gap-2 mb-6">
        <input
          className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-gray-800 outline-none focus:border-indigo-400"
          placeholder="Nueva tarea..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && newTask && create.mutate()}
        />
        <button
          onClick={() => newTask && create.mutate()}
          className="bg-indigo-500 text-white px-4 rounded-xl font-bold text-lg hover:bg-indigo-600 transition"
        >
          +
        </button>
      </div>

      <div className="space-y-3">
        {tasks?.map((task) => (
          <div key={task.id} className="bg-white rounded-xl p-4 border border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-3 flex-1 cursor-pointer" onClick={() => toggle.mutate(task.id)}>
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${task.completed ? "bg-indigo-500 border-indigo-500" : "border-gray-300"}`}>
                {task.completed && <span className="text-white text-xs">✓</span>}
              </div>
              <span className={`${task.completed ? "line-through text-slate-400" : "text-gray-800"}`}>{task.title}</span>
            </div>
            <button
              onClick={() => { if (confirm("¿Eliminar tarea?")) remove.mutate(task.id); }}
              className="text-red-400 hover:text-red-600"
            >
              🗑
            </button>
          </div>
        ))}
        {tasks?.length === 0 && <p className="text-center text-slate-400 mt-10">No hay tareas en esta lista</p>}
      </div>
    </div>
  );
}
