// import React from "react";
// import "./History.css";
// import ThoughtCard from "../ThoughtCard/ThoughtCard";

// function History({ thoughts, onSelectThought }) {
//   return (
//     <div className="history">
//       <h2>History</h2>
//       <div className="history-list">
//         {thoughts.map((thought) => (
//           <ThoughtCard
//             key={thought.id}
//             thought={thought}
//             onClick={() => onSelectThought(thought)}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }

// export default History;


// const motivationalMessages = {
//   Happy: [
//     "Keep shining! 😊 The world loves your sparkle!",
//     "Your happiness is contagious! Spread those good vibes 🌟",
//     "Smile big, live big! And maybe dance a little 💃🕺",
//     "You’re amazing! Even your coffee thinks so ☕😎",
//     "Keep being awesome! Remember: laughter is free therapy 😆",
//     "High five! 🖐 Happiness looks good on you!",
//     "Your joy is like sunshine on a Monday morning ☀️"
//   ],

//   Sad: [
//     "Hey, it's okay to feel sad. Even superheroes need breaks 🦸‍♂️",
//     "Tomorrow is a fresh start! Pretend today was a practice round 🌈",
//     "Feeling down? Grab some chocolate and breathe 🍫😌",
//     "Sad vibes are just clouds passing by, sunshine is coming 🌤",
//     "Hug yourself, you deserve it 🤗",
//     "Remember, tears water your inner garden 🌱 Smile soon!"
//   ],

//   Angry: [
//     "Take a deep breath, warrior 💪 Count to ten… maybe twenty…",
//     "Punch a pillow instead of people 😤🛏",
//     "Channel anger into something positive: dance, sing, or draw! 🎨🎶",
//     "Remember: even Hulk calms down eventually 🟢",
//     "Anger is just excitement in disguise. Smile, then act 💡",
//     "Rant safely: shout in the shower, scream at your pillow 🚿😆",
//     "Breathe in peace, breathe out drama 🌬😌",
//     "Laugh it off! Imagine everyone in funny hats 😂🎩"
//   ],

//   Neutral: [
//     "Keep moving forward. Even small steps matter 👣",
//     "Stay mindful and present. Coffee helps too ☕😉",
//     "A calm mind is a powerful mind 🧘‍♂️",
//     "Life’s like a neutral day: simple, steady, but full of potential!",
//     "Remember: every ordinary day can become extraordinary 🌟",
//     "Breathe, stretch, smile. Tiny wins count ✅",
//     "You’re doing fine. Seriously, give yourself a fist bump! 👊"
//   ]
// };











// const moodKeywords = {
//   Happy: [
//     "happy","joy","excited","glad","cheerful","delighted","smile","fun","good","yay",
//     "won","success","victory","proud","amazing","fantastic","great","awesome","thrilled",
//     "ecstatic","overjoyed","blessed","laughing","hurray","elated","grateful","joyful",
//     "content","celebration","top","amazed","best day","fantabulous","positive vibes","yayyy",
//     "smiley","wonderful","wonder","amazing day","feeling good","excellent","super","fantasy",
//     "cheer up","feeling awesome","yay me","high spirits","cheery","perfect","smiling","exciting",
//     "over the moon","on cloud nine","jubilant","gleeful","radiant","sparkling","euphoric",
//     "thrilled to bits","blissful","joyous","ecstasy","chipper","merry","upbeat","lively",
//     "sunny","sanguine","optimistic","grin","beaming","sparkle","elation","good vibes",
//     "winning","contented","jolly","cheer","glee","tickled","smiles","heartwarming","fantastic day"
//   ],

//   Sad: [
//     "sad","depressed","lonely","upset","down","unhappy","heartbroken","miserable","fed up",
//     "disappointed","cry","sorrow","pain","gloomy","lost","disheartened","tired","helpless",
//     "angsty","regret","hurt","sadness","tears","blue","unlucky","frustrated","broken","exhausted",
//     "worried","overwhelmed","anxious","bummed","dejected","loneliness","trouble","moping",
//     "feeling down","tragic","stressed","wounded","dismal","discouraged","grief","melancholy",
//     "heartache","blues","low","sick","brokenhearted","hopeless","upset mood","bad day","gloom",
//     "mournful","forlorn","despair","melancholic","woeful","dejected","disheartened","somber",
//     "crying","tearful","painful","downhearted","heavy-hearted","morose","grieving","tragic mood",
//     "distressed","lost cause","sad vibes","broken spirit","dark mood","bleak","heartbroken af",
//     "lonely af","unlucky day","disheartened af","feeling low","bad vibes"
//   ],

