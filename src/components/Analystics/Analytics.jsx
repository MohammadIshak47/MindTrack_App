import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import api from "../../api/axios"; // for DRF / FastAPI / Flask API

const Analytics = () => {
  const [moodTrend, setMoodTrend] = useState([]);
  const [productivityTrend, setProductivityTrend] = useState([]);
  const [habitsByCategory, setHabitsByCategory] = useState([]);
  const [summary, setSummary] = useState({
    totalHabits: 0,
    moodEntries: 0,
    productivityEntries: 0,
    avgMood: 0,
  });

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await api.get("/analytics/"); // Your backend endpoint
        setMoodTrend(res.data.mood_trend);
        setProductivityTrend(res.data.productivity_trend);
        setHabitsByCategory(res.data.habits_by_category);
        setSummary({
          totalHabits: res.data.summary.total_active_habits,
          moodEntries: res.data.summary.mood_entries_count,
          productivityEntries: res.data.summary.productivity_entries_count,
          avgMood: res.data.summary.avg_energy_last_7_days,
        });
      } catch (error) {
        console.error("Failed to fetch analytics:", error);
      }
    };
    fetchAnalytics();
  }, []);

  // Dummy fallback data for UI testing
  const moodData =
    moodTrend.length > 0
      ? moodTrend
      : [
        { day: "Sat", mood: 2 },
        { day: "Sun", mood: 3 },
        { day: "Mon", mood: 4 },
        { day: "Tue", mood: 3 },
        { day: "Wed", mood: 2 },
        { day: "Thu", mood: 4 },
        { day: "Fri", mood: 5 },
      ];

  const productivityData =
    productivityTrend.length > 0
      ? productivityTrend
      : [
        { day: "Sat", productivity: 1 },
        { day: "Sun", productivity: 2 },
        { day: "Mon", productivity: 3 },
        { day: "Tue", productivity: 2 },
        { day: "Wed", productivity: 4 },
        { day: "Thu", productivity: 3 },
        { day: "Fri", productivity: 5 },
      ];

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        className="flex-1"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {/* Header */}
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Analytics</h1>
        <p className="text-gray-500 mb-8">Your progress over time</p>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Mood Trend */}
          <motion.div
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
            whileHover={{ y: -2 }}
          >
            <h2 className="font-bold text-lg mb-6 text-gray-800">
              Mood Trend (7 Days)
            </h2>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={moodData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Line
                  type="monotone"
                  dataKey="energy_level"
                  stroke="#16a34a"
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#16a34a', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Productivity Trend */}
          <motion.div
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6"
            whileHover={{ y: -2 }}
          >
            <h2 className="font-bold text-lg mb-6 text-gray-800">
              Productivity Trend (7 Days)
            </h2>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={productivityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#f59e0b"
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#f59e0b', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Habits by Category */}
          <motion.div
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:col-span-1"
            whileHover={{ y: -2 }}
          >
            <h2 className="font-bold text-lg mb-4 text-gray-800">Habits by Category</h2>
            {habitsByCategory.length > 0 ? (
              <ul className="space-y-3">
                {habitsByCategory.map((item) => (
                  <li key={item.category} className="flex items-center justify-between text-gray-700 p-3 bg-gray-50 rounded-xl">
                    <div className="flex items-center capitalize font-medium">
                      <span className={`h-2.5 w-2.5 rounded-full mr-3 ${item.category === 'health' ? 'bg-green-500' :
                          item.category === 'work' ? 'bg-blue-500' :
                            item.category === 'study' ? 'bg-purple-500' : 'bg-orange-500'
                        }`}></span>
                      {item.category}
                    </div>
                    <span className="bg-white px-3 py-1 rounded-lg text-sm font-semibold text-gray-600 shadow-sm border border-gray-100">
                      {item.count}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex items-center justify-center h-40 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                <p className="text-gray-400 text-sm text-center">
                  No habits to display
                </p>
              </div>
            )}
          </motion.div>

          {/* Summary Statistics */}
          <motion.div
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:col-span-1"
            whileHover={{ y: -2 }}
          >
            <h2 className="font-bold text-lg mb-4 text-gray-800">Summary Statistics</h2>

            <div className="space-y-4">
              <div className="bg-blue-50 text-blue-700 font-medium px-5 py-3 rounded-xl flex justify-between items-center">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  Total Active Habits
                </span>
                <span className="text-lg font-bold">{summary.totalHabits}</span>
              </div>

              <div className="bg-green-50 text-green-700 font-medium px-5 py-3 rounded-xl flex justify-between items-center">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  Mood Entries
                </span>
                <span className="text-lg font-bold">{summary.moodEntries}</span>
              </div>

              <div className="bg-orange-50 text-orange-700 font-medium px-5 py-3 rounded-xl flex justify-between items-center">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                  Productivity Entries
                </span>
                <span className="text-lg font-bold">{summary.productivityEntries}</span>
              </div>

              <div className="bg-purple-50 text-purple-700 font-medium px-5 py-3 rounded-xl flex justify-between items-center">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                  Avg Mood (7d)
                </span>
                <span className="text-lg font-bold">{summary.avgMood}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Analytics;
