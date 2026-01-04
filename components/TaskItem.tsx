import { Task, Status } from "@/types";
import {
  ChevronRight,
  ChevronDown,
  Trash2,
  Edit2,
  Check,
  X,
} from "lucide-react";
import { useState } from "react";
import StatusBadge from "./StatusBadge";
import SubtaskList from "./SubtaskList";

interface TaskItemProps {
  task: Task;
  projectId: string;
  onUpdateStatus: (status: Status) => void;
  onUpdate: (title: string) => void;
  onDelete: () => void;
  onAddSubtask: (title: string) => void;
  onUpdateSubtask: (subtaskId: string, title: string) => void;
  onDeleteSubtask: (subtaskId: string) => void;
  onUpdateSubtaskStatus: (subtaskId: string, status: Status) => void;
}

export default function TaskItem({
  task,
  onUpdateStatus,
  onUpdate,
  onDelete,
  onAddSubtask,
  onUpdateSubtask,
  onDeleteSubtask,
  onUpdateSubtaskStatus,
}: TaskItemProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdate(editTitle.trim());
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditTitle(task.title);
    setIsEditing(false);
  };

  return (
    <div className="border border-gray-200 rounded-lg bg-gray-50">
      <div className="flex items-center gap-3 p-4">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-1 hover:bg-gray-200 rounded transition-colors"
        >
          {isExpanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
        </button>

        <div className="flex-1 flex items-center gap-3">
          {isEditing ? (
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="flex-1 text-[#000000] px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSave();
                if (e.key === "Escape") handleCancel();
              }}
            />
          ) : (
            <span className="flex-1 font-medium text-[#000000]">
              {task.title}
            </span>
          )}
          <StatusBadge status={task.status} onChange={onUpdateStatus} />
          <span className="text-xs text-[#000000]">
            {task.subtasks.length} subtask
            {task.subtasks.length !== 1 ? "s" : ""}
          </span>
        </div>

        <div className="flex items-center gap-1">
          {isEditing ? (
            <>
              <button
                onClick={handleSave}
                className="p-1 text-green-600 hover:bg-green-50 rounded"
                title="Save"
              >
                <Check size={18} />
              </button>
              <button
                onClick={handleCancel}
                className="p-1 text-gray-600 hover:bg-gray-100 rounded"
                title="Cancel"
              >
                <X size={18} />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                title="Edit"
              >
                <Edit2 size={18} />
              </button>
              <button
                onClick={onDelete}
                className="p-1 text-red-600 hover:bg-red-50 rounded"
                title="Delete"
              >
                <Trash2 size={18} />
              </button>
            </>
          )}
        </div>
      </div>

      {isExpanded && (
        <div className="px-4 pb-4">
          <SubtaskList
            subtasks={task.subtasks}
            onAddSubtask={onAddSubtask}
            onUpdateSubtask={onUpdateSubtask}
            onDeleteSubtask={onDeleteSubtask}
            onUpdateSubtaskStatus={onUpdateSubtaskStatus}
          />
        </div>
      )}
    </div>
  );
}