//   Angry: [
//     "angry","mad","furious","annoyed","frustrated","irritated","rage","hate","upset",
//     "annoying","pissed","grumpy","resentful","outraged","boiling","offended","mad at",
//     "irate","heated","fuming","infuriated","ticked off","rageful","hostile","disgusted",
//     "vexed","cross","wrath","fury","enraged","miffed","annoy","bothered","exasperated",
//     "hateful","frustration","rant","resentment","madness","outrage","furor","storm",
//     "angry mood","annoyance","rage mode","pique","heated mood","tempers","anger issues",
//     "kill","killing","destroy","smash","beat","fight","screw you","shut up","idiot","stupid","hate you",
//     "goona","gonna","f***","damn","ragequit","angry af","furious af","mad af","triggered",
//     "boiling mad","heated af","pissed off","ranting","blowing up","exploding","fuming af",
//     "irritated af","flipping mad","blow up","rant mode","freaking angry","enraged af"
//   ],

//   Neutral: [
//     "okay","fine","meh","neutral","so-so","average","nothing","normal","calm","alright",
//     "not bad","tired","sleepy","indifferent","boring","nothing much","just okay","normal day",
//     "meh mood","chill","balanced","fineish","so-so mood","okayish","mild","content","average day",
//     "medium","neutral mood","plain","regular","average vibe","middle","moderate","unchanged",
//     "steady","calmness","normal state","neutral state","okay mood","stable","fine mood","average vibes",
//     "so-so vibe","no strong feelings","meh af","just meh","alrighty","average joe","nothing special",
//     "so-so day","calm af","fine af","steady mood","not much","routine","same old","boring af",
//     "indifferent af","neutral af","plain af","average af","just normal","uneventful","nothing new",
//     "cool","meh vibes"
//   ]
// };

































// // import React, { useState } from "react";
// // import "./index.css";

// // import UserInputArea from "./assets/Components/UserInputArea/UserInputArea";
// // import ThoughtsHolder from "./assets/Components/ThoughtsHolder/ThoughtsHolder";
// // import ThoughtPopup from "./assets/Components/ThoughtPopup/ThoughtPopup";
// // import MotivationPopup from "./assets/Components/MotivationPopup/MotivationPopup";

// // // Mood keywords
// // const moodKeywords = {
// //   Happy: [
// //     "happy","joy","excited","glad","cheerful","delighted","smile","fun","good","yay",
// //     "won","success","victory","proud","amazing","fantastic","great","awesome","thrilled",
// //     "ecstatic","overjoyed","blessed","laughing","hurray","elated","grateful","joyful",
// //     "content","celebration","top","amazed","best day","fantabulous","positive vibes","yayyy",
// //     "smiley","wonderful","wonder","amazing day","feeling good","excellent","super","fantasy",
// //     "cheer up","feeling awesome","yay me","high spirits","cheery","perfect","smiling","exciting"
// //   ],
// //   Sad: [
// //     "sad","depressed","lonely","upset","down","unhappy","heartbroken","miserable","fed up",
// //     "disappointed","cry","sorrow","pain","gloomy","lost","disheartened","tired","helpless",
// //     "angsty","regret","hurt","sadness","tears","blue","unlucky","frustrated","broken","exhausted",
// //     "worried","overwhelmed","anxious","bummed","dejected","loneliness","trouble","moping",
// //     "feeling down","tragic","stressed","wounded","dismal","discouraged","grief","melancholy",
// //     "heartache","blues","low","sick","brokenhearted","hopeless","upset mood","bad day","gloom"
// //   ],
// //   Angry: [
// //     "angry","mad","furious","annoyed","frustrated","irritated","rage","hate","upset","annoying",
// //     "pissed","grumpy","resentful","outraged","boiling","furious","offended","mad at","angst",
// //     "irate","heated","fuming","infuriated","ticked off","rageful","hostile","disgusted","vexed",
// //     "cross","wrath","fury","enraged","ticked","miffed","annoy","rageful","bothered","exasperated",
// //     "hateful","frustration","aggravated","offense","rant","resentment","madness","outrage","furor",
// //     "storm","angry mood","annoyance","rage mode","pique","heated mood","tempers","anger issues"
// //   ],
// //   Neutral: [
// //     "okay","fine","meh","neutral","so-so","average","nothing","normal","calm","alright",
// //     "not bad","tired","sleepy","indifferent","boring","nothing much","just okay","normal day",
// //     "meh mood","chill","balanced","fineish","so-so mood","okayish","mild","content","average day",
// //     "medium","neutral mood","plain","regular","average vibe","middle","moderate","unchanged",
// //     "steady","calmness","normal state","neutral state","okay mood","stable","fine mood","average vibes",
// //     "so-so vibe","no strong feelings"
// //   ]
// // };

// // // Emoji mapping
// // const emojiMoodMap = {
// //   "😀":"Happy","😃":"Happy","😄":"Happy","😆":"Happy","😅":"Happy",
// //   "😂":"Happy","🤣":"Happy","😊":"Happy","😇":"Happy",
// //   "😢":"Sad","😭":"Sad","😞":"Sad","😔":"Sad",
// //   "😡":"Angry","🤬":"Angry","😠":"Angry",
// //   "😐":"Neutral","😑":"Neutral","😶":"Neutral"
// // };

// // // Flatten keywords
// // const keywordMap = {};
// // for (const [mood, words] of Object.entries(moodKeywords)) {
// //   words.forEach(w => keywordMap[w.toLowerCase()] = mood);
// // }

