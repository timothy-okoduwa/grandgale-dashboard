import { Subtask, Status } from "@/types";
import SubtaskItem from "./SubtaskItem";
import AddItemButton from "./AddItemButton";

interface SubtaskListProps {
  subtasks: Subtask[];
  onAddSubtask: (title: string) => void;
  onUpdateSubtask: (subtaskId: string, title: string) => void;
  onDeleteSubtask: (subtaskId: string) => void;
  onUpdateSubtaskStatus: (subtaskId: string, status: Status) => void;
}

export default function SubtaskList({
  subtasks,
  onAddSubtask,
  onUpdateSubtask,
  onDeleteSubtask,
  onUpdateSubtaskStatus,
}: SubtaskListProps) {
  return (
    <div className="ml-8 mt-2 space-y-2">
      {subtasks.map((subtask) => (
        <SubtaskItem
          key={subtask.id}
          subtask={subtask}
          onUpdateStatus={(status) => onUpdateSubtaskStatus(subtask.id, status)}
          onUpdate={(title) => onUpdateSubtask(subtask.id, title)}
          onDelete={() => onDeleteSubtask(subtask.id)}
        />
      ))}
      <AddItemButton
        onAdd={onAddSubtask}
        placeholder="Enter subtask name..."
        buttonText="Add Subtask"
      />
    </div>
  );
}
