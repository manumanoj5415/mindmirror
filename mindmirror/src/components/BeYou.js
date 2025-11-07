import React, { useState } from "react";
import "./BeYou.css";
import { FaBook, FaLightbulb } from "react-icons/fa";

const BeYou = () => {
  const [openSection, setOpenSection] = useState("");

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? "" : section);
  };

  return (
    <div className="card beyou-card">
      <div className="beyou-header">
        <div className="icon-box">
          <FaBook size={20} color="#6c63ff" />
        </div>
        <div>
          <h3>Be You</h3>
          <p>Suggestions for your well-being.</p>
        </div>
      </div>

      {/* Book Suggestions */}
      <h4 className="section-title">📚 Book Suggestion</h4>

      {/* Happiness Section */}
      <div className="dropdown">
        <button onClick={() => toggleSection("happiness")} className="dropdown-btn">
          Fond of Happiness {openSection === "happiness" ? "▲" : "▼"}
        </button>
        {openSection === "happiness" && (
          <div className="dropdown-content">
            <ul>
              <li>"Atomic Habits" by James Clear</li>
              <li>"You Become What You Think" by Shubham Kumar Singh</li>
              <li>"The Art of Happiness" by Dalai Lama (Howard C. Cutler)</li>
            </ul>
          </div>
        )}
      </div>

      {/* Solitude Section */}
      <div className="dropdown">
        <button onClick={() => toggleSection("solitude")} className="dropdown-btn">
          Solitude {openSection === "solitude" ? "▲" : "▼"}
        </button>
        {openSection === "solitude" && (
          <div className="dropdown-content">
            <ul>
              <li>"Solitude: In Pursuit of a Singular Life" by Michael Harris</li>
              <li>"The Lonely City" by Olivia Laing</li>
            </ul>
          </div>
        )}
      </div>

      {/* Overthinking Section */}
      <div className="dropdown">
        <button onClick={() => toggleSection("overthinking")} className="dropdown-btn">
          Overthinking {openSection === "overthinking" ? "▲" : "▼"}
        </button>
        {openSection === "overthinking" && (
          <div className="dropdown-content">
            <ul>
              <li>"Stop Overthinking" by Nick Trenton</li>
              <li>"Unf*ck Your Brain" by Faith G. Harper</li>
            </ul>
          </div>
        )}
      </div>

      {/* Depression/Anxiety Section */}
      <div className="dropdown">
        <button onClick={() => toggleSection("depression")} className="dropdown-btn">
          Depression/Anxiety {openSection === "depression" ? "▲" : "▼"}
        </button>
        {openSection === "depression" && (
          <div className="dropdown-content">
            <ul>
              <li>"Reasons to Stay Alive" by Matt Haig</li>
              <li>"The Happiness Trap" by Russ Harris</li>
            </ul>
          </div>
        )}
      </div>

      {/* Other Suggestions */}
      <h4 className="section-title">
        <FaLightbulb color="#6c63ff" /> Other Suggestions
      </h4>

      <div className="dropdown">
        <button onClick={() => toggleSection("other")} className="dropdown-btn">
          More Ideas {openSection === "other" ? "▲" : "▼"}
        </button>
        {openSection === "other" && (
          <div className="dropdown-content">
            <ul>
              <li>🗣 Talk It Out (Share your thoughts with a trusted person)</li>
              <li>🎨 Art or Photography (Express your emotions creatively)</li>
              <li>🌿 Cooking or Gardening (Mindful actions bring calm)</li>
              <li>🛌 Sleep well (7–8 hours)</li>
              <li>📵 Reduce screen time (especially before bed)</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default BeYou;
