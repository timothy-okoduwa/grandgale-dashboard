import { Project } from "@/types";

export const mockProjects: Project[] = [
  {
    id: "proj-1",
    title: "Website Redesign",
    status: "in-progress",
    tasks: [
      {
        id: "task-1",
        title: "Design Homepage",
        status: "completed",
        projectId: "proj-1",
        subtasks: [
          {
            id: "subtask-1",
            title: "Create wireframes",
            status: "completed",
            taskId: "task-1",
          },
          {
            id: "subtask-2",
            title: "Design mockups",
            status: "completed",
            taskId: "task-1",
          },
        ],
      },
      {
        id: "task-2",
        title: "Implement Navigation",
        status: "in-progress",
        projectId: "proj-1",
        subtasks: [
          {
            id: "subtask-3",
            title: "Build mobile menu",
            status: "completed",
            taskId: "task-2",
          },
          {
            id: "subtask-4",
            title: "Add dropdown functionality",
            status: "in-progress",
            taskId: "task-2",
          },
        ],
      },
      {
        id: "task-3",
        title: "Setup Footer",
        status: "todo",
        projectId: "proj-1",
        subtasks: [],
      },
    ],
  },
  {
    id: "proj-2",
    title: "Mobile App Development",
    status: "todo",
    tasks: [
      {
        id: "task-4",
        title: "User Authentication",
        status: "todo",
        projectId: "proj-2",
        subtasks: [
          {
            id: "subtask-5",
            title: "Implement login screen",
            status: "todo",
            taskId: "task-4",
          },
          {
            id: "subtask-6",
            title: "Add biometric auth",
            status: "todo",
            taskId: "task-4",
          },
        ],
      },
    ],
  },
  {
    id: "proj-3",
    title: "API Integration",
    status: "completed",
    tasks: [
      {
        id: "task-5",
        title: "Connect to REST API",
        status: "completed",
        projectId: "proj-3",
        subtasks: [
          {
            id: "subtask-7",
            title: "Setup axios",
            status: "completed",
            taskId: "task-5",
          },
          {
            id: "subtask-8",
            title: "Create API service layer",
            status: "completed",
            taskId: "task-5",
          },
        ],
      },
    ],
  },
];
