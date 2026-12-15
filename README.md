# OvaCare

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](frontend/package.json)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)](backend/package.json)
[![Python](https://img.shields.io/badge/Python-3.11-3776AB?logo=python&logoColor=white)](backend/requirements.txt)

OvaCare is a full-stack AI platform for PCOS ultrasound screening, Grad-CAM explainability, specialist booking, and multilingual patient education.

## Demo

<!-- TODO: Replace with a screenshot or GIF of the OvaCare web app UI -->
> **[App Screenshot / Demo Placeholder]** — Add a capture of the ultrasound scan & Grad-CAM workflow here.

## Key Features

- **AI Ultrasound Screening**: Uploads ovarian ultrasound images (`JPG`, `PNG`, `DICOM`) for PCOS classification (EfficientNetB4 TFLite) and OpenCV-based follicle count estimation.
- **Explainable AI (Grad-CAM)**: Generates heatmap overlays from the Keras `.h5` model highlighting the regions driving each prediction, plus downloadable PDF scan reports.
- **Specialist Directory & Bookings**: Browse PCOS specialists, check time slots, book appointments, submit specialist-match requests, or apply as a provider.
- **Ovi AI Assistant**: Gemini-powered conversational assistant (`POST /api/chat`) for PCOS guidance.
- **Education Hub & 3D Visualization**: Interactive Three.js 3D ovary comparison, curated articles, and newsletter signup.
- **Trilingual UI**: Full internationalization in English (`en`), Sinhala (`si`), and Tamil (`ta`).
- **Authentication**: Email/password signup & login, password reset emails via SMTP, and Google OAuth.

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 18, TypeScript, Tailwind CSS, React Router v6, Framer Motion, Three.js (`@react-three/fiber`), `i18next`, `html2pdf.js` |
| **Node.js API** | Express, Mongoose (MongoDB + `mongodb-memory-server` fallback), JWT, `bcryptjs`, `google-auth-library`, `nodemailer` |
| **Flask AI API** | Flask, TensorFlow / TFLite, OpenCV, `pymongo`, `huggingface_hub`, `google-genai`, Gunicorn |

## Prerequisites

- **Node.js** v18+ and **npm**
- **Python** 3.11+
- **MongoDB** (local instance or Atlas URI — Node.js falls back to an in-memory MongoDB server in dev if unreachable)

## Setup & Usage

### 1. Clone the repository

```bash
git clone https://github.com/ridmii/ovacare.git
cd ovacare
```

### 2. Node.js API (Auth, Profile, Doctors & Bookings)

```bash
cd backend
npm install
cp .env.example .env
# Edit backend/.env with your MongoDB URI, JWT_SECRET, and optional SMTP/OAuth keys
npm run seed
npm run dev
```

Runs on `http://127.0.0.1:5000`.

### 3. Flask AI Backend (Ultrasound Analysis, Grad-CAM, Ovi Chat & Email)

Open a second terminal in `backend/`:

```bash
cd backend
python -m venv venv

# Windows (PowerShell)
.\venv\Scripts\Activate.ps1
# macOS / Linux
source venv/bin/activate

pip install -r requirements.txt
python app.py
```

Runs on `http://127.0.0.1:5001`.

> **Note:** Trained model weights (`.tflite` / `.h5`) are excluded from git. Set `HF_MODEL_REPO` in `backend/.env` to auto-download `best_model_phase3.tflite`, or place weights under `backend/models/pcod_training/outputs/checkpoints/`. Without weights, the Flask API falls back to a mock classifier for local development.

### 4. Frontend

Open a third terminal in `frontend/`:

```bash
cd frontend
npm install
cp .env.example .env
# Edit frontend/.env if your backend URLs or Google OAuth Client ID differ
npm start
```

Runs on `http://localhost:3000`.

### Build & Checks

```bash
# Frontend production build
cd frontend && npm run build

# Frontend lint
cd frontend && npx eslint src --ext .ts,.tsx

# Backend Node.js syntax check
cd backend && npm run check
```

## Environment Variables

### Frontend (`frontend/.env`)

| Variable | Description | Example |
| --- | --- | --- |
| `REACT_APP_API_URL` | Node.js API base URL (no trailing slash) | `http://127.0.0.1:5000` |
| `REACT_APP_FLASK_API` | Flask AI API base URL (no trailing slash) | `http://127.0.0.1:5001` |
| `REACT_APP_GOOGLE_CLIENT_ID` | Google OAuth Web Client ID | `...apps.googleusercontent.com` |

### Backend (`backend/.env`)

See [`backend/.env.example`](backend/.env.example) for the complete annotated template. Key variables:

| Variable | Required | Description |
| --- | --- | --- |
| `PORT` | No | Node.js server port (default `5000`) |
| `BOOKING_MONGODB_URI` | Yes* | MongoDB connection string (`*`falls back to `mongodb-memory-server` in dev) |
| `JWT_SECRET` | Yes | Secret for signing auth JWTs |
| `GOOGLE_CLIENT_ID` | Optional | Google OAuth Client ID for token verification |
| `FRONTEND_URL` | Optional | Frontend URL used in password-reset links (default `http://localhost:3000`) |
| `FLASK_PORT` | No | Flask server port (default `5001`) |
| `FLASK_API_URL` | No | Internal Flask URL used by Node.js booking confirmation emails |
| `SECRET_KEY` | Yes | Flask session secret |
| `CORS_ORIGINS` | No | Comma-separated allowed frontend origins |
| `HF_MODEL_REPO` | Optional | Hugging Face Hub repo for auto-downloading `best_model_phase3.tflite` |
| `GEMINI_API_KEY` | Optional | Google Gemini API key powering the Ovi chatbot (`POST /api/chat`) |
| `GEMINI_MODEL` | Optional | Gemini model name (default `gemini-2.5-flash`) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM` | Optional | SMTP settings for password resets, booking confirmations, and newsletters (`SMTP_SAVE_LOCALLY=true` stores emails in MongoDB for local dev) |

## AI Model & Evaluation

The runtime inference pipeline lives in [`backend/models/`](backend/models/):

- **`classification_model.py`** — EfficientNetB4 (TFLite) binary classifier (`Normal` vs. `PCOS`) with Hugging Face Hub auto-download.
- **`segmentation_model.py`** — OpenCV adaptive thresholding & morphological follicle counter.
- **`gradcam_utils.py`** — Gradient-weighted Class Activation Mapping (Grad-CAM) using the Keras `.h5` checkpoint.

Offline dataset preparation and training pipelines are organized under [`ml/`](ml/).

![Model Evaluation Metrics](screenshots/evaluation-detailed-metrics.png)

## Project Structure

```text
ovacare/
├── frontend/               # React + TypeScript + Tailwind SPA
│   ├── public/             # Static assets & i18n locale bundles (en, si, ta)
│   └── src/
│       ├── components/     # Navbar, Footer, Chatbot, 3D OvaryComparison, UI primitives
│       ├── i18n/           # Translation merge helpers & overrides
│       ├── pages/          # Home, Scan, Education, Doctors, Booking, Auth, Profile
│       ├── routes/         # React Router config & lazy page loaders
│       └── utils/          # API client, AuthContext, PDF report generator
├── backend/                # Dual backend (Node.js API + Flask AI API)
│   ├── api/                # Flask API blueprint & schemas
│   ├── config/             # SMTP / email configuration
│   ├── models/             # Mongoose schemas (*.js) & runtime AI inference (*.py)
│   ├── routes/             # Express routes (auth, profile, doctors, bookings)
│   ├── scripts/            # Migration, TFLite conversion, SMTP test scripts
│   ├── services/           # MongoDB stores, email service, Ovi Gemini chat service
│   ├── utils/              # Image preprocessing & response helpers
│   ├── server.js           # Node.js entry point (port 5000)
│   └── app.py              # Flask entry point (port 5001)
├── ml/                     # Offline ML training, dataset tools & split scripts
├── screenshots/            # Training & evaluation captures
├── render.yaml             # Render Static Site deployment blueprint
└── LICENSE                 # MIT License
```

## Contributing

1. Fork the repository and create a feature branch (`git checkout -b feat/your-feature`).
2. Follow the existing formatting and lint rules (Prettier for JS/TS/CSS, ESLint for `frontend/`, Ruff config in `pyproject.toml` for Python).
3. Verify `cd frontend && npm run build`, `cd frontend && npx eslint src --ext .ts,.tsx`, and `cd backend && npm run check` before opening a pull request.

## License

This project is licensed under the [MIT License](LICENSE).
