import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const InsightsSummary = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const insight = state?.insight;

  if (!insight) {
    return (
      <div className="max-w-7xl mx-auto flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400 text-3xl">
            🔍
          </div>
          <p className="text-gray-500 text-lg font-medium">
            No insight data found. Please generate an insight first.
          </p>
          <button
            onClick={() => navigate("/insights")}
            className="mt-6 text-blue-600 font-medium hover:text-blue-700 hover:underline"
          >
            Go to Insights
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        className="flex-1"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          Insight Summary
        </h1>

        <motion.div
          className="bg-white rounded-2xl shadow-lg border border-gray-100 p-10 max-w-3xl mx-auto relative overflow-hidden"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-purple-500"></div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            {insight.title}
          </h2>

          <div className="prose prose-blue max-w-none mb-8 text-gray-600 leading-relaxed">
            {insight.description}
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-gray-100">
            <p className="text-gray-400 text-sm font-medium">
              Generated on {new Date(insight.created_at).toLocaleDateString()} at {new Date(insight.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </p>

            <motion.button
              onClick={() => navigate("/insights")}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-gray-50 text-gray-700 px-6 py-2.5 rounded-xl font-medium hover:bg-gray-100 transition-all border border-gray-200"
            >
              Back to Insights
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default InsightsSummary;
