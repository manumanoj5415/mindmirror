import React, { useState } from "react";
import "./Goals.css";
import { FaTrashAlt } from "react-icons/fa";

const Goals = () => {
  const [goals, setGoals] = useState([
    { id: 1, text: "Meditate for 5 minutes every morning", completed: false },
    { id: 2, text: "Write one thing I'm grateful for each day", completed: false },
    { id: 3, text: "Go for a 20-minute walk three times this week", completed: false },
  ]);

  const [newGoal, setNewGoal] = useState("");

  const handleAddGoal = () => {
    if (newGoal.trim() === "") return;
    const newGoalItem = {
      id: Date.now(),
      text: newGoal,
      completed: false,
    };
    setGoals([...goals, newGoalItem]);
    setNewGoal("");
  };

  const toggleGoal = (id) => {
    setGoals(
      goals.map((goal) =>
        goal.id === id ? { ...goal, completed: !goal.completed } : goal
      )
    );
  };

  const deleteGoal = (id) => {
    setGoals(goals.filter((goal) => goal.id !== id));
  };

  const completedGoals = goals.filter((g) => g.completed).length;

  return (
    <div className="goals-page">
      <h1 className="goals-title">Your Goals</h1>
      <p className="goals-subtitle">
        Set intentions and track your progress on the path to well-being.
      </p>

      {/* Add Goal Section */}
      <div className="set-goal-card">
        <h3>Set a New Goal</h3>
        <p>What is one small step you can take for your well-being?</p>

        <div className="goal-input-row">
          <input
            type="text"
            placeholder="e.g., Practice deep breathing for 2 minutes"
            value={newGoal}
            onChange={(e) => setNewGoal(e.target.value)}
          />
          <button onClick={handleAddGoal}>+ Add Goal</button>
        </div>
      </div>

      {/* Goals List */}
      <div className="goals-list-card">
        <h3>Your Goals</h3>
        <p>
          {completedGoals} of {goals.length} goals completed. Keep it up! 💪
        </p>

        <ul className="goal-list">
          {goals.map((goal) => (
            <li
              key={goal.id}
              className={`goal-item ${goal.completed ? "completed" : ""}`}
            >
              <div className="goal-left" onClick={() => toggleGoal(goal.id)}>
                <input
                  type="checkbox"
                  checked={goal.completed}
                  onChange={() => toggleGoal(goal.id)}
                />
                <span>{goal.text}</span>
              </div>

              {/* 🗑️ Delete Button */}
              <button
                className="delete-btn"
                onClick={() => deleteGoal(goal.id)}
                title="Delete Goal"
              >
                <FaTrashAlt />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Goals;
