import React, { useState } from "react";
import "./ThoughtPopup.css";

function ThoughtPopup({ thought, onClose, onUpdate }) {
  const [text, setText] = useState(thought.text);

  const handleSave = () => {
    onUpdate(thought.id, text);
    onClose();
  };

  const handleSpeak = () => {
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
  };

  const handleClose = () => {
    window.speechSynthesis.cancel();
    onClose();
  };

  return (
    <div className="popup-overlay">
      <div className="popup">
        <h3>{thought.mood} Mood</h3>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={4}
        />
        <div className="popup-buttons">
          <button onClick={handleSpeak}>🔊 Speak</button>
          <button onClick={handleSave}>💾 Save</button>
          <button onClick={handleClose}>✖ Close</button>
        </div>
      </div>
    </div>
  );
}

export default ThoughtPopup;
