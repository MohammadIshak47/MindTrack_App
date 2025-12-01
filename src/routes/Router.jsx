import { createBrowserRouter, Navigate } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home/Home";
import Login from "../components/Auth/Login";
import Signup from "../components/Auth/Signup";
import Dashboard from "../components/Dashboard/Dashboard";
import HabitsPage from "../components/Habits/HabitsPage";
import MoodPage from "../components/Mood/MoodPage";
import MoodSummaryPage from "../components/Mood/MoodSummaryPage";
import ProductivityTracker from "../components/Productivity/ProductivityTracker";
import ProductivitySummary from "../components/Productivity/ProductivitySummary";
import Analytics from "../components/Analystics/Analytics";
import Insights from "../components/Insights/Insights";
import InsightsSummary from "../components/Insights/InsightsSummary";
import ProtectedRoute from "../components/Auth/ProtectedRoute";

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                path: "/",
                element: <Navigate to="/dashboard" replace />,
            },
            {
                path: "/login",
                element: <Login />,
            },
            {
                path: "/signup",
                element: <Signup />,
            },
            {
                element: <ProtectedRoute />,
                children: [
                    {
                        path: "/dashboard",
                        element: <Dashboard />,
                    },
                    {
                        path: "/habits",
                        element: <HabitsPage />,
                    },
                    {
                        path: "/moods",
                        element: <MoodPage />,
                    },
                    {
                        path: "/moodsummary",
                        element: <MoodSummaryPage />,
                    },
                    {
                        path: "/productivity",
                        element: <ProductivityTracker />,
                    },
                    {
                        path: "/productivitysummary",
                        element: <ProductivitySummary />,
                    },
                    {
                        path: "/analystics",
                        element: <Analytics />,
                    },
                    {
                        path: "/insights",
                        element: <Insights />,
                    },
                    {
                        path: "/insights/summary",
                        element: <InsightsSummary />,
                    },
                ],
            },
        ],
    },
]);

export default router;