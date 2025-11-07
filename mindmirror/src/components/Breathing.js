import React, { useState, useEffect } from "react";
import "./Breathing.css";

const Breathing = () => {
  const steps = ["Inhale", "Hold", "Exhale"];
  const [currentStep, setCurrentStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [timeLeft, setTimeLeft] = useState(4);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      if (timeLeft > 1) {
        setTimeLeft((prev) => prev - 1);
      } else {
        setCurrentStep((prev) => (prev + 1) % steps.length);
        setTimeLeft(4);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isPaused]);

  const handlePause = () => setIsPaused(!isPaused);
  const handleReset = () => {
    setCurrentStep(0);
    setTimeLeft(4);
    setIsPaused(false);
  };

  return (
    <div className="breathing-page">
      <h1 className="breathing-title">Guided Breathing</h1>
      <p className="breathing-subtitle">
        Take a moment to center yourself. This simple box breathing exercise can help reduce stress and increase focus.
      </p>

      <div className="breathing-container">
        <div className={`breathing-circle ${steps[currentStep].toLowerCase()}`}>
          <h2>{steps[currentStep]}</h2>
        </div>

        <p className="breathing-instruction">
          Follow the rhythm to find your calm. Inhale through your nose, exhale through your mouth.
        </p>

        <div className="breathing-buttons">
          <button onClick={handlePause} className="pause-btn">
            {isPaused ? "Resume" : "Pause"}
          </button>
          <button onClick={handleReset} className="reset-btn">
            🔄 Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default Breathing;
