import { create } from "zustand";
import { Project, Task, Subtask, Status, ProjectStore } from "@/types";
import { mockProjects } from "@/lib/mockData";

// Helper function to calculate cascading status
const calculateStatus = (items: { status: Status }[]): Status => {
  if (items.length === 0) return "todo";

  const allCompleted = items.every((item) => item.status === "completed");
  const someInProgress = items.some((item) => item.status === "in-progress");

  if (allCompleted) return "completed";
  if (someInProgress) return "in-progress";
  return "todo";
};

export const useProjectStore = create<ProjectStore>((set) => ({
  projects: mockProjects,

  // Project actions
  addProject: (title: string) =>
    set((state) => ({
      projects: [
        ...state.projects,
        {
          id: `proj-${Date.now()}`,
          title,
          status: "todo" as Status,
          tasks: [],
        },
      ],
    })),

  updateProject: (id: string, title: string) =>
    set((state) => ({
      projects: state.projects.map((p) => (p.id === id ? { ...p, title } : p)),
    })),

  deleteProject: (id: string) =>
    set((state) => ({
      projects: state.projects.filter((p) => p.id !== id),
    })),

  updateProjectStatus: (id: string, status: Status) =>
    set((state) => ({
      projects: state.projects.map((p) => (p.id === id ? { ...p, status } : p)),
    })),

  // Task actions
  addTask: (projectId: string, title: string) =>
    set((state) => ({
      projects: state.projects.map((p) =>
        p.id === projectId
          ? {
              ...p,
              tasks: [
                ...p.tasks,
                {
                  id: `task-${Date.now()}`,
                  title,
                  status: "todo" as Status,
                  projectId,
                  subtasks: [],
                },
              ],
            }
          : p
      ),
    })),

  updateTask: (projectId: string, taskId: string, title: string) =>
    set((state) => ({
      projects: state.projects.map((p) =>
        p.id === projectId
          ? {
              ...p,
              tasks: p.tasks.map((t) =>
                t.id === taskId ? { ...t, title } : t
              ),
            }
          : p
      ),
    })),

  deleteTask: (projectId: string, taskId: string) =>
    set((state) => ({
      projects: state.projects.map((p) => {
        if (p.id === projectId) {
          const updatedTasks = p.tasks.filter((t) => t.id !== taskId);
          return {
            ...p,
            tasks: updatedTasks,
            status: calculateStatus(updatedTasks),
          };
        }
        return p;
      }),
    })),

  updateTaskStatus: (projectId: string, taskId: string, status: Status) =>
    set((state) => ({
      projects: state.projects.map((p) => {
        if (p.id === projectId) {
          const updatedTasks = p.tasks.map((t) =>
            t.id === taskId ? { ...t, status } : t
          );
          return {
            ...p,
            tasks: updatedTasks,
            status: calculateStatus(updatedTasks),
          };
        }
        return p;
      }),
    })),

  // Subtask actions
  addSubtask: (projectId: string, taskId: string, title: string) =>
    set((state) => ({
      projects: state.projects.map((p) =>
        p.id === projectId
          ? {
              ...p,
              tasks: p.tasks.map((t) =>
                t.id === taskId
                  ? {
                      ...t,
                      subtasks: [
                        ...t.subtasks,
                        {
                          id: `subtask-${Date.now()}`,
                          title,
                          status: "todo" as Status,
                          taskId,
                        },
                      ],
                    }
                  : t
              ),
            }
          : p
      ),
    })),

  updateSubtask: (
    projectId: string,
    taskId: string,
    subtaskId: string,
    title: string
  ) =>
    set((state) => ({
      projects: state.projects.map((p) =>
        p.id === projectId
          ? {
              ...p,
              tasks: p.tasks.map((t) =>
                t.id === taskId
                  ? {
                      ...t,
                      subtasks: t.subtasks.map((s) =>
                        s.id === subtaskId ? { ...s, title } : s
                      ),
                    }
                  : t
              ),
            }
          : p
      ),
    })),

  deleteSubtask: (projectId: string, taskId: string, subtaskId: string) =>
    set((state) => ({
      projects: state.projects.map((p) => {
        if (p.id === projectId) {
          const updatedTasks = p.tasks.map((t) => {
            if (t.id === taskId) {
              const updatedSubtasks = t.subtasks.filter(
                (s) => s.id !== subtaskId
              );
              return {
                ...t,
                subtasks: updatedSubtasks,
                status: calculateStatus(updatedSubtasks),
              };
            }
            return t;
          });
          return {
            ...p,
            tasks: updatedTasks,
            status: calculateStatus(updatedTasks),
          };
        }
        return p;
      }),
    })),

  updateSubtaskStatus: (
    projectId: string,
    taskId: string,
    subtaskId: string,
    status: Status
  ) =>
    set((state) => ({
      projects: state.projects.map((p) => {
        if (p.id === projectId) {
          const updatedTasks = p.tasks.map((t) => {
            if (t.id === taskId) {
              const updatedSubtasks = t.subtasks.map((s) =>
                s.id === subtaskId ? { ...s, status } : s
              );
              return {
                ...t,
                subtasks: updatedSubtasks,
                status: calculateStatus(updatedSubtasks),
              };
            }
            return t;
          });
          return {
            ...p,
            tasks: updatedTasks,
            status: calculateStatus(updatedTasks),
          };
        }
        return p;
      }),
    })),
}));
