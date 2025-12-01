import React, { useState } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";

import api from "../../api/axios";

const Insights = () => {
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  // Handle form input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit insight to backend (Flask/DRF/FastAPI)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/insights/", formData);
      console.log("Insight Created:", res.data);

      // Redirect to summary page with insight data
      navigate("/insights/summary", { state: { insight: res.data } });
    } catch (error) {
      console.error("Error creating insight:", error);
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
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Insights</h1>
            <p className="text-gray-500 mt-1">
              Generate and view your personalized insights
            </p>
          </div>

          {/* ✅ Generate Insight Button */}
          {!showForm && (
            <motion.button
              onClick={() => setShowForm(true)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-4 sm:mt-0 inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-all font-medium"
            >
              <Plus size={20} />
              Generate Insight
            </motion.button>
          )}
        </div>

        {/* ✅ Conditional Form Section */}
        {!showForm ? (
          <motion.div
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center flex flex-col items-center justify-center min-h-[400px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mb-6 text-blue-500">
              <span className="text-4xl">💡</span>
            </div>
            <p className="text-xl font-bold text-gray-800 mb-3">
              No insights yet
            </p>
            <p className="text-gray-500 max-w-md leading-relaxed">
              Keep tracking your habits, mood, and productivity to get
              personalized insights tailored just for you.
            </p>
          </motion.div>
        ) : (
          <motion.form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 max-w-2xl mx-auto mt-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
              Generate New Insight
            </h2>

            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                Title
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-gray-50 focus:bg-white"
                placeholder="Enter insight title"
                required
              />
            </div>

            <div className="mb-8">
              <label className="block text-gray-700 font-semibold mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="5"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-gray-50 focus:bg-white resize-none"
                placeholder="Write insight description..."
                required
              ></textarea>
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3.5 rounded-xl font-bold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg shadow-blue-500/20"
            >
              Generate Insight
            </motion.button>
          </motion.form>
        )}
      </motion.div>
    </div>
  );
};

export default Insights;
