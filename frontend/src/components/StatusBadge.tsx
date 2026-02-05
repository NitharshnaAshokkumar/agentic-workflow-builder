export function StatusBadge({ status }: { status: string }) {
  const cls =
    status === "completed" ? "bg-green-100 text-green-800" :
    status === "failed" ? "bg-red-100 text-red-800" :
    status === "running" ? "bg-blue-100 text-blue-800" :
    "bg-gray-100 text-gray-800";

  return (
    <span className={`px-2 py-1 rounded text-sm ${cls}`}>
      {status}
    </span>
  );
}
