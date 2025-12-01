# MindTrack - Personal Growth Tracker

MindTrack is a comprehensive web application designed to help users track their habits, mood, and productivity. It provides actionable insights and analytics to foster personal growth and well-being.

## 🚀 Features

### Frontend (React + Vite)
-   **Dashboard**:
    -   Real-time overview of active habits, latest mood, and productivity scores.
    -   **Recent Activity** feed showing the latest mood and productivity logs.
    -   Dynamic greeting based on the time of day.
-   **Habit Tracking**:
    -   Create, view, and manage daily habits.
    -   Categorize habits (Personal, Work, Health, Study).
-   **Mood Tracker**:
    -   Log daily mood with energy levels and notes.
    -   Visual mood history with color-coded indicators.
-   **Productivity Tracker**:
    -   Log daily productivity scores (1-5), focus hours, and tasks completed.
    -   View recent productivity history.
-   **Analytics**:
    -   Interactive charts for Mood and Productivity trends (last 7 days).
    -   **Habits by Category** distribution.
    -   Summary statistics for total habits and entries.
-   **Insights**:
    -   Generate personalized insights based on your data.
    -   View detailed summaries of generated insights.
-   **Authentication**:
    -   Secure Login and Signup pages.
    -   Protected routes ensuring only authenticated users access the dashboard.
-   **UI/UX**:
    -   Modern, responsive design using **Tailwind CSS**.
    -   Smooth animations with **Framer Motion**.
    -   Interactive charts using **Recharts**.

### Backend (Django REST Framework)
-   **Authentication**: Token-based authentication system.
-   **API Endpoints**:
    -   `/api/auth/signup/` & `/api/auth/login/`: User registration and login.
    -   `/api/habits/`: CRUD operations for habits.
    -   `/api/moods/`: Log and retrieve mood entries.
    -   `/api/productivity/`: Log and retrieve productivity entries.
    -   `/api/insights/`: Generate and manage insights.
    -   `/api/analytics/`: Aggregated data for frontend charts (trends, summaries, recent activity).
-   **Database**: SQLite (default) for easy setup, scalable to PostgreSQL.

## 🛠️ Tech Stack

-   **Frontend**: React, Vite, Tailwind CSS, Framer Motion, Recharts, Axios, Lucide React.
-   **Backend**: Python, Django, Django REST Framework, Django CORS Headers.

## 📦 Installation & Running

### Prerequisites
-   Node.js (v16+)
-   Python (v3.8+)

### 1. Backend Setup

Navigate to the backend directory:
```bash
cd backend
```

Create a virtual environment:
```bash
# Windows
python -m venv venv
.\venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

Install dependencies:
```bash
pip install -r requirements.txt
```

Run migrations:
```bash
python manage.py migrate
```

Start the server:
```bash
python manage.py runserver
```
The backend will run at `http://127.0.0.1:8000/`.

### 2. Frontend Setup

Open a new terminal and navigate to the root directory (MindTrack_Frontend):
```bash
cd MindTrack_Frontend
```

Install dependencies:
```bash
npm install
```

Start the development server:
```bash
npm run dev
```
The frontend will run at `http://localhost:5173/`.

## 🔗 API Integration
The frontend is configured to communicate with the backend at `http://127.0.0.1:8000/api`. Ensure the backend server is running before using the application.

## 📝 License
This project is open-source and available for personal use.
