import React from "react";
import "./MoodModal.css";

const moodData = {
  Happy: [
    { icon: "💬", title: "Share the positivity", text: "Call a friend or family member and share your good mood." },
    { icon: "🎉", title: "Plan something fun", text: "Organize an outing or activity you’ve been looking forward to." },
    { icon: "📝", title: "Practice gratitude", text: "Write down three things you are grateful for right now." },
  ],
  Calm: [
    { icon: "🌿", title: "Breathe deeply", text: "Do a short meditation or breathing exercise to stay centered." },
    { icon: "🕯️", title: "Create calm space", text: "Light a candle or play soothing music." },
    { icon: "☕", title: "Slow moment", text: "Enjoy a warm drink without distractions." },
  ],
  Okay: [
    { icon: "🚶", title: "Go for a walk", text: "A few steps outdoors can clear your mind." },
    { icon: "📖", title: "Read a chapter", text: "Dive into a book or article that interests you." },
    { icon: "🎧", title: "Listen to music", text: "Pick a feel-good playlist." },
  ],
  Anxious: [
    { icon: "🧘", title: "Take deep breaths", text: "Inhale for 5 seconds, exhale for 5 seconds." },
    { icon: "✍️", title: "Journal your thoughts", text: "Write down what’s worrying you and what you can control." },
    { icon: "🚶", title: "Move your body", text: "Take a short walk to reset your mind." },
  ],
};

const MoodModal = ({ mood, onClose }) => {
  if (!mood) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <h3>You're feeling {mood}. Here are some ideas:</h3>
        <p>Small actions can make a big difference. Try one of these activities.</p>
        {moodData[mood].map((item, i) => (
          <div key={i} className="mood-card">
            <span className="mood-icon">{item.icon}</span>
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

export default MoodModal;
