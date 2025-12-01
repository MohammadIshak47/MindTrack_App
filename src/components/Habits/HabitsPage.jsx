import HabitFormModal from "./HabitFormModal";
import { useState, useEffect } from "react";
import api from "../../api/axios";
import { motion } from "framer-motion";
import { Plus, Trash2 } from "lucide-react";

const HabitsPage = () => {
  const [showModal, setShowModal] = useState(false);
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHabits();
  }, []);

  const fetchHabits = async () => {
    try {
      const response = await api.get("/habits/");
      setHabits(response.data);
    } catch (error) {
      console.error("Error fetching habits:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleHabitCreated = (newHabit) => {
    setHabits((prev) => [newHabit, ...prev]);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this habit?")) {
      try {
        await api.delete(`/habits/${id}/`);
        setHabits((prev) => prev.filter((h) => h.id !== id));
      } catch (error) {
        console.error("Error deleting habit:", error);
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Habits</h1>
          <p className="text-gray-500 mt-1">Track your daily habits and build consistency</p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl transition shadow-lg shadow-blue-600/20 font-medium"
        >
          <Plus size={18} /> New Habit
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : habits.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
          <p className="text-gray-500 text-lg">No habits found. Create one to get started!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {habits.map((habit) => (
            <motion.div
              key={habit.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -5 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between transition-all hover:shadow-md"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-600 capitalize border border-blue-100`}>
                    {habit.category}
                  </span>
                  <button onClick={() => handleDelete(habit.id)} className="text-gray-400 hover:text-red-500 transition-colors p-1 hover:bg-red-50 rounded-lg">
                    <Trash2 size={18} />
                  </button>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{habit.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{habit.description}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-gray-50 flex justify-between items-center text-sm text-gray-500 font-medium">
                <span className="capitalize flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-gray-300"></span>
                  {habit.frequency}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Modal */}
      <HabitFormModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onCreated={handleHabitCreated}
      />
    </div>
  );
};

export default HabitsPage;