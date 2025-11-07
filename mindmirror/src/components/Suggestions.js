// src/components/Suggestions.js
import React from "react";

const moodSuggestions = {
  Happy: ["Keep spreading positivity!", "Try writing a gratitude list."],
  Calm: ["Practice deep breathing for 5 mins.", "Listen to soft instrumental music."],
  Okay: ["Go for a short walk.", "Do a quick stretch."],
  Anxious: ["Try a mindfulness exercise.", "Journal your thoughts."],
};

const Suggestions = ({ mood, stressLevel }) => {
  const stressMessage =
    stressLevel < 30
      ? "You seem relaxed — keep it up!"
      : stressLevel < 70
      ? "Some tension detected — take a few deep breaths."
      : "High stress — consider meditation or a break.";

  return (
    <div className="card suggestions">
      <h3>Be You</h3>
      <p>Personalized suggestions based on your mood and stress.</p>

      {mood && (
        <>
          <h4>For Your Mood: {mood}</h4>
          <ul>
            {moodSuggestions[mood]?.map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </>
      )}

      <h4>Stress Insight</h4>
      <p>{stressMessage}</p>
    </div>
  );
};

export default Suggestions;