// // // Motivational messages
// // const motivationalMessages = {
// //   Happy: ["Keep shining! 😊", "Your happiness is contagious! 🌟", "Enjoy every moment!","Smile big, live big!","Stay joyful!"],
// //   Sad: ["It's okay to feel sad. 🌈", "Tomorrow is a fresh start!", "This too shall pass."],
// //   Angry: ["Take a deep breath, calm down. 💪", "Count to ten and relax.", "Channel anger into something positive."],
// //   Neutral: ["Keep moving forward.", "Small steps lead to big changes.", "Stay mindful and present."]
// // };

// // // Detect mood function
// // const detectMood = (text) => {
// //   let scores = { Happy: 0, Sad: 0, Angry: 0, Neutral: 0 };
// //   const normalized = text.toLowerCase();

// //   // Emoji check
// //   for (const char of text) {
// //     if (emojiMoodMap[char]) scores[emojiMoodMap[char]] += 3;
// //   }

// //   // Keyword check
// //   for (const [keyword, mood] of Object.entries(keywordMap)) {
// //     if (normalized.includes(keyword)) scores[mood] += 2;
// //   }

// //   // Max mood
// //   let maxMood = "Neutral", maxScore = 0;
// //   for (const [mood, score] of Object.entries(scores)) {
// //     if (score > maxScore) { maxScore = score; maxMood = mood; }
// //   }
// //   return maxMood;
// // };

// // function App() {
// //   const [thoughts, setThoughts] = useState([]);
// //   const [activeThought, setActiveThought] = useState(null);
// //   const [filterMood, setFilterMood] = useState("All");
// //   const [motivationPopup, setMotivationPopup] = useState(null);

// //   const addThought = (text) => {
// //     const mood = detectMood(text);
// //     const messages = motivationalMessages[mood];
// //     const motivation = messages[Math.floor(Math.random() * messages.length)];
// //     const newThought = { id: Date.now(), text, mood, motivation };
// //     setThoughts([newThought, ...thoughts]);
// //     setActiveThought(newThought);
// //     setMotivationPopup({ motivation, mood });
// //   };

// //   const updateThought = (id, newText) => {
// //     setThoughts(thoughts.map(t => t.id === id ? { ...t, text: newText, mood: detectMood(newText) } : t));
// //   };

// //   const filteredThoughts = filterMood === "All" ? thoughts : thoughts.filter(t => t.mood === filterMood);

// //   return (
// //     <div className="app">
// //       <div className="app-header">📝 Speak Out Your Thoughts</div>

// //       <div className="filter-buttons">
// //         {["All", "Happy","Sad","Angry","Neutral"].map(m => (
// //           <button key={m} onClick={() => setFilterMood(m)} className={filterMood === m ? "active" : ""}>{m}</button>
// //         ))}
// //       </div>

// //       <div className="thoughts-container">
// //         <ThoughtsHolder thoughts={filteredThoughts} onSelectThought={setActiveThought} />
// //       </div>

// //       <div className="user-input-fixed">
// //         <UserInputArea onAddThought={addThought} />
// //       </div>

// //       {activeThought && (
// //         <ThoughtPopup
// //           thought={activeThought}
// //           onClose={() => setActiveThought(null)}
// //           onUpdate={updateThought}
// //         />
// //       )}

// //       {motivationPopup && (
// //         <MotivationPopup
// //           motivation={motivationPopup.motivation}
// //           mood={motivationPopup.mood}
// //           onClose={() => setMotivationPopup(null)}
// //         />
// //       )}
// //     </div>
// //   );
// // }

// // export default App;






// import React, { useState } from "react";
// import "./index.css";

// import UserInputArea from "./assets/Components/UserInputArea/UserInputArea";
// import ThoughtsHolder from "./assets/Components/ThoughtsHolder/ThoughtsHolder";
// import ThoughtPopup from "./assets/Components/ThoughtPopup/ThoughtPopup";
// import MotivationPopup from "./assets/Components/MotivationPopup/MotivationPopup";

// // Mood keywords
// const moodKeywords = {
//   Happy: [
//     "happy","joy","excited","glad","cheerful","delighted","smile","fun","good","yay",
//     "won","success","victory","proud","amazing","fantastic","great","awesome","thrilled",
//     "ecstatic","overjoyed","blessed","laughing","hurray","elated","grateful","joyful",
//     "content","celebration","top","amazed","best day","fantabulous","positive vibes","yayyy",
//     "smiley","wonderful","wonder","amazing day","feeling good","excellent","super","fantasy",
//     "cheer up","feeling awesome","yay me","high spirits","cheery","perfect","smiling","exciting",
//     "over the moon","on cloud nine","jubilant","gleeful","radiant","sparkling","euphoric",
//     "thrilled to bits","blissful","joyous","ecstasy","chipper","merry","upbeat","lively",
//     "sunny","sanguine","optimistic","grin","beaming","sparkle","elation","good vibes",
//     "winning","contented","jolly","cheer","glee","tickled","smiles","heartwarming","fantastic day"
//   ],

