import React, { useEffect, useState } from "react";
import DashboardCard from "./DashboardCard";
import { FaBullseye, FaSmile, FaChartLine, FaCalendar } from "react-icons/fa";
import { motion } from "framer-motion";
import api from "../../api/axios";

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get("/analytics/");
        setData(response.data);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const latestMood = data?.mood_trend?.length > 0 ? data.mood_trend[data.mood_trend.length - 1].mood : "No data";
  const avgEnergy = data?.summary?.avg_energy_last_7_days ? data.summary.avg_energy_last_7_days.toFixed(1) : "N/A";

  const cards = [
    { title: "Active Habits", value: data?.summary?.total_active_habits || "0", icon: FaBullseye, color: "bg-blue-600" },
    { title: "Latest Mood", value: latestMood, icon: FaSmile, color: "bg-green-500" },
    { title: "Avg Energy (7d)", value: avgEnergy, icon: FaChartLine, color: "bg-orange-500" },
    { title: "Productivity Entries", value: data?.summary?.productivity_entries_count || "0", icon: FaCalendar, color: "bg-purple-600" },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-800">Welcome Back!</h1>
        <p className="text-gray-500 mt-1">
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </motion.div>

      {/* Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {cards.map((card) => (
          <DashboardCard key={card.title} {...card} />
        ))}
      </div>

      {/* Recent Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
        >
          <h2 className="text-xl font-bold text-gray-800 mb-4">Habits by Category</h2>
          <ul className="space-y-3">
            {data?.habits_by_category?.map((item) => (
              <li key={item.category} className="flex items-center justify-between text-gray-700 p-3 bg-gray-50 rounded-xl">
                <div className="flex items-center capitalize font-medium">
                  <span className="h-2.5 w-2.5 bg-green-500 rounded-full mr-3"></span>
                  {item.category}
                </div>
                <span className="bg-white px-3 py-1 rounded-lg text-sm font-semibold text-gray-600 shadow-sm border border-gray-100">{item.count}</span>
              </li>
            )) || <p className="text-gray-500 text-sm">No habits found.</p>}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
        >
          <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h2>
          {/* Placeholder for now, could list recent entries if API provided them */}
          <div className="space-y-4">
            {data?.recent_activity?.length > 0 ? (
              data.recent_activity.map((activity, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl bg-white p-2 rounded-full shadow-sm">
                      {activity.type === 'mood' ? '😊' : '⚡'}
                    </span>
                    <div>
                      <p className="font-bold text-gray-800 capitalize text-sm">
                        {activity.type === 'mood' ? `${activity.mood} Mood` : `Productivity: ${activity.score}/5`}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(activity.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} • {new Date(activity.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                  {activity.type === 'mood' && activity.energy && (
                    <span className="text-xs font-medium bg-blue-50 text-blue-600 px-2.5 py-1 rounded-lg border border-blue-100">
                      Energy: {activity.energy}
                    </span>
                  )}
                  {activity.type === 'productivity' && (
                    <span className="text-xs font-medium bg-orange-50 text-orange-600 px-2.5 py-1 rounded-lg border border-orange-100">
                      {activity.tasks} Tasks
                    </span>
                  )}
                </div>
              ))
            ) : (
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 text-center">
                <p className="text-gray-500 text-sm">No recent activity found.</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
