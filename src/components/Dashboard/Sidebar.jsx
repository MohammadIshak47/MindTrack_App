import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaChartLine,
  FaSmile,
  FaTasks,
  FaLightbulb,
  FaSignOutAlt,
  FaChartBar,
} from "react-icons/fa";

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState({ full_name: "User", email: "user@example.com" });

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse user data", e);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const menu = [
    { name: "Overview", icon: FaHome, path: "/dashboard" },
    { name: "Habits", icon: FaTasks, path: "/habits" },
    { name: "Mood", icon: FaSmile, path: "/moods" },
    { name: "Productivity", icon: FaChartLine, path: "/productivity" },
    { name: "Analytics", icon: FaChartBar, path: "/analystics" },
    { name: "Insights", icon: FaLightbulb, path: "/insights" },
  ];

  return (
    <aside className="w-72 bg-white border-r border-gray-100 flex flex-col justify-between shadow-sm z-20 transition-all duration-300">
      {/* Top Section */}
      <div>
        {/* Logo / Header */}
        <div className="p-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">MindTrack</h1>
          <p className="text-gray-400 text-xs mt-1 tracking-wider uppercase font-medium">Personal Growth</p>
        </div>

        {/* Navigation Menu */}
        <nav className="mt-2 px-4 space-y-2">
          {menu.map(({ name, icon: Icon, path }) => {
            const isActive = location.pathname === path;
            return (
              <Link
                key={name}
                to={path}
                className={`flex items-center px-4 py-3.5 rounded-xl transition-all duration-200 group ${isActive
                    ? "bg-blue-50 text-blue-600 shadow-sm"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                  }`}
              >
                <Icon className={`mr-4 text-xl transition-colors ${isActive ? "text-blue-600" : "text-gray-400 group-hover:text-gray-600"}`} />
                <span className="font-medium">{name}</span>
                {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-600"></div>}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section (User Info + Logout) */}
      <div className="p-4 m-4 bg-gray-50 rounded-2xl border border-gray-100">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg shadow-md">
            {user.full_name ? user.full_name[0] : "U"}
          </div>
          <div className="overflow-hidden">
            <p className="font-semibold text-gray-800 truncate text-sm">{user.full_name}</p>
            <p className="text-xs text-gray-500 truncate" title={user.email}>{user.email}</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center justify-center w-full py-2.5 text-sm font-medium text-gray-600 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
        >
          <FaSignOutAlt className="mr-2" /> Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