//   Sad: [
//     "sad","depressed","lonely","upset","down","unhappy","heartbroken","miserable","fed up",
//     "disappointed","cry","sorrow","pain","gloomy","lost","disheartened","tired","helpless",
//     "angsty","regret","hurt","sadness","tears","blue","unlucky","frustrated","broken","exhausted",
//     "worried","overwhelmed","anxious","bummed","dejected","loneliness","trouble","moping",
//     "feeling down","tragic","stressed","wounded","dismal","discouraged","grief","melancholy",
//     "heartache","blues","low","sick","brokenhearted","hopeless","upset mood","bad day","gloom",
//     "mournful","forlorn","despair","melancholic","woeful","dejected","disheartened","somber",
//     "crying","tearful","painful","downhearted","heavy-hearted","morose","grieving","tragic mood",
//     "distressed","lost cause","sad vibes","broken spirit","dark mood","bleak","heartbroken af",
//     "lonely af","unlucky day","disheartened af","feeling low","bad vibes"
//   ],

//   Angry: [
//     "angry","mad","furious","annoyed","frustrated","irritated","rage","hate","upset",
//     "annoying","pissed","grumpy","resentful","outraged","boiling","offended","mad at",
//     "irate","heated","fuming","infuriated","ticked off","rageful","hostile","disgusted",
//     "vexed","cross","wrath","fury","enraged","miffed","annoy","bothered","exasperated",
//     "hateful","frustration","rant","resentment","madness","outrage","furor","storm",
//     "angry mood","annoyance","rage mode","pique","heated mood","tempers","anger issues",
//     "kill","killing","destroy","smash","beat","fight","screw you","shut up","idiot","stupid","hate you",
//     "goona","gonna","f***","damn","ragequit","angry af","furious af","mad af","triggered",
//     "boiling mad","heated af","pissed off","ranting","blowing up","exploding","fuming af",
//     "irritated af","flipping mad","blow up","rant mode","freaking angry","enraged af"
//   ],

//   Neutral: [
//     "okay","fine","meh","neutral","so-so","average","nothing","normal","calm","alright",
//     "not bad","tired","sleepy","indifferent","boring","nothing much","just okay","normal day",
//     "meh mood","chill","balanced","fineish","so-so mood","okayish","mild","content","average day",
//     "medium","neutral mood","plain","regular","average vibe","middle","moderate","unchanged",
//     "steady","calmness","normal state","neutral state","okay mood","stable","fine mood","average vibes",
//     "so-so vibe","no strong feelings","meh af","just meh","alrighty","average joe","nothing special",
//     "so-so day","calm af","fine af","steady mood","not much","routine","same old","boring af",
//     "indifferent af","neutral af","plain af","average af","just normal","uneventful","nothing new",
//     "cool","meh vibes"
//   ]
// };


// // Flatten keywords
// const keywordMap = {};
// for (const [mood, words] of Object.entries(moodKeywords)) {
//   words.forEach(w => keywordMap[w.toLowerCase()] = mood);
// }

// // Motivational messages
// // Motivational messages - stronger, friendlier, humorous
// const motivationalMessages = {
//   Happy: [
//     "Keep shining! 😊 The world loves your sparkle!",
//     "Your happiness is contagious! Spread those good vibes 🌟",
//     "Smile big, live big! And maybe dance a little 💃🕺",
//     "You’re amazing! Even your coffee thinks so ☕😎",
//     "Keep being awesome! Remember: laughter is free therapy 😆",
//     "High five! 🖐 Happiness looks good on you!",
//     "Your joy is like sunshine on a Monday morning ☀️"
//   ],

//   Sad: [
//     "Hey, it's okay to feel sad. Even superheroes need breaks 🦸‍♂️",
//     "Tomorrow is a fresh start! Pretend today was a practice round 🌈",
//     "Feeling down? Grab some chocolate and breathe 🍫😌",
//     "Sad vibes are just clouds passing by, sunshine is coming 🌤",
//     "Hug yourself, you deserve it 🤗",
//     "Remember, tears water your inner garden 🌱 Smile soon!"
//   ],

//   Angry: [
//     "Take a deep breath, warrior 💪 Count to ten… maybe twenty…",
//     "Punch a pillow instead of people 😤🛏",
//     "Channel anger into something positive: dance, sing, or draw! 🎨🎶",
//     "Remember: even Hulk calms down eventually 🟢",
//     "Anger is just excitement in disguise. Smile, then act 💡",
//     "Rant safely: shout in the shower, scream at your pillow 🚿😆",
//     "Breathe in peace, breathe out drama 🌬😌",
//     "Laugh it off! Imagine everyone in funny hats 😂🎩"
//   ],

//   Neutral: [
//     "Keep moving forward. Even small steps matter 👣",
//     "Stay mindful and present. Coffee helps too ☕😉",
//     "A calm mind is a powerful mind 🧘‍♂️",
//     "Life’s like a neutral day: simple, steady, but full of potential!",
//     "Remember: every ordinary day can become extraordinary 🌟",
//     "Breathe, stretch, smile. Tiny wins count ✅",
//     "You’re doing fine. Seriously, give yourself a fist bump! 👊"
//   ]
// };


