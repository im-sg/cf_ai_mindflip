# Mindflip AI (Flashcard App) Development Plan (Markdown)

This document outlines the **four-phase development plan** for building an AI-powered Flashcard Generator using **Cloudflare Workers AI + React (Vite) + TailwindCSS**.

Each phase includes:

* Goal
* What to build
* The exact prompt you would use when collaborating with an AI coding assistant

---

#  Mindflip AI App — Full Build Plan

## **Phase 1: UI/UX Design**

### **Goal:**

Create a clean, modern SaaS-style dashboard UI for generating and studying flashcards.

### **Key Features:**

* React + Tailwind CSS frontend
* Sidebar or top navigation bar
* Input panel for "Generate Flashcards"
* Deck Grid layout
* Lucide React Icons
* Professional SaaS look

### **Prompt:**

```
Create a React frontend using Tailwind CSS. I want a clean, professional UI with a sidebar or top nav. It should have an input section to 'Generate Flashcards' and a grid layout to display 'Decks'. Use Lucide-React for icons. Make it look like the attached screenshot.
```

---

## **Phase 2: Logic & State Management**

### **Goal:**

Make the UI functional: generate decks, view deck details, and study cards.

### **Key Features:**

* Add useState for decks
* Clicking "Generate" creates a new deck object
* Add "Study Mode"

  * Flip card (CSS 3D rotate)
  * Next/previous buttons
* Add dropdown to select card count (5, 10, 20)

### **Prompt:**

```
Update the App.tsx. When I click 'Generate', it should create a new deck object in the state. Add a 'Study Mode' view where I can click a card to flip it (CSS 3D transform) and click 'Next' to see the next card. Add a dropdown to select the number of cards (5, 10, 20).
```

---

## **Phase 3: Backend Integration (Cloudflare Workers)**

### **Goal:**

Connect frontend → Worker → Workers AI (Llama 3).

### **Key Features:**

* TypeScript Worker
* Endpoint: `POST /generate` with `{ topic, count }`
* Workers AI call using `@cloudflare/ai`
* Prompt instructing Llama to output **JSON flashcards**
* Add full CORS support for local development

### **Prompt:**

```
Write a Cloudflare Worker in TypeScript. It needs to accept a POST request with { topic, count }. Use @cloudflare/ai to call Llama-3. The prompt should ask the AI to generate JSON data for flashcards. Handle CORS headers so my local React app can talk to it.
```

---

## **Phase 4: Streaming Optimization (Special Sauce)**

### **Goal:**

Generate cards progressively rather than waiting for full response.

### **Key Features:**

* Backend returns **stream: true**
* Worker outputs **one JSON card per line** (NDJSON)
* Frontend consumes ReadableStream
* Uses `response.body.getReader()`
* UI updates in real time

### **Prompt:**

```
Instead of waiting 10 seconds for all cards to generate, I want them to stream in.

Update the Backend to return stream: true and output one JSON object per line.

Update the Frontend to use getReader() and parse the stream. It needs to handle the data: prefix sent by Cloudflare and update the UI in real-time as new cards arrive.
```

---

# Finished

You now have a complete Markdown file describing the four development phases + the exact prompts used for each.

Let me know if you'd like:

* A README version
* A version with diagrams
* Code scaffolding for any phase
* A deployable template

