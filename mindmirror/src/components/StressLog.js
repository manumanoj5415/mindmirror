// src/components/StressLog.js
import React, { useState } from "react";

const StressLog = ({ onStressChange }) => {
  const [level, setLevel] = useState(0);

  const handleChange = (e) => {
    const value = e.target.value;
    setLevel(value);
    onStressChange(value);
  };

  return (
    <div className="card stress-log">
      <h3>Log Your Stress</h3>
      <p>Slide to select your current stress level.</p>
      <input
        type="range"
        min="0"
        max="100"
        value={level}
        onChange={handleChange}
      />
      <div className="stress-labels">
        <span>Low</span>
        <span>Medium</span>
        <span>High</span>
      </div>
      <p>Current stress: {level}</p>
    </div>
  );
};

export default StressLog;