// // Detect mood
// const detectMood = (text) => {
//   text = text || "";
//   const scores = { Happy: 0, Sad: 0, Angry: 0, Neutral: 0 };
//   const normalized = text.toLowerCase();

//   for (const [keyword, mood] of Object.entries(keywordMap)) {
//     if (normalized.includes(keyword)) scores[mood] += 2;
//   }

//   let maxMood = "Neutral", maxScore = 0;
//   for (const [mood, score] of Object.entries(scores)) {
//     if (score > maxScore) { maxScore = score; maxMood = mood; }
//   }
//   return maxMood;
// };

// function App() {
//   const [thoughts, setThoughts] = useState([]);
//   const [activeThought, setActiveThought] = useState(null);
//   const [filterMood, setFilterMood] = useState("All");
//   const [motivationPopup, setMotivationPopup] = useState(null);

//   const addThought = (text) => {
//     const mood = detectMood(text);
//     const messages = motivationalMessages[mood];
//     const motivation = messages[Math.floor(Math.random() * messages.length)];
//     const newThought = { id: Date.now(), text, mood, motivation, timestamp: new Date() };
//     setThoughts([newThought, ...thoughts]);
//     setActiveThought(newThought);
//     setMotivationPopup({ motivation, mood });
//   };

//   const updateThought = (id, newText) => {
//     setThoughts(thoughts.map(t => t.id === id ? { ...t, text: newText, mood: detectMood(newText) } : t));
//   };

//   const filteredThoughts = filterMood === "All" ? thoughts : thoughts.filter(t => t.mood === filterMood);

//   return (
//     <div className="app">
//       <div className="app-header">📝 Speak Out Your Thoughts</div>

//       <div className="filter-buttons">
//         {["All", "Happy","Sad","Angry","Neutral"].map(m => (
//           <button key={m} onClick={() => setFilterMood(m)} className={filterMood === m ? "active" : ""}>{m}</button>
//         ))}
//       </div>

//       <div className="thoughts-container">
//         <ThoughtsHolder thoughts={filteredThoughts} onSelectThought={setActiveThought} />
//       </div>

//       <div className="user-input-fixed">
//         <UserInputArea onAddThought={addThought} />
//       </div>

//       {activeThought && (
//         <ThoughtPopup
//           thought={activeThought}
//           onClose={() => setActiveThought(null)}
//           onUpdate={updateThought}
//         />
//       )}

//       {motivationPopup && (
//         <MotivationPopup
//           motivation={motivationPopup.motivation}
//           mood={motivationPopup.mood}
//           onClose={() => setMotivationPopup(null)}
//         />
//       )}
//     </div>
//   );
// }

// export default App;




























// import React, { useState } from "react";
// import "./index.css";

// import UserInputArea from "./assets/Components/UserInputArea/UserInputArea";
// import ThoughtsHolder from "./assets/Components/ThoughtsHolder/ThoughtsHolder";
// import ThoughtPopup from "./assets/Components/ThoughtPopup/ThoughtPopup";
// import MotivationPopup from "./assets/Components/MotivationPopup/MotivationPopup";

