import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import AIJournal from "./components/AIJournal";
import Meditations from "./components/Meditations";
import Breathing from "./components/Breathing";
import Progress from "./components/Progress";
import Goals from "./components/Goals";
import Login from "./components/Login";
import Signup from "./components/Signup";
import "./App.css";

const ProtectedRoute = ({ children }) => {
  const loggedIn = localStorage.getItem("loggedIn") === "true";
  return loggedIn ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected routes */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <div className="app">
                <Sidebar />
                <div className="main-content">
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/journal" element={<AIJournal />} />
                    <Route path="/meditations" element={<Meditations />} />
                    <Route path="/breathing" element={<Breathing />} />
                    <Route path="/progress" element={<Progress />} />
                    <Route path="/goals" element={<Goals />} />
                  </Routes>
                </div>
              </div>
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
