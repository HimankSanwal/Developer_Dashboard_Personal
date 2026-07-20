import StatCard from "../../components/dashboard/StatCard";
import ActivityChart from "../../components/dashboard/ActivityChart";
import RecentProjects from "../../components/dashboard/RecentProjects";
import DailyGoal from "../../components/dashboard/DailyGoal";

import {
  FaGithub,
  FaCode,
  FaProjectDiagram,
  FaFire,
} from "react-icons/fa";

const Dashboard = () => {
  return (
    <div>

      <h1 className="text-4xl font-bold mb-2">
        Dashboard
      </h1>

      <p className="text-slate-400 mt-2 mb-8">
        Welcome back! Here's an overview of your developer activity.
      </p>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mt-10">

        <StatCard
          title="Repositories"
          value="24"
          icon={<FaGithub />}
        />

        <StatCard
          title="LeetCode Solved"
          value="563"
          icon={<FaCode />}
        />

        <StatCard
          title="Projects"
          value="12"
          icon={<FaProjectDiagram />}
        />

        <StatCard
          title="Coding Streak"
          value="148 Days"
          icon={<FaFire />}
        />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mt-8">
            <div className="xl:col-span-2">
                <ActivityChart />
            </div>
                
            <RecentProjects />
        </div>

        <div className="mt-8">
            <DailyGoal />
        </div>

      </div>

    </div>
  );
};

export default Dashboard;