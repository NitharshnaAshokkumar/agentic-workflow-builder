type Step = {
  name: string;
  model: string;
  prompt: string;
  criteriaType: string;
  criteriaValue?: string | null;
  contextMode: string;
  maxRetries: number;
};

// ✅ Allowed Unbound models
const AVAILABLE_MODELS = [
  "kimi-k2p5",
  "kimi-k2-instruct-0905"
];

export function StepEditor({
  step,
  index,
  onChange,
  onRemove
}: {
  step: Step;
  index: number;
  onChange: (s: Step) => void;
  onRemove: () => void;
}) {
  // ✅ Safety for old workflows (e.g., gpt-3.5-turbo)
  const safeModel = AVAILABLE_MODELS.includes(step.model)
    ? step.model
    : "kimi-k2-instruct-0905";

  return (
    <div className="border rounded-lg p-4 bg-white shadow-sm">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold">Step {index + 1}</h3>
        <button className="text-red-600" onClick={onRemove}>Remove</button>
      </div>

      <div className="mt-3 grid gap-3">
        {/* Step Name */}
        <div>
          <label className="text-sm font-medium">Name</label>
          <input
            className="w-full border rounded px-3 py-2"
            value={step.name}
            onChange={(e) => onChange({ ...step, name: e.target.value })}
          />
        </div>

        {/* ✅ Model Dropdown (FIXED) */}
        <div>
          <label className="text-sm font-medium">Model</label>
          <select
            className="w-full border rounded px-3 py-2"
            value={safeModel}
            onChange={(e) => onChange({ ...step, model: e.target.value })}
          >
            {AVAILABLE_MODELS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        {/* Prompt */}
        <div>
          <label className="text-sm font-medium">Prompt</label>
          <textarea
            className="w-full border rounded px-3 py-2 font-mono text-sm"
            rows={5}
            value={step.prompt}
            onChange={(e) => onChange({ ...step, prompt: e.target.value })}
          />
        </div>

        {/* Criteria */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm font-medium">Criteria Type</label>
            <select
              className="w-full border rounded px-3 py-2"
              value={step.criteriaType}
              onChange={(e) => onChange({ ...step, criteriaType: e.target.value })}
            >
              <option value="contains">contains</option>
              <option value="regex">regex</option>
              <option value="json_valid">json_valid</option>
              <option value="llm_judge">llm_judge</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium">Criteria Value</label>
            <input
              className="w-full border rounded px-3 py-2"
              value={step.criteriaValue ?? ""}
              disabled={step.criteriaType === "json_valid"}
              onChange={(e) => onChange({ ...step, criteriaValue: e.target.value })}
              placeholder={
                step.criteriaType === "contains"
                  ? "text"
                  : "pattern or rule"
              }
            />
          </div>
        </div>

        {/* Context + Retries */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm font-medium">Context Mode</label>
            <select
              className="w-full border rounded px-3 py-2"
              value={step.contextMode}
              onChange={(e) => onChange({ ...step, contextMode: e.target.value })}
            >
              <option value="full">full</option>
              <option value="code_only">code_only</option>
              <option value="summary">summary</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium">Max Retries</label>
            <input
              type="number"
              className="w-full border rounded px-3 py-2"
              value={step.maxRetries}
              min={1}
              max={10}
              onChange={(e) =>
                onChange({ ...step, maxRetries: Number(e.target.value) })
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}
