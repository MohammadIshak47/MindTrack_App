import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import api from "../../api/axios";

const moodIcons = {
  Terrible: "😞",
  Bad: "🙁",
  Okay: "😐",
  Good: "🙂",
  Excellent: "🤩",
};

const MoodSummaryPage = () => {
  const [todayMood, setTodayMood] = useState(null);
  const [moodHistory, setMoodHistory] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  /* -------------------------------------------------------------------------- */
  /* 🚀 Fetch today’s mood + recent history from backend                        */
  /* -------------------------------------------------------------------------- */
  const fetchMoodData = async () => {
    try {
      const response = await api.get("/moods/");
      const moods = response.data;

      setMoodHistory(moods);

      // find today’s mood (assuming created_at ISO date)
      const today = new Date().toISOString().split("T")[0];
      const todayLog = moods.find(
        (m) => m.created_at && m.created_at.startsWith(today)
      );
      setTodayMood(todayLog || null);
    } catch (err) {
      setError("Failed to fetch mood data. Check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMoodData();
  }, []);

  /* -------------------------------------------------------------------------- */
  /* 🎨 UI Layout                                                               */
  /* -------------------------------------------------------------------------- */
  if (loading)
    return (
      <div className="flex-1 flex items-center justify-center min-h-screen text-gray-500">
        Loading...
      </div>
    );

  return (
    <div className="flex-1 p-6 lg:p-10 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Mood Tracker</h1>
        <p className="text-gray-500 text-sm">How are you feeling today?</p>
      </div>

      {error && (
        <p className="text-red-500 bg-red-50 p-2 rounded mb-4 text-sm">{error}</p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Today’s Mood */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white p-6 rounded-2xl shadow-sm border flex flex-col items-center justify-center text-center"
        >
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Log Today&apos;s Mood
          </h2>

          {todayMood ? (
            <div>
              <p className="text-gray-600 mb-3">
                You&apos;ve already logged your mood today!
              </p>
              <div className="flex flex-col items-center">
                <span className="text-6xl mb-2">
                  {moodIcons[todayMood.mood] || "🙂"}
                </span>
                <p
                  className={`text-xl font-bold ${todayMood.mood === "Terrible"
                    ? "text-red-500"
                    : todayMood.mood === "Bad"
                      ? "text-orange-500"
                      : todayMood.mood === "Okay"
                        ? "text-yellow-500"
                        : todayMood.mood === "Good"
                          ? "text-green-500"
                          : "text-blue-500"
                    }`}
                >
                  {todayMood.mood}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-gray-500">You haven&apos;t logged today&apos;s mood yet.</p>
          )}
        </motion.div>

        {/* Right: Recent Mood History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="bg-white p-6 rounded-2xl shadow-sm border"
        >
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Recent Mood History
          </h2>

          {moodHistory.length === 0 ? (
            <p className="text-gray-500 text-sm">No mood logs yet</p>
          ) : (
            <ul className="space-y-3 max-h-[400px] overflow-y-auto">
              {moodHistory.map((mood) => (
                <motion.li
                  key={mood.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 border rounded-xl bg-gray-50 hover:bg-gray-100 transition"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">
                        {moodIcons[mood.mood] || "🙂"}
                      </span>
                      <div>
                        <p className="font-medium text-gray-800">{mood.mood}</p>
                        <p className="text-xs text-gray-500">
                          {new Date(mood.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    {mood.energy_level && (
                      <p className="text-xs text-gray-600">
                        Energy: {mood.energy_level}/5
                      </p>
                    )}
                  </div>
                </motion.li>
              ))}
            </ul>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default MoodSummaryPage;
