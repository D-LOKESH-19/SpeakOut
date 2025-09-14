import React from "react";
import "./ThoughtsHolder.css";
import ThoughtCard from "../ThoughtCard/ThoughtCard";

function ThoughtsHolder({ thoughts, onSelectThought, onDelete }) {
  return (
    <div className="thoughts-holder">
      <h2>Recent Thoughts</h2>
      <div className="thoughts-grid">
        {thoughts.length > 0 ? (
          thoughts.map((thought) => (
            <ThoughtCard
              key={thought.id}
              thought={thought}
              onClick={() => onSelectThought(thought)}
              onDelete={onDelete}
            />
          ))
        ) : (
          <div className="empty-message">✨ No thoughts found ✨</div>
        )}
      </div>
    </div>
  );
}

export default ThoughtsHolder;
