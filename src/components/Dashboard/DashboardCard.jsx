import React from "react";
import { motion } from "framer-motion";

const DashboardCard = ({ title, value, icon: Icon, color }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    className="bg-white/60 backdrop-blur-md p-5 rounded-xl shadow-sm border border-white/50 flex-1"
  >
    <div className="flex items-center space-x-3">
      <div className={`p-3 rounded-lg ${color} text-white`}>
        <Icon className="text-xl" />
      </div>
      <div>
        <p className="text-gray-600 text-sm">{title}</p>
        <h3 className="text-lg font-semibold text-gray-800">{value}</h3>
      </div>
    </div>
  </motion.div>
);

export default DashboardCard;
