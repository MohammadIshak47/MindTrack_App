import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import api from "../../api/axios";

const HabitFormModal = ({ show, onClose, onCreated }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Personal",
    color: "#6366F1",
    frequency: "Daily",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleColorSelect = (color) => {
    setFormData({ ...formData, color });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const payload = {
        name: formData.title,
        description: formData.description,
        category: formData.category.toLowerCase(),
        frequency: formData.frequency.toLowerCase(),
      };
      const response = await api.post("/habits/", payload);
      onCreated(response.data);
      onClose();
    } catch (err) {
      alert("Error creating habit. Check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  const colors = [
    "#6366F1", "#A855F7", "#EC4899", "#F59E0B", "#10B981", "#06B6D4", "#3B82F6",
  ];

  return (
    <AnimatePresence>
      {show && (
        <>
          {/* Dim background */}
          <motion.div
            className="fixed inset-0 bg-black/40 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 50 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="fixed z-50 inset-0 flex items-center justify-center"
          >
            <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md mx-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-800">New Habit</h2>
                <button
                  onClick={onClose}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-sm text-gray-700 font-medium">Habit Name</label>
                  <input
                    type="text"
                    name="title"
                    placeholder="e.g., Morning Exercise"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    className="mt-1 w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-700 font-medium">Description</label>
                  <textarea
                    name="description"
                    placeholder="Optional description"
                    value={formData.description}
                    onChange={handleChange}
                    className="mt-1 w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-700 font-medium">Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="mt-1 w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <option>Personal</option>
                    <option>Work</option>
                    <option>Health</option>
                    <option>Study</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm text-gray-700 font-medium">Color</label>
                  <div className="flex gap-2 mt-2">
                    {colors.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => handleColorSelect(c)}
                        className={`w-8 h-8 rounded-lg border-2 ${formData.color === c ? "border-blue-600" : "border-transparent"
                          }`}
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm text-gray-700 font-medium">Frequency</label>
                  <select
                    name="frequency"
                    value={formData.frequency}
                    onChange={handleChange}
                    className="mt-1 w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    <option>Daily</option>
                    <option>Weekly</option>
                    <option>Monthly</option>
                  </select>
                </div>

                <div className="flex justify-end gap-3 mt-6">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg disabled:opacity-60"
                  >
                    {loading ? "Creating..." : "Create Habit"}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default HabitFormModal;
