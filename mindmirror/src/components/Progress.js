import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  ResponsiveContainer,
} from "recharts";
import "./Progress.css";

const moodData = [
  { day: "Mon", mood: 7 },
  { day: "Tue", mood: 6 },
  { day: "Wed", mood: 5 },
  { day: "Thu", mood: 8 },
  { day: "Fri", mood: 4 },
  { day: "Sat", mood: 6 },
  { day: "Sun", mood: 7 },
];

const stressData = [
  { day: "Mon", stress: 8 },
  { day: "Tue", stress: 7 },
  { day: "Wed", stress: 5 },
  { day: "Thu", stress: 9 },
  { day: "Fri", stress: 6 },
  { day: "Sat", stress: 4 },
  { day: "Sun", stress: 3 },
];

const sleepData = [
  { day: "Mon", hours: 6 },
  { day: "Tue", hours: 7 },
  { day: "Wed", hours: 5 },
  { day: "Thu", hours: 8 },
  { day: "Fri", hours: 7 },
  { day: "Sat", hours: 9 },
  { day: "Sun", hours: 8 },
];

const goalData = [
  { name: "Completed", value: 4 },
  { name: "Remaining", value: 1 },
];

const Progress = () => {
  return (
    <div className="progress-page">
      <h1 className="progress-title">Your Progress</h1>
      <p className="progress-subtitle">
        Celebrate your journey. Here's a look at your progress over time.
      </p>

      <div className="progress-grid">
        {/* Weekly Mood Trend */}
        <div className="chart-card">
          <h3>Weekly Mood Trend</h3>
          <p>A look at your mood fluctuations over the past week.</p>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={moodData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis domain={[0, 10]} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="mood"
                stroke="#8b5cf6"
                strokeWidth={3}
                dot={{ r: 6 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly Stress Levels */}
        <div className="chart-card">
          <h3>Weekly Stress Levels</h3>
          <p>Your reported stress levels over the last 7 days.</p>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={stressData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis domain={[0, 10]} />
              <Tooltip />
              <Bar dataKey="stress" fill="#60a5fa" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Sleep Schedule */}
        <div className="chart-card">
          <h3>Weekly Sleep Schedule</h3>
          <p>A look at your sleep patterns over the past week.</p>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={sleepData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis domain={[0, 10]} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="hours"
                stroke="#34d399"
                strokeWidth={3}
                dot={{ r: 6 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Goal Completion */}
        <div className="chart-card">
          <h3>Goal Completion</h3>
          <p>Your progress towards your mental wellness goals.</p>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={goalData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis domain={[0, 5]} />
              <Tooltip />
              <Bar dataKey="value" fill="#a78bfa" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <p className="goal-text">4 of 5 goals completed 🎯</p>
        </div>
      </div>
    </div>
  );
};

export default Progress;
