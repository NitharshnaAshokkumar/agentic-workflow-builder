import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { workflowAPI } from "../services/api";
import { StepEditor } from "../components/StepEditor";

type Step = {
  name: string;
  model: string;
  prompt: string;
  criteriaType: string;
  criteriaValue?: string | null;
  contextMode: string;
  maxRetries: number;
};

export function WorkflowEditorPage() {
  const { id } = useParams();
  const nav = useNavigate();


  const [workflow, setWorkflow] = useState<{ name: string; description?: string | null; steps: Step[] }>({
    name: "",
    description: "",
    steps: []
  });

  useEffect(() => {
    if (!id || id === "new") return;
    workflowAPI.get(id).then(res => {
      const w = res.data;
      setWorkflow({
        name: w.name,
        description: w.description,
        steps: (w.steps || []).map((s: any) => ({
          name: s.name,
          model: s.model,
          prompt: s.prompt,
          criteriaType: s.criteriaType,
          criteriaValue: s.criteriaValue,
          contextMode: s.contextMode,
          maxRetries: s.maxRetries
        }))
      });
    });
  }, [id]);

  function addStep() {
    setWorkflow(w => ({
      ...w,
      steps: [
        ...w.steps,
        {
          name: `Step ${w.steps.length + 1}`,
          model: "kimi-k2-instruct-0905",
          prompt: "",
          criteriaType: "contains",
          criteriaValue: "SUCCESS",
          contextMode: "full",
          maxRetries: 3
        }
      ]
    }));
  }

  async function save() {
    if (workflow.steps.length === 0) return alert("Add at least 1 step");

    if (id === "new") await workflowAPI.create(workflow);
    else await workflowAPI.update(id!, workflow);

    nav("/");
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">{id === "new" ? "Create Workflow" : "Edit Workflow"}</h1>
        <div className="flex gap-2">
          <button className="border px-3 py-2 rounded" onClick={() => nav("/")}>Back</button>
          <button className="bg-green-600 text-white px-3 py-2 rounded" onClick={save}>Save</button>
        </div>
      </div>

      <div className="mt-6 grid gap-3">
        <div>
          <label className="text-sm font-medium">Workflow Name</label>
          <input className="w-full border rounded px-3 py-2"
            value={workflow.name}
            onChange={(e) => setWorkflow({ ...workflow, name: e.target.value })}
          />
        </div>

        <div>
          <label className="text-sm font-medium">Description</label>
          <textarea className="w-full border rounded px-3 py-2"
            rows={3}
            value={workflow.description ?? ""}
            onChange={(e) => setWorkflow({ ...workflow, description: e.target.value })}
          />
        </div>

        <div className="flex justify-between items-center mt-2">
          <h2 className="text-xl font-semibold">Steps</h2>
          <button className="bg-blue-600 text-white px-3 py-2 rounded" onClick={addStep}>+ Add Step</button>
        </div>

        <div className="grid gap-4">
          {workflow.steps.map((s, idx) => (
            <StepEditor
              key={idx}
              step={s}
              index={idx}
              onChange={(updated) => {
                const copy = [...workflow.steps];
                copy[idx] = updated;
                setWorkflow({ ...workflow, steps: copy });
              }}
              onRemove={() => {
                setWorkflow({ ...workflow, steps: workflow.steps.filter((_, i) => i !== idx) });
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
