import React, { useState } from "react";
import { FaPaperPlane } from "react-icons/fa";
import "./AIJournal.css";

const AIJournal = () => {
  const [messages, setMessages] = useState([
    { type: "bot", text: "Hello 👋 I'm your AI Journal. How are you feeling today?" },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { type: "user", text: input };
    setMessages([...messages, userMessage]);
    setInput("");
    setIsLoading(true);

    // Simulate AI response delay
    setTimeout(() => {
      const botResponses = [
        "That sounds interesting, tell me more about it.",
        "I understand how that feels. What made you feel this way?",
        "That’s a thoughtful reflection. How would you like to handle it?",
        "You’re doing great. Taking time to reflect is really valuable!",
        "I’m here to listen. What’s on your mind today?",
      ];

      const randomResponse =
        botResponses[Math.floor(Math.random() * botResponses.length)];

      setMessages((prev) => [...prev, { type: "bot", text: randomResponse }]);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="journal-container">
      <h1>AI Journal</h1>
      <p className="subtitle">
        Your private space to reflect and chat with your AI companion.
      </p>

      <div className="chat-box">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${msg.type === "user" ? "user" : "bot"}`}
          >
            {msg.text}
          </div>
        ))}

        {isLoading && <div className="message bot">Typing...</div>}
      </div>

      <div className="input-box">
        <input
          type="text"
          placeholder="Talk to your AI journal..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button onClick={handleSend}>
          <FaPaperPlane />
        </button>
      </div>
    </div>
  );
};

export default AIJournal;
