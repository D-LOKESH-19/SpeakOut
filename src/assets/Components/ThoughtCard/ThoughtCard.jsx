import React from "react";
import './ThoughtCard.css'
const moodStyles = {
  Happy: { bg: "#d4edda", emoji: "😊" },
  Sad: { bg: "#f8d7da", emoji: "😢" },
  Angry: { bg: "#f5c6cb", emoji: "😡" },
  Neutral: { bg: "#e2e3e5", emoji: "😐" },
};

const ThoughtCard = ({ thought, onClick, onDelete }) => {
  const style = moodStyles[thought.mood] || moodStyles.Neutral;

  return (
    <div
      className="thought-card"
      style={{ backgroundColor: style.bg }}
      onClick={onClick}
    >
      <div className="thought-text">
        {style.emoji} {thought.text}
      </div>

      <div className="thought-card-footer">
        <span>{new Date(thought.timestamp).toLocaleString()}</span>
        <button className="deleted-bin"
          onClick={(e) => {
            e.stopPropagation(); // Prevent card click
            onDelete(thought.id);
          }}
        >
          🗑
        </button>
      </div>
    </div>
  );
};

export default ThoughtCard;
