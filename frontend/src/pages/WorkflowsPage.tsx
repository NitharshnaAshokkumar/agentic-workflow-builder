import { useEffect, useState } from "react";
import { workflowAPI } from "../services/api";
import { useNavigate } from "react-router-dom";

export function WorkflowsPage() {
  const [workflows, setWorkflows] = useState<any[]>([]);
  const nav = useNavigate();

  async function load() {
    const res = await workflowAPI.list();
    setWorkflows(res.data);
  }

  useEffect(() => { load(); }, []);

  async function del(id: string) {
    if (!confirm("Delete workflow?")) return;
    await workflowAPI.remove(id);
    load();
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Workflows</h1>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
          onClick={() => nav("/workflow/new")}
        >
          + New
        </button>
      </div>

      <div className="mt-6 grid gap-4">
        {workflows.map(w => (
          <div key={w.id} className="border rounded p-4 bg-white">
            <div className="flex justify-between">
              <div>
                <div className="font-semibold">{w.name}</div>
                <div className="text-sm text-gray-600">{w.description}</div>
                <div className="text-xs text-gray-500 mt-1">{w.steps?.length || 0} steps</div>
              </div>

              <div className="flex gap-2">
                <button className="px-3 py-1 border rounded" onClick={() => nav(`/workflow/${w.id}`)}>Edit</button>
                <button className="px-3 py-1 bg-green-600 text-white rounded" onClick={() => nav(`/run/${w.id}`)}>Run</button>
                <button className="px-3 py-1 bg-red-600 text-white rounded" onClick={() => del(w.id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
