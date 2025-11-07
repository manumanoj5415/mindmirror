// src/components/MoodLog.js
import React from "react";
import { FaSmile, FaMeh, FaFrown, FaGrinAlt } from "react-icons/fa";

const MoodLog = ({ onMoodSelect, selectedMood }) => {
  const moods = [
    { label: "Happy", icon: <FaGrinAlt color="green" /> },
    { label: "Calm", icon: <FaSmile color="skyblue" /> },
    { label: "Okay", icon: <FaMeh color="orange" /> },
    { label: "Anxious", icon: <FaFrown color="tomato" /> },
  ];

  return (
    <div className="card mood-log">
      <h3>Quick Mood Log</h3>
      <p>Select a mood to get tailored suggestions.</p>
      <div className="mood-options">
        {moods.map((mood) => (
          <div
            key={mood.label}
            className={selectedMood === mood.label ? "selected" : ""}
            onClick={() => onMoodSelect(mood.label)}
            style={{
              cursor: "pointer",
              transform: selectedMood === mood.label ? "scale(1.1)" : "scale(1)",
              transition: "0.2s",
            }}
          >
            {mood.icon}
            <p>{mood.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MoodLog;
