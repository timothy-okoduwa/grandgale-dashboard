import { useProjectStore } from "@/store/useProjectStore";
import ProjectItem from "./ProjectItem";
import AddItemButton from "./AddItemButton";

export default function ProjectList() {
  const {
    projects,
    addProject,
    updateProject,
    deleteProject,
    updateProjectStatus,
    addTask,
    updateTask,
    deleteTask,
    updateTaskStatus,
    addSubtask,
    updateSubtask,
    deleteSubtask,
    updateSubtaskStatus,
  } = useProjectStore();

  return (
    <div className="space-y-4">
      {projects.map((project) => (
        <ProjectItem
          key={project.id}
          project={project}
          onUpdateStatus={(status) => updateProjectStatus(project.id, status)}
          onUpdate={(title) => updateProject(project.id, title)}
          onDelete={() => deleteProject(project.id)}
          onAddTask={(title) => addTask(project.id, title)}
          onUpdateTask={(taskId, title) =>
            updateTask(project.id, taskId, title)
          }
          onDeleteTask={(taskId) => deleteTask(project.id, taskId)}
          onUpdateTaskStatus={(taskId, status) =>
            updateTaskStatus(project.id, taskId, status)
          }
          onAddSubtask={(taskId, title) =>
            addSubtask(project.id, taskId, title)
          }
          onUpdateSubtask={(taskId, subtaskId, title) =>
            updateSubtask(project.id, taskId, subtaskId, title)
          }
          onDeleteSubtask={(taskId, subtaskId) =>
            deleteSubtask(project.id, taskId, subtaskId)
          }
          onUpdateSubtaskStatus={(taskId, subtaskId, status) =>
            updateSubtaskStatus(project.id, taskId, subtaskId, status)
          }
        />
      ))}
      <AddItemButton
        onAdd={addProject}
        placeholder="Enter project name..."
        buttonText="Add Project"
      />
    </div>
  );
}
