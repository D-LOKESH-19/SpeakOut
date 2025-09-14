import React, { useState ,useEffect} from "react";
import "./index.css";

import UserInputArea from "./assets/Components/UserInputArea/UserInputArea";
import ThoughtsHolder from "./assets/Components/ThoughtsHolder/ThoughtsHolder";
import ThoughtPopup from "./assets/Components/ThoughtPopup/ThoughtPopup";
import MotivationPopup from "./assets/Components/MotivationPopup/MotivationPopup";

// Mood keywords
const moodKeywords = {
  Happy: [
    "happy","joy","excited","glad","cheerful","delighted","smile","fun","good","yay",
    "won","success","victory","proud","amazing","fantastic","great","awesome","thrilled",
    "ecstatic","overjoyed","blessed","laughing","hurray","elated","grateful","joyful",
    "content","celebration","top","amazed","best day","fantabulous","positive vibes","yayyy",
    "smiley","wonderful","wonder","amazing day","feeling good","excellent","super","fantasy",
    "cheer up","feeling awesome","yay me","high spirits","cheery","perfect","smiling","exciting",
    "over the moon","on cloud nine","jubilant","gleeful","radiant","sparkling","euphoric",
    "thrilled to bits","blissful","joyous","ecstasy","chipper","merry","upbeat","lively",
    "sunny","sanguine","optimistic","grin","beaming","sparkle","elation","good vibes",
    "winning","contented","jolly","cheer","glee","tickled","smiles","heartwarming","fantastic day","like u",
    "love u","excitement","laughed","helped me","help"
  ],
  Sad: [
    "miss u","sad","depressed","lonely","upset","down","unhappy","heartbroken","miserable","fed up",
    "disappointed","cry","sorrow","pain","gloomy","lost","disheartened","tired","helpless",
    "angsty","regret","hurt","sadness","tears","blue","unlucky","frustrated","broken","exhausted",
    "worried","overwhelmed","anxious","bummed","dejected","loneliness","trouble","moping",
    "feeling down","tragic","stressed","wounded","dismal","discouraged","grief","melancholy",
    "heartache","blues","low","sick","brokenhearted","hopeless","upset mood","bad day","gloom",
    "mournful","forlorn","despair","melancholic","woeful","dejected","disheartened","somber",
    "crying","tearful","painful","downhearted","heavy-hearted","morose","grieving","tragic mood",
    "distressed","lost cause","sad vibes","broken spirit","dark mood","bleak","heartbroken af",
    "lonely af","unlucky day","disheartened af","feeling low","bad vibes" ,"die","death","miss","alone"," why can't","lost"
  ],
  Angry: [
    "angry","mad","furious","annoyed","frustrated","irritated","rage","hate","upset",
    "annoying","pissed","grumpy","resentful","outraged","boiling","offended","mad at",
    "irate","heated","fuming","infuriated","ticked off","rageful","hostile","disgusted",
    "vexed","cross","wrath","fury","enraged","miffed","annoy","bothered","exasperated",
    "hateful","frustration","rant","resentment","madness","outrage","furor","storm",
    "angry mood","annoyance","rage mode","pique","heated mood","tempers","anger issues",
    "kill","killing","destroy","smash","beat","fight","screw you","shut up","idiot","stupid","hate you",
    "goona","gonna","f***","damn","ragequit","angry af","furious af","mad af","triggered",
    "boiling mad","heated af","pissed off","ranting","blowing up","exploding","fuming af",
    "irritated af","flipping mad","blow up","rant mode","freaking angry","enraged af","why can't","messed up",
    "irritating","crashed"
  ],
  Neutral: [
    "okay","fine","meh","neutral","so-so","average","nothing","normal","calm","alright",
    "not bad","tired","sleepy","indifferent","boring","nothing much","just okay","normal day",
    "meh mood","chill","balanced","fineish","so-so mood","okayish","mild","content","average day",
    "medium","neutral mood","plain","regular","average vibe","middle","moderate","unchanged",
    "steady","calmness","normal state","neutral state","okay mood","stable","fine mood","average vibes",
    "so-so vibe","no strong feelings","meh af","just meh","alrighty","average joe","nothing special",
    "so-so day","calm af","fine af","steady mood","not much","routine","same old","boring af",
    "indifferent af","neutral af","plain af","average af","just normal","uneventful","nothing new",
    "cool","meh vibes","neither"
  ]
};

