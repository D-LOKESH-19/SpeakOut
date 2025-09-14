import React, { useEffect, useState } from "react";

function VoiceSelector({ selectedLang, setSelectedLang }) {
  const [voices, setVoices] = useState([]);

  useEffect(() => {
    const loadVoices = () => setVoices(window.speechSynthesis.getVoices());
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  return (
    <select value={selectedLang} onChange={(e) => setSelectedLang(e.target.value)}>
      {voices.map((voice, idx) => (
        <option key={idx} value={voice.lang}>
          {voice.name} ({voice.lang})
        </option>
      ))}
    </select>
  );
}

export default VoiceSelector;
