import { Task, Status } from "@/types";
import TaskItem from "./TaskItem";
import AddItemButton from "./AddItemButton";

interface TaskListProps {
  tasks: Task[];
  projectId: string;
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

export default function TaskList({
  tasks,
  projectId,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
  onUpdateTaskStatus,
  onAddSubtask,
  onUpdateSubtask,
  onDeleteSubtask,
  onUpdateSubtaskStatus,
}: TaskListProps) {
  return (
    <div className="ml-8 mt-3 space-y-3">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          projectId={projectId}
          onUpdateStatus={(status) => onUpdateTaskStatus(task.id, status)}
          onUpdate={(title) => onUpdateTask(task.id, title)}
          onDelete={() => onDeleteTask(task.id)}
          onAddSubtask={(title) => onAddSubtask(task.id, title)}
          onUpdateSubtask={(subtaskId, title) =>
            onUpdateSubtask(task.id, subtaskId, title)
          }
          onDeleteSubtask={(subtaskId) => onDeleteSubtask(task.id, subtaskId)}
          onUpdateSubtaskStatus={(subtaskId, status) =>
            onUpdateSubtaskStatus(task.id, subtaskId, status)
          }
        />
      ))}
      <AddItemButton
        onAdd={onAddTask}
        placeholder="Enter task name..."
        buttonText="Add Task"
      />
    </div>
  );
}
