const DailyGoal = () => {
  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <h2 className="text-xl font-semibold mb-4">
        Today's Coding Goal
      </h2>

      <ul className="space-y-5 text-lg">
        <li>✅ Solve 2 LeetCode problems</li>
        <li>⬜ Push one GitHub commit</li>
        <li>⬜ Review Spring Boot code</li>
      </ul>
    </div>
  );
};

export default DailyGoal;