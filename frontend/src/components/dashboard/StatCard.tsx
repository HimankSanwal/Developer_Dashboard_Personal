import type { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string;
  icon: ReactNode;
  color?: string;
}

const StatCard = ({
  title,
  value,
  icon,
  color = "text-cyan-400",
}: StatCardProps) => {
  return (
    <div className="bg-slate-800 rounded-xl p-8 shadow-md border border-slate-700 hover:border-cyan-500 transition-all duration-300">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-slate-400 text-sm">{title}</p>

          <h2 className="text-4xl font-bold mt-2">
            {value}
          </h2>
        </div>

        <div className={`text-4xl ${color}`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatCard;