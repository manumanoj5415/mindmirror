// MoodSuggestions.js
import React, { useState } from "react";
import "./MoodSuggestions.css";

const moodData = {
  Happy: [
    { icon: "😊", title: "Share the positivity", text: "Call a friend or family member and share your good mood." },
    { icon: "🎶", title: "Plan something fun", text: "Organize an outing or activity you’ve been looking forward to." },
    { icon: "📘", title: "Practice gratitude", text: "Write down three things you are grateful for right now." },
  ],
  Sad: [
    { icon: "🤗", title: "Reach out", text: "Talk to someone you trust about how you feel." },
    { icon: "📝", title: "Journal it out", text: "Write down your emotions to help process them." },
    { icon: "🌿", title: "Go outside", text: "Take a short walk to refresh your mind." },
  ],
  Stressed: [
    { icon: "🧘", title: "Take deep breaths", text: "Try a 5-minute breathing exercise." },
    { icon: "📵", title: "Unplug", text: "Disconnect from your devices for 15 minutes." },
    { icon: "🎧", title: "Listen to calming music", text: "Play your favorite relaxing playlist." },
  ],
};

const MoodSuggestions = () => {
  const [selectedMood, setSelectedMood] = useState(null);

  return (
    <div className="mood-container">
      <h2>Select your mood:</h2>
      <div className="buttons">
        {Object.keys(moodData).map((mood) => (
          <button key={mood} onClick={() => setSelectedMood(mood)}>
            {mood}
          </button>
        ))}
      </div>

      {selectedMood && (
        <div className="modal">
          <div className="modal-content">
            <h3>You're feeling {selectedMood}. Here are some ideas:</h3>
            <p>Small actions can make a big difference. Try one of these activities.</p>

            {moodData[selectedMood].map((item, index) => (
              <div key={index} className="suggestion-card">
                <span className="icon">{item.icon}</span>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}

            <button className="close-btn" onClick={() => setSelectedMood(null)}>
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MoodSuggestions;
