# Mini AI Chatbot (10-minute project)

This project builds a tiny AI chatbot:
- Backend: Node.js + Express
- Frontend: Plain HTML + JS
- AI: OpenAI Chat Completions

## 1) Prerequisites
- Node.js 18+ (recommended)

## 2) Setup
```bash
npm install
```

Create `.env` in the project folder (copy from `.env.example`):
```bash
cp .env.example .env
```
Then edit `.env` and set:
```bash
OPENAI_API_KEY=your_key_here
```

## 3) Run backend
```bash
npm start
```
You should see:
```
Server running on http://localhost:5000
```

## 4) Run frontend
Open `index.html` in your browser.

## 5) Troubleshooting
- If you see CORS/network issues, confirm the backend is running and `SERVER_URL` in `index.html` matches.
- If you get `Missing OPENAI_API_KEY`, ensure `.env` exists and has the key.

## Optional upgrades
- Add chat history (send multiple messages to the API)
- Add streaming responses
- Add RAG with PDFs