// Flatten keywords
const keywordMap = {};
for (const [mood, words] of Object.entries(moodKeywords)) {
  words.forEach(w => keywordMap[w.toLowerCase()] = mood);
}

// Emoji mapping (optional)
const emojiMoodMap = {
  "😀":"Happy","😃":"Happy","😄":"Happy","😆":"Happy","😅":"Happy",
  "😂":"Happy","🤣":"Happy","😊":"Happy","😇":"Happy",
  "😢":"Sad","😭":"Sad","😞":"Sad","😔":"Sad",
  "😡":"Angry","🤬":"Angry","😠":"Angry",
  "😐":"Neutral","😑":"Neutral","😶":"Neutral"
};

// Normalize text: lowercase and reduce repeated letters
const normalizeText = (text) => {
  if (!text) return "";
  let normalized = text.toLowerCase();
  // Reduce repeated letters to max 2 (e.g., "kiiillll" → "kill")
  normalized = normalized.replace(/(\w)\1{2,}/g, "$1$1");
  return normalized;
};

// Detect mood
const detectMood = (text) => {
  const normalized = normalizeText(text);
  const scores = { Happy: 0, Sad: 0, Angry: 0, Neutral: 0 };

  // Keyword check
  for (const [keyword, mood] of Object.entries(keywordMap)) {
    if (normalized.includes(keyword)) scores[mood] += 2;
  }

  // Emoji check
  for (const char of text) {
    if (emojiMoodMap[char]) scores[emojiMoodMap[char]] += 3;
  }

  // Determine max mood
  let maxMood = "Neutral", maxScore = 0;
  for (const [mood, score] of Object.entries(scores)) {
    if (score > maxScore) { maxScore = score; maxMood = mood; }
  }
  return maxMood;
};


// Motivational messages - friendlier & humorous
const motivationalMessages = {
  Happy: [
    "Keep shining! 😊 The world loves your sparkle!",
    "Your happiness is contagious! Spread those good vibes 🌟",
    "Smile big, live big! And maybe dance a little 💃🕺",
    "You’re amazing! Even your coffee thinks so ☕😎",
    "Keep being awesome! Remember: laughter is free therapy 😆",
    "High five! 🖐 Happiness looks good on you!",
    "Your joy is like sunshine on a Monday morning ☀️"
  ],
  Sad: [
    "Hey, it's okay to feel sad. Even superheroes need breaks 🦸‍♂️",
    "Tomorrow is a fresh start! Pretend today was a practice round 🌈",
    "Feeling down? Grab some chocolate and breathe 🍫😌",
    "Sad vibes are just clouds passing by, sunshine is coming 🌤",
    "Hug yourself, you deserve it 🤗",
    "Remember, tears water your inner garden 🌱 Smile soon!"
  ],
  Angry: [
    "Take a deep breath, warrior 💪 Count to ten… maybe twenty…",
    "Punch a pillow instead of people 😤🛏",
    "Channel anger into something positive: dance, sing, or draw! 🎨🎶",
    "Remember: even Hulk calms down eventually 🟢",
    "Anger is just excitement in disguise. Smile, then act 💡",
    "Rant safely: shout in the shower, scream at your pillow 🚿😆",
    "Breathe in peace, breathe out drama 🌬😌",
    "Laugh it off! Imagine everyone in funny hats 😂🎩"
  ],
  Neutral: [
    "Keep moving forward. Even small steps matter 👣",
    "Stay mindful and present. Coffee helps too ☕😉",
    "A calm mind is a powerful mind 🧘‍♂️",
    "Life’s like a neutral day: simple, steady, but full of potential!",
    "Remember: every ordinary day can become extraordinary 🌟",
    "Breathe, stretch, smile. Tiny wins count ✅",
    "You’re doing fine. Seriously, give yourself a fist bump! 👊"
  ]
};

