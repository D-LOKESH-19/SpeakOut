// // import React, { useState } from "react";
// // import "./UserInputArea.css";

// // function InputArea({ onAddThought }) {
// //   const [input, setInput] = useState("");
// //   const [listening, setListening] = useState(false);

// //   const startListening = () => {
// //     const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
// //     if (!SpeechRecognition) {
// //       alert("Speech Recognition not supported ❌");
// //       return;
// //     }

// //     const recognition = new SpeechRecognition();
// //     recognition.lang = "en-US";
// //     recognition.continuous = false;

// //     recognition.onstart = () => setListening(true);
// //     recognition.onend = () => setListening(false);

// //     recognition.onresult = (event) => {
// //       const spokenText = event.results[0][0].transcript;
// //       setInput((prev) => prev + " " + spokenText);
// //     };

// //     recognition.start();
// //   };

// //   const handleSend = () => {
// //     if (!input.trim()) return;
// //     onAddThought(input.trim());
// //     setInput("");
// //   };

// //   return (
// //     <div className="input-area">
// //       <textarea
// //         placeholder="Type or speak your thought..."
// //         value={input}
// //         onChange={(e) => setInput(e.target.value)}
// //       />
// //       <div className="buttons">
// //         <button onClick={handleSend}>Send</button>
// //         <button onClick={startListening}>
// //           {listening ? "🎙 Listening..." : "🎤 Speak"}
// //         </button>
// //       </div>
// //     </div>
// //   );
// // }

// // export default InputArea;



// import React, { useState, useRef } from "react";
// import "./UserInputArea.css";

// function UserInputArea({ onAddThought }) {
//   const [input, setInput] = useState("");
//   const [listening, setListening] = useState(false);
//   const recognitionRef = useRef(null);

//   const startListening = () => {
//     const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
//     if (!SpeechRecognition) {
//       alert("Speech Recognition not supported ❌");
//       return;
//     }

//     if (!recognitionRef.current) {
//       recognitionRef.current = new SpeechRecognition();
//       recognitionRef.current.lang = "en-US";
//       recognitionRef.current.continuous = false;

//       recognitionRef.current.onstart = () => setListening(true);
//       recognitionRef.current.onend = () => setListening(false);

//       recognitionRef.current.onresult = (event) => {
//         const spokenText = event.results[0][0].transcript;
//         setInput((prev) => (prev ? prev + " " : "") + spokenText);
//       };
//     }

//     recognitionRef.current.start();
//   };

//   const handleSend = () => {
//     if (!input.trim()) return;
//     onAddThought(input.trim());
//     setInput("");
//   };

//   return (
//     <div className="user-input-fixed">
//       <div className="user-input-area">
//         <button className="mic-btn" onClick={startListening}>
//           {listening ? "🎙️" : "🎤"}
//         </button>
//         <input
//           type="text"
//           placeholder="Type your thought..."
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           onKeyDown={(e) => e.key === "Enter" && handleSend()}
//         />
//         <button className="send-btn" onClick={handleSend}>➡️</button>
//       </div>
//     </div>
//   );
// }

// export default UserInputArea;



import React, { useState, useRef } from "react";
import "./UserInputArea.css";

function UserInputArea({ onAddThought }) {
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);
  const [open, setOpen] = useState(false); // toggle state
  const recognitionRef = useRef(null);

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech Recognition not supported ❌");
      return;
    }

    if (!recognitionRef.current) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.lang = "en-US";
      recognitionRef.current.continuous = false;

      recognitionRef.current.onstart = () => setListening(true);
      recognitionRef.current.onend = () => setListening(false);

      recognitionRef.current.onresult = (event) => {
        const spokenText = event.results[0][0].transcript;
        setInput((prev) => (prev ? prev + " " : "") + spokenText);
      };
    }

    recognitionRef.current.start();
  };

  const handleSend = () => {
    if (!input.trim()) return;
    onAddThought(input.trim());
    setInput("");
  };

  return (
    <div className="user-input-fixed">
      {/* Toggle button always at right */}
      <button className="toggle-btn" onClick={() => setOpen((p) => !p)}>
        {open ? "✖" : "+"}
      </button>

      {/* Sliding input box (opens to the left) */}
      <div className={`user-input-wrapper ${open ? "open" : "closed"}`}>
        <div className="user-input-area">
          <button className="mic-btn" onClick={startListening}>
            {listening ? "🎙️" : "🎤"}
          </button>
          <input
            type="text"
            placeholder="Type your thought..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button className="send-btn" onClick={handleSend}>
            ➡️
          </button>
        </div>
      </div>
    </div>
  );
}

export default UserInputArea;
