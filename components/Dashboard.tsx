import ProjectList from "./ProjectList";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto py-8 px-4">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Project Dashboard
          </h1>
          <p className="text-gray-600">
            Manage your projects, tasks, and subtasks all in one place
          </p>
        </header>

        <ProjectList />
      </div>
    </div>
  );
}