function App() {
  // const [thoughts, setThoughts] = useState([]);
  // const [activeThought, setActiveThought] = useState(null);
  // const [filterMood, setFilterMood] = useState("All");
  // const [motivationPopup, setMotivationPopup] = useState(null);
  //   useEffect(() => {
  //   const storedThoughts = localStorage.getItem("thoughts");
  //   if (storedThoughts) {
  //     setThoughts(JSON.parse(storedThoughts));
  //   }
  // }, []);

  // // ✅ Added: Save thoughts to localStorage whenever thoughts change
  // useEffect(() => {
  //   localStorage.setItem("thoughts", JSON.stringify(thoughts));
  // }, [thoughts]);



  // const addThought = (text) => {
  //   const normalizedText = normalizeText(text); // normalize before storing
  //   const mood = detectMood(normalizedText);
  //   const messages = motivationalMessages[mood];
  //   const motivation = messages[Math.floor(Math.random() * messages.length)];
  //   const newThought = { id: Date.now(), text: normalizedText, mood, motivation, timestamp: new Date() };
  //   setThoughts([newThought, ...thoughts]);
  //   setActiveThought(newThought);
  //   setMotivationPopup({ motivation, mood });
  // };

  // const updateThought = (id, newText) => {
  //   const normalizedText = normalizeText(newText);
  //   setThoughts(thoughts.map(t => t.id === id ? { ...t, text: normalizedText, mood: detectMood(normalizedText) } : t));
  // };

  // const filteredThoughts = filterMood === "All" ? thoughts : thoughts.filter(t => t.mood === filterMood);
   // Load thoughts from localStorage initially
  const [thoughts, setThoughts] = useState(() => {
    const storedThoughts = localStorage.getItem("thoughts");
    return storedThoughts ? JSON.parse(storedThoughts) : [];
  });

  const [activeThought, setActiveThought] = useState(null);
  const [filterMood, setFilterMood] = useState("All");
  const [motivationPopup, setMotivationPopup] = useState(null);

  // Save thoughts to localStorage whenever thoughts change
  useEffect(() => {
    localStorage.setItem("thoughts", JSON.stringify(thoughts));
  }, [thoughts]);

  const addThought = (text) => {
    const normalizedText = normalizeText(text);
    const mood = detectMood(normalizedText);
    const messages = motivationalMessages[mood];
    const motivation = messages[Math.floor(Math.random() * messages.length)];
    const newThought = { id: Date.now(), text: normalizedText, mood, motivation, timestamp: new Date() };

    setThoughts([newThought, ...thoughts]);
    setActiveThought(null);
    setMotivationPopup({ motivation, mood });
  };
 // Update thought
  const updateThought = (id, newText) => {
    const normalizedText = normalizeText(newText);
    setThoughts(thoughts.map(t => t.id === id ? { ...t, text: normalizedText, mood: detectMood(normalizedText) } : t));
  };

    // Delete thought
  const deleteThought = (id) => {
  setThoughts(thoughts.filter(t => t.id !== id));
  if (activeThought && activeThought.id === id) setActiveThought(null);
  };

  // Handle click on ThoughtCard
  const handleSelectThought = (thought) => {
    setActiveThought(thought);
     setMotivationPopup(null);
      
  };



  const filteredThoughts = filterMood === "All" ? thoughts : thoughts.filter(t => t.mood === filterMood);

  return (
    <div className="app">
      <div className="app-header">📝 Speak Out Your Thoughts</div>

      <div className="filter-buttons">
        {["All", "Happy","Sad","Angry","Neutral"].map(m => (
          <button key={m} onClick={() => setFilterMood(m)} className={filterMood === m ? "active" : ""}>{m}</button>
        ))}
      </div>

      <div className="thoughts-container">
        <ThoughtsHolder thoughts={filteredThoughts} onSelectThought={handleSelectThought} onDelete={deleteThought}/>
      </div>

      <div className="user-input-fixed">
        <UserInputArea onAddThought={addThought} />
      </div>

      {activeThought && (
        <ThoughtPopup
          thought={activeThought}
          onClose={() => setActiveThought(null)}
          onUpdate={updateThought}
          
        />
      )}

      {motivationPopup && (
        <MotivationPopup
          motivation={motivationPopup.motivation}
          mood={motivationPopup.mood}
          onClose={() => setMotivationPopup(null)}
        />
      )}
    </div>
  );
}

export default App;
