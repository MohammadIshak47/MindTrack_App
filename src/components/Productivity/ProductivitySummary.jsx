import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaChartLine, FaClock, FaCheckCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

const ProductivitySummary = () => {
  const navigate = useNavigate();
  const [productivityHistory, setProductivityHistory] = useState([]);
  const [todayStats, setTodayStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProductivity = async () => {
      try {
        const response = await api.get("/productivity/");
        const data = response.data;
        setProductivityHistory(data);

        const today = new Date().toISOString().split("T")[0];
        const todayEntry = data.find((entry) => entry.date === today);

        if (todayEntry) {
          setTodayStats({
            date: new Date(todayEntry.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
            score: todayEntry.score,
            focusHours: todayEntry.focus_hours,
            tasks: todayEntry.tasks_completed,
          });
        }
      } catch (error) {
        console.error("Error fetching productivity data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProductivity();
  }, []);

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        className="flex-1"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Productivity Tracker
        </h1>
        <p className="text-gray-500 mb-8">Track your daily productivity</p>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Card */}
            <motion.div
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8"
              whileHover={{ y: -2 }}
            >
              <h2 className="text-xl font-bold text-gray-800 mb-6">
                Log Today's Productivity
              </h2>

              {todayStats ? (
                <>
                  <div className="bg-green-50 text-green-700 px-4 py-3 rounded-xl mb-6 flex items-center">
                    <FaCheckCircle className="mr-2" />
                    <span className="font-medium">You've logged your productivity today!</span>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-blue-50 rounded-xl p-5 text-center transition-transform hover:scale-105">
                      <FaChartLine className="text-blue-600 mx-auto mb-3 text-2xl" />
                      <p className="text-2xl font-bold text-gray-800">{todayStats.score}</p>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mt-1">Score</p>
                    </div>

                    <div className="bg-orange-50 rounded-xl p-5 text-center transition-transform hover:scale-105">
                      <FaClock className="text-orange-600 mx-auto mb-3 text-2xl" />
                      <p className="text-2xl font-bold text-gray-800">{todayStats.focusHours}</p>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mt-1">Hours</p>
                    </div>

                    <div className="bg-green-50 rounded-xl p-5 text-center transition-transform hover:scale-105">
                      <FaCheckCircle className="text-green-600 mx-auto mb-3 text-2xl" />
                      <p className="text-2xl font-bold text-gray-800">{todayStats.tasks}</p>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mt-1">Tasks</p>
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400 text-2xl">
                    📝
                  </div>
                  <p className="text-gray-500 mb-6 font-medium">No log for today yet.</p>
                  <button
                    onClick={() => navigate("/productivity")}
                    className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-500/20"
                  >
                    Log Now
                  </button>
                </div>
              )}
            </motion.div>

            {/* Right Card */}
            <motion.div
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8"
              whileHover={{ y: -2 }}
            >
              <h2 className="text-xl font-bold text-gray-800 mb-6">Recent Activity</h2>
              {productivityHistory.length > 0 ? (
                <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
                  {productivityHistory.map((entry) => (
                    <div key={entry.id} className="flex justify-between items-center bg-gray-50 p-4 rounded-xl hover:bg-gray-100 transition-colors">
                      <div>
                        <p className="font-bold text-gray-800">
                          {new Date(entry.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                          {entry.focus_hours}h focus • {entry.tasks_completed} tasks
                        </p>
                      </div>
                      <div className="bg-white px-3 py-1 rounded-lg border border-gray-200 shadow-sm">
                        <p className="text-blue-600 font-bold text-sm">Score: {entry.score}/5</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-40 text-gray-400">
                  <p>No productivity logs yet</p>
                </div>
              )}
            </motion.div>
          </div>
        )}

        {todayStats && (
          <div className="mt-8 flex justify-end">
            <button
              onClick={() => navigate("/productivity")}
              className="bg-white text-gray-600 border border-gray-200 px-6 py-2.5 rounded-xl font-medium hover:bg-gray-50 hover:text-gray-900 transition"
            >
              Update Today's Log
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default ProductivitySummary;
