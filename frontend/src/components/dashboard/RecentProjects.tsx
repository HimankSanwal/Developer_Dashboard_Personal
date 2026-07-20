const projects = [
  {
    name: "Developer Dashboard",
    status: "In Progress",
  },
  {
    name: "URL Shortener",
    status: "Completed",
  },
  {
    name: "Expense Tracker",
    status: "Planning",
  },
];

const RecentProjects = () => {
  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 h-[420px]">
      <h2 className="text-xl font-semibold mb-4">
        Recent Projects
      </h2>

      <div className="space-y-4">
        {projects.map((project) => (
          <div
            key={project.name}
            className="flex justify-between items-center border-b border-slate-700 pb-2"
          >
            <span>{project.name}</span>

            <span className="text-cyan-400 text-sm">
              {project.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentProjects;