import React from "react";
import "./StressModal.css";

const stressData = {
  low: [
    { icon: "🧘", title: "Savor the moment", text: "Take a few deep breaths and appreciate the feeling of calm." },
    { icon: "🎨", title: "Creative outlet", text: "Spend a few minutes doodling, writing, or engaging in a creative hobby." },
    { icon: "🗓️", title: "Plan ahead", text: "Use this clear state of mind to plan something you’re looking forward to." },
  ],
  medium: [
    { icon: "💬", title: "Talk to someone", text: "Share your thoughts with a friend or family member." },
    { icon: "🚶", title: "Take a short walk", text: "Go for a few minutes outdoors to reset and breathe fresh air." },
    { icon: "☕", title: "Take a break", text: "Pause and have a mindful moment with your favorite drink." },
  ],
  high: [
    { icon: "🌬️", title: "Deep breathing", text: "Inhale deeply for 4 seconds, hold, then exhale slowly for 4 seconds." },
    { icon: "📓", title: "Journal it out", text: "Write down what’s stressing you and list one small step to manage it." },
    { icon: "🎵", title: "Relax with music", text: "Listen to calming or instrumental tunes for 5–10 minutes." },
  ],
};

const StressModal = ({ level, onClose }) => {
  if (level === null) return null;

  let stressLevel = "low";
  if (level >= 35 && level < 70) stressLevel = "medium";
  else if (level >= 70) stressLevel = "high";

  const suggestions = stressData[stressLevel];

  const titles = {
    low: "You're feeling low stress. That's great!",
    medium: "You're feeling moderate stress. Take it easy!",
    high: "You're feeling high stress. Let's calm down.",
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <h3>{titles[stressLevel]}</h3>
        <p>Here are some activities to maintain or improve your well-being.</p>

        {suggestions.map((item, index) => (
          <div key={index} className="stress-card">
            <span className="stress-icon">{item.icon}</span>
            <div>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </div>
          </div>
        ))}

        <button className="close-btn" onClick={onClose}>Got it</button>
      </div>
    </div>
  );
};

export default StressModal;
