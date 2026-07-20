import {
  FaGithub,
  FaCode,
  FaProjectDiagram,
  FaCog,
  FaHome,
} from "react-icons/fa";

const Sidebar = () => {
  return (
    <aside className="w-72 h-[calc(100vh-2rem)] m-4 rounded-2xl bg-slate-800 shadow-2xl flex flex-col">
      <div className="text-2xl font-bold p-6 border-b border-slate-700">
        DevBoard
      </div>

      <nav className="flex-1 mt-6">
        <ul className="space-y-2">

          <li className="flex items-center gap-3 px-6 py-3 hover:bg-slate-700 cursor-pointer">
            <FaHome />
            Dashboard
          </li>

          <li className="flex items-center gap-3 px-6 py-3 hover:bg-slate-700 cursor-pointer">
            <FaGithub />
            GitHub
          </li>

          <li className="flex items-center gap-3 px-6 py-3 hover:bg-slate-700 cursor-pointer">
            <FaCode />
            LeetCode
          </li>

          <li className="flex items-center gap-3 px-6 py-3 hover:bg-slate-700 cursor-pointer">
            <FaProjectDiagram />
            Projects
          </li>

          <li className="flex items-center gap-3 px-6 py-3 hover:bg-slate-700 cursor-pointer">
            <FaCog />
            Settings
          </li>

        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;