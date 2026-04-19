# 🩺 SymptomSense — AI Healthcare Symptom Checker

> **Educational purposes only.** This application does not provide medical advice or diagnosis.

A web-based healthcare symptom checker powered by Claude (Anthropic LLM). Users input symptoms and receive probable conditions, next steps, and safety guidance — all with clear educational disclaimers.

---

## 📸 Features

- **Symptom Analysis** — Enter free-text symptoms, get AI-generated probable conditions and recommended next steps
- **Safety Disclaimers** — Every response includes a clear educational disclaimer
- **Query History** — All queries saved in SQLite, viewable and deletable from the UI
- **Example Prompts** — Quick-fill chips to help users get started
- **Clean UI** — Responsive HTML/CSS/JS frontend with smooth interactions

---

## 🛠 Tech Stack

| Layer     | Technology                  |
|-----------|-----------------------------|
| Backend   | Node.js + Express           |
| LLM       | Anthropic Claude (claude-sonnet-4-20250514) |
| Database  | SQLite via `better-sqlite3` |
| Frontend  | HTML + CSS + Vanilla JS     |

---

## 🚀 Getting Started

### Prerequisites

- Node.js **v18+**
- An [Anthropic API key](https://console.anthropic.com/)

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/username/healthcare-symptom-checker.git
cd healthcare-symptom-checker

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Edit .env and add your ANTHROPIC_API_KEY

# 4. Start the server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Development (with auto-reload)

```bash
npm run dev
```

---

## 📁 Project Structure

```
healthcare-symptom-checker/
├── public/
│   └── index.html        # Frontend UI
├── server.js             # Express server + API routes
├── package.json
├── .env.example          # Environment variable template
├── .gitignore
└── README.md
```

---

## 🔌 API Endpoints

### `POST /api/check`
Analyze symptoms using Claude LLM.

**Request:**
```json
{ "symptoms": "sore throat and fever since yesterday" }
```

**Response:**
```json
{
  "result": "Based on your symptoms...\n\n⚠️ DISCLAIMER: This information is for educational purposes only..."
}
```

### `GET /api/history`
Returns the 10 most recent symptom queries.

**Response:**
```json
[
  {
    "id": 1,
    "symptoms": "sore throat and fever",
    "response": "...",
    "created_at": "2025-01-01 12:00:00"
  }
]
```

### `DELETE /api/history/:id`
Delete a specific query record.

---

## ⚠️ Disclaimer

This application is built **for educational purposes only**. It does not:
- Provide medical diagnoses
- Replace professional medical advice
- Constitute a doctor-patient relationship

Always consult a qualified healthcare professional for any medical concerns.

---

## 📋 Submission Checklist

- [x] App runs without errors (`npm start`)
- [x] Code properly structured and named
- [x] No `node_modules` committed
- [x] No `.env` committed (only `.env.example`)
- [x] No build artifacts
- [x] Branch: `main`
- [x] README with setup instructions
- [x] Educational disclaimers in every LLM response
