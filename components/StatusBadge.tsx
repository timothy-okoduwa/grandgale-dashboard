import { Status } from "@/types";

interface StatusBadgeProps {
  status: Status;
  onChange: (status: Status) => void;
}

export default function StatusBadge({ status, onChange }: StatusBadgeProps) {
  const statusConfig = {
    todo: { label: "To Do", color: "bg-gray-200 text-gray-700" },
    "in-progress": { label: "In Progress", color: "bg-blue-200 text-blue-700" },
    completed: { label: "Completed", color: "bg-green-200 text-green-700" },
  };

  return (
    <select
      value={status}
      onChange={(e) => onChange(e.target.value as Status)}
      className={`px-3 py-1 rounded-full text-sm font-medium cursor-pointer ${statusConfig[status].color}`}
    >
      <option value="todo">To Do</option>
      <option value="in-progress">In Progress</option>
      <option value="completed">Completed</option>
    </select>
  );
}
