import { BrowserRouter, Routes, Route } from "react-router-dom";
import { WorkflowsPage } from "./pages/WorkflowsPage";
import { WorkflowEditorPage } from "./pages/WorkflowEditorPage";
import { RunPage } from "./pages/RunPage";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<WorkflowsPage />} />
          <Route path="/workflow/:id" element={<WorkflowEditorPage />} />
          <Route path="/run/:workflowId" element={<RunPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