// // Mood keywords
// const moodKeywords = {
//   Happy: [
//     "happy","joy","excited","glad","cheerful","delighted","smile","fun","good","yay",
//     "won","success","victory","proud","amazing","fantastic","great","awesome","thrilled",
//     "ecstatic","overjoyed","blessed","laughing","hurray","elated","grateful","joyful",
//     "content","celebration","top","amazed","best day","fantabulous","positive vibes","yayyy",
//     "smiley","wonderful","wonder","amazing day","feeling good","excellent","super","fantasy",
//     "cheer up","feeling awesome","yay me","high spirits","cheery","perfect","smiling","exciting",
//     "over the moon","on cloud nine","jubilant","gleeful","radiant","sparkling","euphoric",
//     "thrilled to bits","blissful","joyous","ecstasy","chipper","merry","upbeat","lively",
//     "sunny","sanguine","optimistic","grin","beaming","sparkle","elation","good vibes",
//     "winning","contented","jolly","cheer","glee","tickled","smiles","heartwarming","fantastic day"
//   ],
//   Sad: [
//     "sad","depressed","lonely","upset","down","unhappy","heartbroken","miserable","fed up",
//     "disappointed","cry","sorrow","pain","gloomy","lost","disheartened","tired","helpless",
//     "angsty","regret","hurt","sadness","tears","blue","unlucky","frustrated","broken","exhausted",
//     "worried","overwhelmed","anxious","bummed","dejected","loneliness","trouble","moping",
//     "feeling down","tragic","stressed","wounded","dismal","discouraged","grief","melancholy",
//     "heartache","blues","low","sick","brokenhearted","hopeless","upset mood","bad day","gloom",
//     "mournful","forlorn","despair","melancholic","woeful","dejected","disheartened","somber",
//     "crying","tearful","painful","downhearted","heavy-hearted","morose","grieving","tragic mood",
//     "distressed","lost cause","sad vibes","broken spirit","dark mood","bleak","heartbroken af",
//     "lonely af","unlucky day","disheartened af","feeling low","bad vibes" ,"die","death"
//   ],
//   Angry: [
//     "angry","mad","furious","annoyed","frustrated","irritated","rage","hate","upset",
//     "annoying","pissed","grumpy","resentful","outraged","boiling","offended","mad at",
//     "irate","heated","fuming","infuriated","ticked off","rageful","hostile","disgusted",
//     "vexed","cross","wrath","fury","enraged","miffed","annoy","bothered","exasperated",
//     "hateful","frustration","rant","resentment","madness","outrage","furor","storm",
//     "angry mood","annoyance","rage mode","pique","heated mood","tempers","anger issues",
//     "kill","killing","destroy","smash","beat","fight","screw you","shut up","idiot","stupid","hate you",
//     "goona","gonna","f***","damn","ragequit","angry af","furious af","mad af","triggered",
//     "boiling mad","heated af","pissed off","ranting","blowing up","exploding","fuming af",
//     "irritated af","flipping mad","blow up","rant mode","freaking angry","enraged af"
//   ],
//   Neutral: [
//     "okay","fine","meh","neutral","so-so","average","nothing","normal","calm","alright",
//     "not bad","tired","sleepy","indifferent","boring","nothing much","just okay","normal day",
//     "meh mood","chill","balanced","fineish","so-so mood","okayish","mild","content","average day",
//     "medium","neutral mood","plain","regular","average vibe","middle","moderate","unchanged",
//     "steady","calmness","normal state","neutral state","okay mood","stable","fine mood","average vibes",
//     "so-so vibe","no strong feelings","meh af","just meh","alrighty","average joe","nothing special",
//     "so-so day","calm af","fine af","steady mood","not much","routine","same old","boring af",
//     "indifferent af","neutral af","plain af","average af","just normal","uneventful","nothing new",
//     "cool","meh vibes"
//   ]
// };

// // Flatten keywords
// const keywordMap = {};
// for (const [mood, words] of Object.entries(moodKeywords)) {
//   words.forEach(w => keywordMap[w.toLowerCase()] = mood);
// }

// // Emoji mapping (optional)
// const emojiMoodMap = {
//   "😀":"Happy","😃":"Happy","😄":"Happy","😆":"Happy","😅":"Happy",
//   "😂":"Happy","🤣":"Happy","😊":"Happy","😇":"Happy",
//   "😢":"Sad","😭":"Sad","😞":"Sad","😔":"Sad",
//   "😡":"Angry","🤬":"Angry","😠":"Angry",
//   "😐":"Neutral","😑":"Neutral","😶":"Neutral"
// };

// // Normalize text: lowercase and reduce repeated letters
// const normalizeText = (text) => {
//   if (!text) return "";
//   let normalized = text.toLowerCase();
//   // Reduce repeated letters to max 2 (e.g., "kiiillll" → "kill")
//   normalized = normalized.replace(/(\w)\1{2,}/g, "$1$1");
//   return normalized;
// };

// // Detect mood
// const detectMood = (text) => {
//   const normalized = normalizeText(text);
//   const scores = { Happy: 0, Sad: 0, Angry: 0, Neutral: 0 };

//   // Keyword check
//   for (const [keyword, mood] of Object.entries(keywordMap)) {
//     if (normalized.includes(keyword)) scores[mood] += 2;
//   }

//   // Emoji check
//   for (const char of text) {
//     if (emojiMoodMap[char]) scores[emojiMoodMap[char]] += 3;
//   }

//   // Determine max mood
//   let maxMood = "Neutral", maxScore = 0;
//   for (const [mood, score] of Object.entries(scores)) {
//     if (score > maxScore) { maxScore = score; maxMood = mood; }
//   }
//   return maxMood;
// };

