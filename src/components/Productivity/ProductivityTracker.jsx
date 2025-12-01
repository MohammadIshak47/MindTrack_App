import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/axios";

const ProductivityTracker = () => {
  const navigate = useNavigate();
  const [score, setScore] = useState(0);
  const [focusHours, setFocusHours] = useState("");
  const [tasks, setTasks] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (score === 0) {
      alert("Please select a productivity score.");
      return;
    }
    if (!focusHours || !tasks) {
      alert("Please enter focus hours and tasks completed.");
      return;
    }

    const data = {
      score: Number(score),
      focus_hours: Number(focusHours),
      tasks_completed: Number(tasks),
      notes,
    };

    try {
      await api.post("/productivity/", data); // backend API endpoint
      navigate("/productivitysummary");
    } catch (error) {
      console.error("Error logging productivity:", error.response || error);
      alert(`Failed to log productivity: ${error.response?.data?.detail || "Please try again."}`);
    }
  };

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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Form */}
          <motion.div
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8"
            whileHover={{ y: -2 }}
          >
            <h2 className="text-xl font-bold text-gray-800 mb-6">Log Today's Productivity</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Productivity Score */}
              <div>
                <p className="font-semibold text-sm text-gray-700 mb-3">
                  Productivity Score
                </p>
                <div className="flex space-x-3">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      type="button"
                      key={num}
                      onClick={() => setScore(num)}
                      className={`w-12 h-12 rounded-xl border transition-all duration-200 font-bold ${score === num
                        ? "bg-blue-600 text-white shadow-md shadow-blue-200 border-blue-600"
                        : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300"
                        }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
                <div className="flex justify-between text-xs text-gray-400 mt-2 px-1">
                  <span>Very Low</span>
                  <span>Very High</span>
                </div>
              </div>

              {/* Focus Hours & Tasks */}
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Focus Hours
                  </label>
                  <input
                    type="number"
                    value={focusHours}
                    onChange={(e) => setFocusHours(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-gray-50 focus:bg-white"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tasks Completed
                  </label>
                  <input
                    type="number"
                    value={tasks}
                    onChange={(e) => setTasks(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-gray-50 focus:bg-white"
                    placeholder="0"
                  />
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Notes (Optional)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="What did you accomplish today?"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 h-32 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none bg-gray-50 focus:bg-white"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3.5 rounded-xl transition shadow-lg shadow-blue-500/20"
              >
                Log Productivity
              </button>
            </form>
          </motion.div>

          {/* Right Card */}
          <motion.div
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col justify-center items-center text-center"
            whileHover={{ y: -2 }}
          >
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4 text-blue-500 text-2xl">
              📊
            </div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">Recent Activity</h2>
            <p className="text-gray-400 text-sm max-w-xs">
              Your recent productivity logs will appear here once you start tracking.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProductivityTracker;
