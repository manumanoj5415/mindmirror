import React, { useState } from "react";
import MoodModal from "./MoodModal";
import BeYou from "./BeYou";
import StressModal from "./StressModal";
import "./Dashboard.css";

const Dashboard = () => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [stress, setStress] = useState(50);
  const [showStressModal, setShowStressModal] = useState(false);

  const handleStressSubmit = () => {
    setShowStressModal(true);
  };

  return (
    <div className="dashboard">
      <h1>Welcome to Your Sanctuary</h1>
      <p className="subtitle">How are you feeling today?</p>

      <div className="card mood-log">
        <h3>Quick Mood Log</h3>
        <p>Select a mood to get some tailored suggestions.</p>
        <div className="mood-options">
          <div onClick={() => setSelectedMood("Happy")}>😊 <p>Happy</p></div>
          <div onClick={() => setSelectedMood("Calm")}>😌 <p>Calm</p></div>
          <div onClick={() => setSelectedMood("Okay")}>🙂 <p>Okay</p></div>
          <div onClick={() => setSelectedMood("Anxious")}>😟 <p>Anxious</p></div>
        </div>
      </div>

      <div className="dashboard-row">
        <div className="card stress-card">
          <div className="stress-header">
            <div className="icon-circle">⚡</div>
            <div>
              <h3>Log Your Stress</h3>
              <p>Slide to select your current stress level.</p>
            </div>
          </div>

          <input
            type="range"
            min="0"
            max="100"
            value={stress}
            onChange={(e) => setStress(Number(e.target.value))}
            className="stress-slider"
          />

          <div className="stress-labels">
            <span>Low</span>
            <span>Medium</span>
            <span>High</span>
          </div>

          <button className="submit-btn" onClick={handleStressSubmit}>
            Submit
          </button>
        </div>

        <BeYou />
      </div>

      <div className="dashboard-grid">
        <div className="card feature">
          <h3>📝 AI Journal</h3>
          <p>Your space to reflect. Chat with your AI companion to explore your thoughts and feelings.</p>
          <button>Open Journal</button>
        </div>

        <div className="card feature">
          <h3>🧘 Guided Meditations</h3>
          <p>Explore our library of guided sessions to calm your mind and body.</p>
          <button>Explore Meditations</button>
        </div>

        <div className="card feature">
          <h3>🌬️ Breathing Exercises</h3>
          <p>Follow simple guides to regulate your breathing and find instant relief.</p>
          <button>Start Breathing</button>
        </div>
      </div>

      <MoodModal mood={selectedMood} onClose={() => setSelectedMood(null)} />
      {showStressModal && (
        <StressModal
          level={stress}
          onClose={() => setShowStressModal(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;