// // Motivational messages - friendlier & humorous
// const motivationalMessages = {
//   Happy: [
//     "Keep shining! 😊 The world loves your sparkle!",
//     "Your happiness is contagious! Spread those good vibes 🌟",
//     "Smile big, live big! And maybe dance a little 💃🕺",
//     "You’re amazing! Even your coffee thinks so ☕😎",
//     "Keep being awesome! Remember: laughter is free therapy 😆",
//     "High five! 🖐 Happiness looks good on you!",
//     "Your joy is like sunshine on a Monday morning ☀️"
//   ],
//   Sad: [
//     "Hey, it's okay to feel sad. Even superheroes need breaks 🦸‍♂️",
//     "Tomorrow is a fresh start! Pretend today was a practice round 🌈",
//     "Feeling down? Grab some chocolate and breathe 🍫😌",
//     "Sad vibes are just clouds passing by, sunshine is coming 🌤",
//     "Hug yourself, you deserve it 🤗",
//     "Remember, tears water your inner garden 🌱 Smile soon!"
//   ],
//   Angry: [
//     "Take a deep breath, warrior 💪 Count to ten… maybe twenty…",
//     "Punch a pillow instead of people 😤🛏",
//     "Channel anger into something positive: dance, sing, or draw! 🎨🎶",
//     "Remember: even Hulk calms down eventually 🟢",
//     "Anger is just excitement in disguise. Smile, then act 💡",
//     "Rant safely: shout in the shower, scream at your pillow 🚿😆",
//     "Breathe in peace, breathe out drama 🌬😌",
//     "Laugh it off! Imagine everyone in funny hats 😂🎩"
//   ],
//   Neutral: [
//     "Keep moving forward. Even small steps matter 👣",
//     "Stay mindful and present. Coffee helps too ☕😉",
//     "A calm mind is a powerful mind 🧘‍♂️",
//     "Life’s like a neutral day: simple, steady, but full of potential!",
//     "Remember: every ordinary day can become extraordinary 🌟",
//     "Breathe, stretch, smile. Tiny wins count ✅",
//     "You’re doing fine. Seriously, give yourself a fist bump! 👊"
//   ]
// };

// function App() {
//   const [thoughts, setThoughts] = useState([]);
//   const [activeThought, setActiveThought] = useState(null);
//   const [filterMood, setFilterMood] = useState("All");
//   const [motivationPopup, setMotivationPopup] = useState(null);

//   const addThought = (text) => {
//     const normalizedText = normalizeText(text); // normalize before storing
//     const mood = detectMood(normalizedText);
//     const messages = motivationalMessages[mood];
//     const motivation = messages[Math.floor(Math.random() * messages.length)];
//     const newThought = { id: Date.now(), text: normalizedText, mood, motivation, timestamp: new Date() };
//     setThoughts([newThought, ...thoughts]);
//     setActiveThought(newThought);
//     setMotivationPopup({ motivation, mood });
//   };

//   const updateThought = (id, newText) => {
//     const normalizedText = normalizeText(newText);
//     setThoughts(thoughts.map(t => t.id === id ? { ...t, text: normalizedText, mood: detectMood(normalizedText) } : t));
//   };

//   const filteredThoughts = filterMood === "All" ? thoughts : thoughts.filter(t => t.mood === filterMood);

//   return (
//     <div className="app">
//       <div className="app-header">📝 Speak Out Your Thoughts</div>

//       <div className="filter-buttons">
//         {["All", "Happy","Sad","Angry","Neutral"].map(m => (
//           <button key={m} onClick={() => setFilterMood(m)} className={filterMood === m ? "active" : ""}>{m}</button>
//         ))}
//       </div>

//       <div className="thoughts-container">
//         <ThoughtsHolder thoughts={filteredThoughts} onSelectThought={setActiveThought} />
//       </div>

//       <div className="user-input-fixed">
//         <UserInputArea onAddThought={addThought} />
//       </div>

//       {activeThought && (
//         <ThoughtPopup
//           thought={activeThought}
//           onClose={() => setActiveThought(null)}
//           onUpdate={updateThought}
//         />
//       )}

//       {motivationPopup && (
//         <MotivationPopup
//           motivation={motivationPopup.motivation}
//           mood={motivationPopup.mood}
//           onClose={() => setMotivationPopup(null)}
//         />
//       )}
//     </div>
//   );
// }

// export default App;











// /* 
//  / **  Header */
// .app-header {
//   background: teal;
//   color: white;
//   padding: 15px 10px;
//   text-align: center;
//   font-size: 1.5rem;
//   font-weight: bold;
// }

// /* Filter buttons */
// .filter-buttons {
//   display: flex;
//   flex-wrap: wrap;
//   justify-content: center;
//   gap: 8px;
//   margin: 10px 0;
// }

// .filter-buttons button {
//   padding: 6px 12px;
//   border-radius: 6px;
//   border: none;
//   cursor: pointer;
//   background: #ccc;
//   font-weight: bold;
//   font-size: 0.9rem;
// }

// .filter-buttons button.active {
//   background: teal;
//   color: white;
// }

// /* Scrollable thoughts area */
// .thoughts-container {
//   flex: 1;
//   min-height: 300px;
//   max-height: calc(100vh - 200px);
//   overflow-y: auto;
//   margin: 0 auto;
//   width: 80%;
//   padding-right: 5px;
// }

// /* Fixed UserInputArea */
// .user-input-fixed {
//   position: sticky;
//   bottom: 0;
//   width: 100%;
//   background: #f9f9f9;
//   padding: 10px 0;
//   box-shadow: 0 -2px 6px rgba(0,0,0,0.1);
//   display: flex;
//   justify-content: center;
// }

// /* ThoughtsHolder */
// .thoughts-holder {
//   width: 100%;
// }

// .thoughts-grid {
//   display: flex;
//   flex-wrap: wrap;
//   gap: 10px;
//   justify-content: center;
// }

// /* ThoughtCard */
// .thought-card {
//   background: #f4f4f4;
//   padding: 12px;
//   border-radius: 8px;
//   width: 200px;
//   cursor: pointer;
//   transition: all 0.3s ease;
//   max-height: 150px;
//   overflow-y: auto;
// }

