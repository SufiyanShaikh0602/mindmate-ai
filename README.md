# 🧠 MindMate AI – Mental Wellness Tracker

An AI-powered mental wellness companion built for students preparing for high-pressure
exams (NEET, JEE, CAT, UPSC, GATE, CUET). MindMate AI helps students check in on their
mood, analyze journal entries with AI, detect stress patterns, and receive personalized
coping strategies — all stored privately on-device.

## ✨ Features

- **Landing Page** – Hero section, problem statement, key benefits, and CTA
- **AI Mood Check-In** – Select mood, rate stress & energy (1–10), write journal entries
- **AI Journal Analysis** – Emotional summary, stress indicators, positive insights, suggested actions
- **Stress Pattern Detection** – Mood trends, weekly wellness score, stress history
- **AI Wellness Coach** – Coping strategies, study-life balance tips, motivation, breathing exercises, mindfulness activities
- **Emergency Wellness Support** – Calming guidance & helplines triggered on high stress
- **Student Dashboard** – Mood/Stress/Wellness scores, daily streak, journal history
- **Analytics Charts** – Mood, stress, energy & wellness trends via Recharts
- **Dark / Light Mode** – Smooth theme toggle
- **Local Storage** – All data persists privately in the browser

## 🛠 Tech Stack

- React 18 + Vite
- Tailwind CSS
- React Router
- Recharts
- Lucide Icons
- LocalStorage persistence

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`) in your browser.

### Build for production

```bash
npm run build
npm run preview
```

## 📂 Project Structure

```
mindmate/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── EmergencySupport.jsx
│   ├── pages/
│   │   ├── Landing.jsx
│   │   ├── CheckIn.jsx
│   │   ├── Dashboard.jsx
│   │   └── Coach.jsx
│   ├── utils/
│   │   ├── aiEngine.js     # Rule-based AI journal & coaching engine
│   │   └── storage.js      # LocalStorage persistence helpers
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

## 🔒 Privacy

All mood logs, journal entries, and wellness history are stored locally in your
browser via `localStorage`. No data is sent to any server.

## 💡 Note on "AI"

The AI Journal Analysis and Wellness Coach use a sophisticated rule-based heuristic
engine (sentiment keyword detection, mood scoring, pattern analysis) to simulate
personalized AI insights without requiring external API keys — perfect for demos
and can be swapped for a real LLM API in production.
