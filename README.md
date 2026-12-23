# 🎤 Vocalize AI — AI Self-Introduction Analyzer

> **BUILD@CUET Speedathon — Project 1**

Vocalize AI is a fully client-side web application that records or transcribes a spoken self-introduction, analyzes it using large language models, and returns a detailed communication scorecard — all without a custom backend server.

---

## ✨ Features

- 🎙️ **Live microphone recording** with a 30-second countdown timer and real-time speech-to-text (Web Speech API)
- 📁 **Audio file upload** (`.mp3`, `.m4a`, `.amr`) transcribed via **Groq Whisper API**
- 📊 **Delivery metrics** — Words Per Minute (WPM) and filler word detection (`um`, `uh`, `like`, `you know`, etc.)
- 🤖 **AI content analysis** via Groq (`llama-3.1-8b-instant`) — grammar, vocabulary, structural clarity, language confidence
- 📋 **Scorecard dashboard** with overall score badge, metric breakdown bars, and actionable feedback callouts

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + Vite 8 |
| Styling | Tailwind CSS v3 |
| Icons | Lucide React |
| Speech-to-Text (mic) | Browser Web Speech API |
| Speech-to-Text (file) | Groq Whisper API (`whisper-large-v3-turbo`) |
| LLM Analysis | Groq Chat Completions (`llama-3.1-8b-instant`) |

> **No custom backend required.** All logic runs entirely in the browser.

---

## ⚙️ Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm v9 or higher
- A **Groq API Key** (free at [console.groq.com](https://console.groq.com))
- **Google Chrome** (required for the Web Speech API microphone feature)

---

## 🚀 Local Setup & Execution

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd BUILD@CUET
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

The app will be available at **http://localhost:5173**

> No `.env` file or environment variables are required. The Groq API Key is entered directly in the app UI and stored in your browser's `localStorage`.

---

## 🔑 API Key Configuration

This project requires a **Groq API Key** to power:
- Audio file transcription (Whisper API)
- AI communication analysis (LLaMA 3.1)

**Steps:**
1. Go to [console.groq.com](https://console.groq.com) and sign up for a free account
2. Navigate to **API Keys** and create a new key
3. Open the app and paste the key into the **API Key input** in the top-right header
4. The key is saved to `localStorage` — you only need to enter it once per browser session

### 🧪 Demo Credentials (for judges)

A temporary Groq API Key has been provided for evaluation purposes:

```
[REDACTED]
```

> ⚠️ This key is provided solely for judging and may be revoked after the event. Do not use it in production.

---

## 📖 How to Use

### Option A — Record with Microphone
1. Click the **purple microphone button**
2. Allow microphone access when prompted by the browser
3. Speak your self-introduction (up to 30 seconds)
4. Click the **stop button** (red square) or wait for the timer to reach zero
5. The app will transcribe, compute metrics, and run AI analysis automatically

### Option B — Upload an Audio File
1. Ensure your Groq API Key is saved
2. Click the **"Click to upload"** area or drag and drop your file
3. Supported formats: `.mp3`, `.m4a`, `.amr`
4. The file is sent to Groq's Whisper API for transcription, then analyzed

---

## 🏗️ Build for Production

```bash
npm run build
```

Output is generated in the `dist/` folder and can be served by any static hosting provider.

### Render Deployment
- **Service Type:** Static Site
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`

---

## 📁 Project Structure

```
src/
├── App.jsx                    # Main app — state management & orchestration
├── index.css                  # Tailwind CSS entry point
├── components/
│   ├── AudioCapture.jsx       # Mic recording + file upload UI
│   ├── GroqKeyInput.jsx       # API key input component
│   └── ScorecardDashboard.jsx # Results scorecard UI
└── lib/
    ├── groq.js                # Groq API integration (Whisper + LLaMA)
    └── metrics.js             # WPM & filler word calculation
```

---

## 🌐 Browser Compatibility

| Feature | Chrome | Firefox | Safari | Edge |
|---|---|---|---|---|
| Microphone (Web Speech API) | ✅ Full | ❌ Not supported | ⚠️ Partial | ✅ Full |
| Audio File Upload (Whisper) | ✅ | ✅ | ✅ | ✅ |
| Full App Experience | ✅ Recommended | ⚠️ File only | ⚠️ File only | ✅ |

> **Recommendation:** Use Google Chrome for the best and complete experience.

---

## 👥 Team

**BUILD@CUET Speedathon 2026**