// .thought-card:hover {
//   transform: translateY(-3px);
//   box-shadow: 0 6px 12px rgba(0,0,0,0.15);
// }

// /* ThoughtPopup */
// .popup-overlay {
//   position: fixed;
//   top: 0;
//   left: 0;
//   width: 100%;
//   height: 100%;
//   background: rgba(0,0,0,0.5);
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   z-index: 1000;
//   -webkit-backdrop-filter: blur(3px);
//   backdrop-filter: blur(3px);
// }

// .popup {
//   background: white;
//   padding: 25px 30px;
//   border-radius: 16px;
//   width: 450px;
//   max-width: 90%;
//   max-height: 80vh;
//   text-align: left;
//   display: flex;
//   flex-direction: column;
//   justify-content: flex-start;
//   animation: fadeIn 0.3s ease-in-out;
//   box-shadow: 0 12px 24px rgba(0,0,0,0.25);
//   overflow: hidden;
// }

// .popup h3 {
//   font-size: 1.8rem;
//   margin-bottom: 15px;
//   font-weight: bold;
//   color: #333;
//   text-align: center;
// }

// .popup textarea {
//   width: 100%;
//   margin-bottom: 20px;
//   padding: 15px;
//   font-size: 1rem;
//   line-height: 1.6;
//   resize: vertical;
//   border-radius: 10px;
//   border: 1px solid #ccc;
//   max-height: 250px;
//   overflow-y: auto;
//   transition: border-color 0.2s ease, box-shadow 0.2s ease;
// }

// .popup textarea:focus {
//   border-color: teal;
//   box-shadow: 0 0 8px rgba(0,128,128,0.3);
//   outline: none;
// }

// .popup-buttons {
//   display: flex;
//   justify-content: space-around;
//   flex-wrap: wrap;
//   gap: 12px;
// }

// .popup-buttons button {
//   flex: 1;
//   padding: 12px 15px;
//   border: none;
//   border-radius: 10px;
//   cursor: pointer;
//   font-size: 1rem;
//   font-weight: bold;
//   transition: all 0.2s ease;
// }

// .popup-buttons button:nth-child(1) { /* Speak */
//   background-color: teal;
//   color: white;
// }
// .popup-buttons button:nth-child(1):hover {
//   background-color: #006666;
// }

// .popup-buttons button:nth-child(2) { /* Save */
//   background-color: orange;
//   color: white;
// }
// .popup-buttons button:nth-child(2):hover {
//   background-color: darkorange;
// }

// .popup-buttons button:nth-child(3) { /* Close */
//   background-color: #ccc;
//   color: #333;
// }
// .popup-buttons button:nth-child(3):hover {
//   background-color: #aaa;
// }

// @keyframes fadeIn {
//   from { transform: scale(0.7); opacity: 0; }
//   to { transform: scale(1); opacity: 1; }
// }

// /* Scrollbar styling for textarea */
// .popup textarea::-webkit-scrollbar {
//   width: 6px;
// }
// .popup textarea::-webkit-scrollbar-thumb {
//   background-color: rgba(0,0,0,0.2);
//   border-radius: 3px;
// }
// .popup textarea::-webkit-scrollbar-track {
//   background: transparent;
// }

// /* UserInputArea */
// .input-area {
//   display: flex;
//   flex-direction: column;
//   gap: 10px;
//   width: 90%;
// }

// .input-area textarea {
//   padding: 10px;
//   font-size: 16px;
//   resize: vertical;
//   border-radius: 8px;
//   border: 1px solid #ccc;
//   min-height: 60px;
//   max-height: 300px;
//   overflow-y: auto;
// }

// .buttons {
//   display: flex;
//   gap: 10px;
//   flex-wrap: wrap;
// }

// .buttons button {
//   flex: 1;
//   padding: 10px;
//   border-radius: 8px;
//   border: none;
//   font-weight: bold;
//   cursor: pointer;
//   background-color: teal;
//   color: white;
//   transition: all 0.2s ease;
// }

// .buttons button:hover {
//   background-color: darkcyan;
// }

// .buttons button:nth-child(2) {
//   background-color: orange;
// }

// .buttons button:nth-child(2):hover {
//   background-color: darkorange;
// }

// /* Responsive adjustments */
// @media (max-width: 768px) {
//   .thought-card {
//     width: 45%;
//   }
// }

// @media (max-width: 480px) {
//   .thought-card {
//     width: 90%;
//   }

//   .filter-buttons button {
//     font-size: 0.8rem;
//     padding: 5px 8px;
//   }

//   .app-header {
//     font-size: 1.2rem;
//     padding: 12px 8px;
//   }

//   .popup {
//     width: 90%;
//     padding: 15px;
//   }

//   .input-area textarea {
//     font-size: 14px;
//     min-height: 50px;
//   }

//   .buttons button {
//     padding: 8px;
//     font-size: 0.9rem;
//   }
// } */

//  */
