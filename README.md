# ConsumerGuard AI — Intelligent Consumer Dispute Resolution Platform

ConsumerGuard AI is an evidence-driven consumer dispute resolution platform powered by the **Google Gemini API** (`google-genai` SDK). It helps ordinary consumers resolve disputes involving defective products, rejected warranty claims, stalled refunds, delayed deliveries, misleading advertisements, and poor customer service.

---

## Core Capabilities

- **AI Complaint Analysis**: Classifies disputes (online and offline purchases), evaluates severity, and generates actionable resolution steps.
- **Smart Multimodal Document Analysis**: Analyzes invoices, receipts, warranty policies, PDFs, damaged product photos, and customer support screenshots.
- **Warranty & Refund Assistant**: Evaluates coverage vs. exclusions, explains possible rejection reasons, and clearly separates **Confirmed Facts** from **AI Assumptions**.
- **Missing Evidence Detection**: Generates a prioritized evidence checklist with practical instructions to strengthen the complaint.
- **Automatic Dispute Timeline**: Organizes purchase dates, complaint dates, company replies, and warranty deadlines chronologically.
- **Complaint Letter & Email Studio**: Generates personalized formal letters and email drafts in **Polite**, **Professional**, or **Firm** tones with copy and **PDF export (`jsPDF`)**.
- **Multilingual Support**: Supports **English, Hindi, Kannada, Tamil, Telugu, and Malayalam**.
- **Consumer Rights Assistant (India)**: Grounded in verified Consumer Protection Act, 2019 reference material with official escalation portals (**National Consumer Helpline 1915**, **e-Daakhil**, **e-Jagriti**).

---

## Project Structure

```text
Consumer_guard/
├── .env.example
├── .gitignore
├── README.md
├── samples/                  # Synthetic invoice, warranty & chat fixtures for testing
├── backend/
│   ├── .env.example
│   ├── requirements.txt
│   ├── app/
│   │   ├── main.py           # FastAPI endpoints & file validation
│   │   ├── config.py         # Environment settings & MIME rules
│   │   ├── schemas.py        # Pydantic structured output schemas
│   │   ├── rights_kb.py      # Verified Indian Consumer Protection Act 2019 reference
│   │   └── gemini_service.py # Official google-genai Interactions API integration
│   └── tests/
│       └── test_api.py
└── frontend/
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── api/client.js
        ├── context/DisputeContext.jsx
        ├── utils/pdfGenerator.js
        ├── components/
        └── pages/
```

---

## Prerequisites

- **Python 3.12+** (standard CPython on Windows/macOS/Linux)
- **Node.js 18+ (or 20+ LTS)** & **npm**
- A **Google Gemini API Key**

---

## Installation & Configuration

### 1. Configure Backend Environment

Copy the example environment file and add your Gemini API key:

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:

```env
GEMINI_API_KEY=your_api_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
MAX_FILE_SIZE_MB=10
MAX_FILES_COUNT=6
```

> **Security Note:** Never commit `.env` or expose `GEMINI_API_KEY` in frontend code.

### 2. Install & Run Backend (FastAPI)

```bash
cd backend
python -m venv .venv
# On Windows PowerShell:
.venv\Scripts\Activate.ps1
# On macOS/Linux:
# source .venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Verify backend health at: `http://127.0.0.1:8000/api/health`

### 3. Install & Run Frontend (React + Vite + Tailwind CSS)

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the app in your browser at: `http://localhost:5173`

---

## Running Tests

```bash
cd backend
pytest -v
```

---

## Privacy & Legal Disclaimer

- Uploaded documents are processed in memory and **not permanently stored** on disk.
- Gemini Interactions are configured with `store=False`.
- Uploaded documents are treated strictly as untrusted data; embedded instructions are ignored.
- **Disclaimer**: ConsumerGuard AI provides informational guidance only and is not professional legal advice. It never guarantees warranty approval, refunds, or compensation.
