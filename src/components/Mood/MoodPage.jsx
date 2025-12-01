import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";

const moods = [
  { label: "Terrible", icon: "😞" },
  { label: "Bad", icon: "🙁" },
  { label: "Okay", icon: "😐" },
  { label: "Good", icon: "🙂" },
  { label: "Excellent", icon: "🤩" },
];

const energyLevels = [1, 2, 3, 4, 5];

const MoodPage = () => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [energy, setEnergy] = useState(null);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [todayMood, setTodayMood] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  /* -------------------------------------------------------------------------- */
  /* 🚀 Fetch today's mood                                                      */
  /* -------------------------------------------------------------------------- */
  const fetchMoods = async () => {
    try {
      const res = await api.get("/moods/");
      const data = res.data;
      const today = new Date().toISOString().split("T")[0];
      const todayLog = data.find(
        (m) => m.created_at && m.created_at.startsWith(today)
      );
      setTodayMood(todayLog || null);
    } catch {
      setError("Failed to fetch mood data. Check backend connection.");
    }
  };

  useEffect(() => {
    fetchMoods();
  }, []);

  /* -------------------------------------------------------------------------- */
  /* 🧠 Log new mood                                                            */
  /* -------------------------------------------------------------------------- */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedMood) return alert("Please select your mood.");

    const payload = {
      mood: selectedMood.label.toLowerCase(),
      energy_level: energy,
      notes,
    };

    try {
      setLoading(true);
      await api.post("/moods/", payload);
      navigate("/moodsummary"); // ✅ Redirect after successful log
    } catch (error) {
      console.error("Error logging mood:", error.response || error);
      alert(`Error logging mood: ${error.response?.data?.detail || "Please try again."}`);
    } finally {
      setLoading(false);
    }
  };

  /* -------------------------------------------------------------------------- */
  /* 🎨 Page Content                                                            */
  /* -------------------------------------------------------------------------- */
  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Mood Tracker</h1>
        <p className="text-gray-500 mt-1">How are you feeling today?</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Log Mood */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center"
        >
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Log Today&apos;s Mood
          </h2>

          {todayMood ? (
            <div className="text-center py-10">
              <p className="text-gray-600 mb-4 text-lg">
                You&apos;ve already logged your mood today!
              </p>
              <div className="flex flex-col items-center bg-gray-50 p-8 rounded-2xl border border-gray-100 inline-block mx-auto">
                <span className="text-7xl mb-4 drop-shadow-sm">
                  {moods.find((x) => x.label === todayMood.mood)?.icon || "🙂"}
                </span>
                <p
                  className={`text-2xl font-bold ${todayMood.mood === "Terrible"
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
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Mood Selector */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Your Mood
                </label>
                <div className="flex flex-wrap gap-3">
                  {moods.map((m) => (
                    <motion.button
                      key={m.label}
                      type="button"
                      onClick={() => setSelectedMood(m)}
                      whileTap={{ scale: 0.95 }}
                      whileHover={{ y: -2 }}
                      className={`flex flex-col items-center justify-center w-20 py-4 rounded-xl border transition-all duration-200 shadow-sm
                        ${selectedMood?.label === m.label
                          ? "bg-blue-50 border-blue-500 text-blue-600 ring-2 ring-blue-200"
                          : "bg-white hover:bg-gray-50 border-gray-200 text-gray-600"
                        }`}
                    >
                      <span className="text-3xl mb-1">{m.icon}</span>
                      <span className="text-xs font-medium">{m.label}</span>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Energy Level */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Energy Level (Optional)
                </label>
                <div className="flex gap-3">
                  {energyLevels.map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setEnergy(lvl)}
                      className={`flex-1 py-3 rounded-xl border transition-all duration-200 font-medium ${energy === lvl
                        ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-200"
                        : "bg-white hover:bg-gray-50 border-gray-200 text-gray-600"
                        }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Notes (Optional)
                </label>
                <textarea
                  placeholder="What's on your mind?"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:outline-none transition-all resize-none bg-gray-50 focus:bg-white"
                  rows="3"
                />
              </div>

              {/* Submit */}
              <motion.button
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl transition shadow-lg shadow-blue-500/20 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? "Logging..." : "Log Mood"}
              </motion.button>
            </form>
          )}
        </motion.div>

        {/* Right: Recent Mood */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col"
        >
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Recent Mood History
          </h2>
          {error ? (
            <p className="text-red-500 text-sm bg-red-50 p-4 rounded-xl border border-red-100">
              {error}
            </p>
          ) : todayMood ? (
            <ul className="space-y-4">
              <li className="flex items-center justify-between p-4 border border-gray-100 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-md transition-all duration-200">
                <div className="flex items-center gap-4">
                  <span className="text-3xl bg-white p-2 rounded-full shadow-sm">
                    {moods.find((x) => x.label === todayMood.mood)?.icon ||
                      "🙂"}
                  </span>
                  <div>
                    <p className="font-bold text-gray-800 text-lg">
                      {todayMood.mood}
                    </p>
                    {todayMood.energy_level && (
                      <div className="flex items-center gap-1 mt-1">
                        <div className="flex gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <div
                              key={i}
                              className={`w-1.5 h-1.5 rounded-full ${i < todayMood.energy_level ? 'bg-blue-500' : 'bg-gray-200'}`}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-gray-500 ml-2">Energy</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                    {new Date(todayMood.created_at).toLocaleDateString(undefined, { weekday: 'short' })}
                  </p>
                  <p className="text-sm font-semibold text-gray-600">
                    {new Date(todayMood.created_at).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}
                  </p>
                </div>
              </li>
            </ul>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-center p-6 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
              <span className="text-4xl mb-3 opacity-50">📅</span>
              <p className="text-gray-500 font-medium">
                No mood logged yet today.
              </p>
              <p className="text-gray-400 text-sm mt-1">
                Log your mood to see it appear here.
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default MoodPage;
