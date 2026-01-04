export type Status = "todo" | "in-progress" | "completed";

export interface Subtask {
  id: string;
  title: string;
  status: Status;
  taskId: string;
}

export interface Task {
  id: string;
  title: string;
  status: Status;
  projectId: string;
  subtasks: Subtask[];
}

export interface Project {
  id: string;
  title: string;
  status: Status;
  tasks: Task[];
}

export interface ProjectStore {
  projects: Project[];

  // Project actions
  addProject: (title: string) => void;
  updateProject: (id: string, title: string) => void;
  deleteProject: (id: string) => void;
  updateProjectStatus: (id: string, status: Status) => void;

  // Task actions
  addTask: (projectId: string, title: string) => void;
  updateTask: (projectId: string, taskId: string, title: string) => void;
  deleteTask: (projectId: string, taskId: string) => void;
  updateTaskStatus: (projectId: string, taskId: string, status: Status) => void;

  // Subtask actions
  addSubtask: (projectId: string, taskId: string, title: string) => void;
  updateSubtask: (
    projectId: string,
    taskId: string,
    subtaskId: string,
    title: string
  ) => void;
  deleteSubtask: (projectId: string, taskId: string, subtaskId: string) => void;
  updateSubtaskStatus: (
    projectId: string,
    taskId: string,
    subtaskId: string,
    status: Status
  ) => void;
}
