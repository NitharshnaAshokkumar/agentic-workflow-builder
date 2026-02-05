import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { executionAPI, workflowAPI } from "../services/api";
import { StatusBadge } from "../components/StatusBadge";

export function RunPage() {
  const { workflowId } = useParams();
  const [workflow, setWorkflow] = useState<any>(null);
  const [executionId, setExecutionId] = useState<string | null>(null);
  const [execution, setExecution] = useState<any>(null);

  useEffect(() => {
    if (!workflowId) return;
    workflowAPI.get(workflowId).then(res => setWorkflow(res.data));
  }, [workflowId]);

  async function run() {
    if (!workflowId) return;
    const res = await executionAPI.run(workflowId);
    setExecutionId(res.data.executionId);
  }

  // poll execution status
  useEffect(() => {
    if (!executionId) return;

    const interval = setInterval(async () => {
      const res = await executionAPI.get(executionId);
      setExecution(res.data);
      if (res.data?.status !== "running") clearInterval(interval);
    }, 1500);

    return () => clearInterval(interval);
  }, [executionId]);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Run Workflow</h1>
          <div className="text-sm text-gray-600">{workflow?.name}</div>
        </div>

        <button
          className="bg-green-600 text-white px-4 py-2 rounded disabled:opacity-50"
          onClick={run}
          disabled={!workflowId || (execution && execution.status === "running")}
        >
          {execution?.status === "running" ? "Running..." : "Run"}
        </button>
      </div>

      {execution && (
        <div className="mt-6 border rounded p-4 bg-white">
          <div className="flex justify-between items-center">
            <div className="font-semibold">Execution</div>
            <StatusBadge status={execution.status} />
          </div>

          <div className="text-sm text-gray-600 mt-1">
            Total cost: <span className="font-semibold">${(execution.totalCost || 0).toFixed(4)}</span>
          </div>

          <div className="mt-4 grid gap-3">
            {execution.stepExecutions?.map((se: any) => (
              <div key={se.id} className="border rounded p-3">
                <div className="flex justify-between items-center">
                  <div className="font-semibold">
                    #{se.order + 1} — {se.step?.name}
                  </div>
                  <StatusBadge status={se.status} />
                </div>

                <div className="text-xs text-gray-600 mt-1">
                  Model: {se.step?.model} • Attempts: {se.attempts}/{se.step?.maxRetries} • Cost: ${(se.cost || 0).toFixed(4)}
                </div>

                <div className="text-xs mt-2">
                  Criteria: <span className="font-mono">{se.step?.criteriaType}</span>{" "}
                  {se.step?.criteriaValue ? <span className="font-mono">({se.step?.criteriaValue})</span> : null}
                </div>

                {se.criteriaReason && (
                  <div className="text-xs mt-2 text-gray-700">
                    Judge/Check: {se.criteriaReason}
                  </div>
                )}

                <details className="mt-2">
                  <summary className="cursor-pointer text-blue-600 text-sm">Prompt</summary>
                  <pre className="bg-gray-50 p-2 rounded text-xs overflow-auto whitespace-pre-wrap">{se.prompt}</pre>
                </details>

                {se.response && (
                  <details className="mt-2">
                    <summary className="cursor-pointer text-blue-600 text-sm">Response</summary>
                    <pre className="bg-gray-50 p-2 rounded text-xs overflow-auto whitespace-pre-wrap">{se.response}</pre>
                  </details>
                )}

                {se.error && (
                  <div className="mt-2 text-sm text-red-700 bg-red-50 border border-red-200 p-2 rounded">
                    Error: {se.error}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
