import React from "react";
import "./Meditations.css";
import { FaPlay, FaSpa, FaMoon, FaSmileBeam } from "react-icons/fa";

const meditations = [
  {
    title: "Morning Gratitude",
    description: "Start your day with a positive mindset.",
    duration: "5 min",
    icon: <FaSmileBeam className="icon" />,
    image: "https://cdn-icons-png.flaticon.com/512/3014/3014731.png",
  },
  {
    title: "Stress Relief",
    description: "Let go of tension and find your calm.",
    duration: "10 min",
    icon: <FaSpa className="icon" />,
    image: "https://cdn-icons-png.flaticon.com/512/2927/2927540.png",
  },
  {
    title: "Deep Sleep",
    description: "Drift off into a restful night's sleep.",
    duration: "15 min",
    icon: <FaMoon className="icon" />,
    image: "https://cdn-icons-png.flaticon.com/512/869/869869.png",
  },
  {
    title: "Mindful Photography",
    description: "Capture calmness through your lens.",
    duration: "8 min",
    icon: <FaSmileBeam className="icon" />,
    image: "https://cdn-icons-png.flaticon.com/512/2921/2921822.png",
  },
  {
    title: "Walking Meditation",
    description: "Move with awareness and breathe freely.",
    duration: "7 min",
    icon: <FaSpa className="icon" />,
    image: "https://cdn-icons-png.flaticon.com/512/1829/1829582.png",
  },
  {
    title: "Rain Sounds",
    description: "Relax with soothing sounds of rainfall.",
    duration: "12 min",
    icon: <FaMoon className="icon" />,
    image: "https://cdn-icons-png.flaticon.com/512/639/639365.png",
  },
];

const Meditations = () => {
  return (
    <div className="meditation-page">
      <h1 className="meditation-title">Guided Meditations</h1>
      <p className="meditation-subtitle">
        Find a session to soothe your mind and soul.
      </p>

      <div className="meditation-grid">
        {meditations.map((session, index) => (
          <div className="meditation-card" key={index}>
            <div className="meditation-header">
              <img src={session.image} alt={session.title} className="meditation-img" />
            </div>
            <div className="card-content">
              <h3>{session.icon} {session.title}</h3>
              <p>{session.description}</p>
              <div className="card-footer">
                <span>{session.duration}</span>
                <button className="play-btn">
                  <FaPlay /> Play
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Meditations;
