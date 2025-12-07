# 🧠 MindFlip AI

**MindFlip AI** is an intelligent flashcard generator that instantly creates study materials for any topic using Cloudflare AI. It features a zero-latency streaming UI, meaning cards appear instantly as the AI "thinks," rather than making the user wait.

Live Demo - https://mindflip-frontend.pages.dev/

## ✨ Features

- **🚀 Instant Generation:** Streaming AI response (Server-Sent Events) for zero-wait time.
- **🎨 Modern UI:** Clean, responsive interface built with React & Tailwind CSS.
- **🃏 Study Mode:** Interactive flip-card animation with progress tracking.
- **⚡️ Smart Suggestions:** Auto-suggests related sub-topics as you type.
- **🌍 Edge Powered:** Backend runs on Cloudflare Workers for global low latency.
- **🛡️ Crash Proof:** Robust error handling for network issues or AI hallucinations.

## 🛠️ Tech Stack

**Frontend:**
- React (Vite)
- TypeScript
- Tailwind CSS
- Lucide React (Icons)

**Backend:**
- Cloudflare Workers
- Cloudflare AI (@cf/meta/llama-3-8b-instruct)
- TypeScript

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or later)
- A Cloudflare account (for the backend)

### 1. Frontend Setup
Navigate to the frontend folder and install dependencies:

```bash
cd frontend
npm install
Start the development server:

Bash

npm run dev
2. Backend Setup
Navigate to the backend folder:

Bash

cd backend
npm install
Login to Cloudflare (if not already logged in):

Bash

npx wrangler login
Deploy the worker to the internet:

Bash

npx wrangler deploy
3. Connect them
After deploying the backend, copy the Worker URL (e.g., https://mindflip-backend.yourname.workers.dev).

Open frontend/src/App.tsx.

Update the API_URL constant at the top of the file with your new URL.

📂 Project Structure
mindflip/
├── frontend/           # React Application
│   ├── src/
│   │   ├── App.tsx     # Main Logic & UI
│   │   └── index.css   # Tailwind Imports
│   └── tailwind.config.js
│
└── backend/            # Cloudflare Worker
    ├── src/
    │   └── index.ts    # AI Streaming Logic
    └── wrangler.jsonc  # Cloudflare Config
🤝 Contributing
1. Fork the Project

2. Create your Feature Branch (git checkout -b feature/AmazingFeature)

3. Commit your Changes (git commit -m 'Adgit add .d some AmazingFeature')

4. Push to the Branch (git push origin feature/AmazingFeature)

5. Open a Pull Request
