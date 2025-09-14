import React, { useEffect } from "react";
import "./MotivationPopup.css";

function MotivationPopup({ motivation, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => onClose(), 3000); // auto close after 4s
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="motivation-popup">
      <p className="popup-text">{motivation}</p>
      <div className="progress-bar"></div>
    </div>
  );
}

export default MotivationPopup;
