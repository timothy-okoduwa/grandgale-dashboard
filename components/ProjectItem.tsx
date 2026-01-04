import { Project, Status } from "@/types";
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
import TaskList from "./TaskList";

interface ProjectItemProps {
  project: Project;
  onUpdateStatus: (status: Status) => void;
  onUpdate: (title: string) => void;
  onDelete: () => void;
  onAddTask: (title: string) => void;
  onUpdateTask: (taskId: string, title: string) => void;
  onDeleteTask: (taskId: string) => void;
  onUpdateTaskStatus: (taskId: string, status: Status) => void;
  onAddSubtask: (taskId: string, title: string) => void;
  onUpdateSubtask: (taskId: string, subtaskId: string, title: string) => void;
  onDeleteSubtask: (taskId: string, subtaskId: string) => void;
  onUpdateSubtaskStatus: (
    taskId: string,
    subtaskId: string,
    status: Status
  ) => void;
}

export default function ProjectItem({
  project,
  onUpdateStatus,
  onUpdate,
  onDelete,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
  onUpdateTaskStatus,
  onAddSubtask,
  onUpdateSubtask,
  onDeleteSubtask,
  onUpdateSubtaskStatus,
}: ProjectItemProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(project.title);

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdate(editTitle.trim());
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditTitle(project.title);
    setIsEditing(false);
  };

  return (
    <div className="border border-gray-300 rounded-lg bg-white shadow-sm">
      <div className="flex items-center gap-3 p-5 bg-linear-to-r from-blue-50 to-white">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-1 hover:bg-blue-100 rounded transition-colors"
        >
          {isExpanded ? <ChevronDown size={24} /> : <ChevronRight size={24} />}
        </button>

        <div className="flex-1 flex items-center gap-4">
          {isEditing ? (
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="flex-1 text-[#000000] px-3 py-2 text-lg font-semibold border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSave();
                if (e.key === "Escape") handleCancel();
              }}
            />
          ) : (
            <span className="flex-1 text-lg font-semibold text-[#000000]">
              {project.title}
            </span>
          )}
          <StatusBadge status={project.status} onChange={onUpdateStatus} />
          <span className="text-sm text-gray-500">
            {project.tasks.length} task{project.tasks.length !== 1 ? "s" : ""}
          </span>
        </div>

        <div className="flex items-center gap-1">
          {isEditing ? (
            <>
              <button
                onClick={handleSave}
                className="p-2 text-green-600 hover:bg-green-50 rounded"
                title="Save"
              >
                <Check size={20} />
              </button>
              <button
                onClick={handleCancel}
                className="p-2 text-gray-600 hover:bg-gray-100 rounded"
                title="Cancel"
              >
                <X size={20} />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                title="Edit"
              >
                <Edit2 size={20} />
              </button>
              <button
                onClick={onDelete}
                className="p-2 text-red-600 hover:bg-red-50 rounded"
                title="Delete"
              >
                <Trash2 size={20} />
              </button>
            </>
          )}
        </div>
      </div>

      {isExpanded && (
        <div className="p-5">
          <TaskList
            tasks={project.tasks}
            projectId={project.id}
            onAddTask={onAddTask}
            onUpdateTask={onUpdateTask}
            onDeleteTask={onDeleteTask}
            onUpdateTaskStatus={onUpdateTaskStatus}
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
