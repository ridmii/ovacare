# OvaCare

OvaCare is an AI-powered platform for Polycystic Ovary Syndrome (PCOS) detection and management. It provides a comprehensive ecosystem including AI ultrasound analysis, doctor bookings, educational resources, and user profiles.

## Architecture

The project consists of three main components:
- **Frontend**: React (TypeScript) with Tailwind CSS and Framer Motion.
- **Node.js Backend**: Express API for user authentication, doctor bookings, and MongoDB data management.
- **Flask AI Backend**: Python API powered by TensorFlow and OpenCV for ultrasound analysis and Grad-CAM generation.

## Features

- **AI Ultrasound Analysis**: Upload ultrasound scans to receive automated PCOS diagnosis, confidence scores, follicle count estimates, and ovarian volume.
- **Explainable AI (Grad-CAM)**: Heatmap overlays show exactly which parts of the ultrasound the AI focused on to make its diagnosis.
- **Doctor Bookings**: Browse a directory of specialized doctors and book appointments.
- **Secure Authentication**: Email/password login with secure password resets via email, plus Google OAuth integration.
- **Education Hub**: Curated articles and resources about PCOS management.

## Prerequisites

- Node.js (v18 or higher)
- Python (v3.9 or higher)
- MongoDB (Local instance or Atlas URI)
- Git

## Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/ridmii/ovacare.git
cd ovacare
```

### 2. Frontend Setup
```bash
cd frontend
npm install
```
Create a `.env` file in the `frontend` directory:
```env
REACT_APP_API_URL=http://127.0.0.1:5000
REACT_APP_FLASK_API_URL=http://127.0.0.1:5001
REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id
```

Start the frontend development server:
```bash
npm start
```
*Runs on http://localhost:3000*

### 3. Node.js Backend Setup (API & Auth)
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` directory:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ovacare
JWT_SECRET=your_jwt_secret
FRONTEND_URL=http://localhost:3000
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password
SMTP_FROM=your_email@gmail.com
```

Start the Node server:
```bash
npm run dev
```
*Runs on http://localhost:5000*

### 4. Flask Backend Setup (AI Models)
Open a new terminal in the `backend` directory.

```bash
# Create and activate virtual environment
python -m venv venv
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

Start the Flask server:
```bash
python app.py
```
*Runs on http://127.0.0.1:5001*

## AI Model Details

The AI pipeline is located in `backend/models/`:
- **Classification (`classification_model.py`)**: Uses an EfficientNetB4 model (converted to TFLite) to classify images as Normal or PCOS.
- **Segmentation (`segmentation_model.py`)**: Uses OpenCV adaptive thresholding and morphological operations to detect and count follicles. Falls back to a classification-driven estimate for noisy images.
- **Grad-CAM (`gradcam_utils.py`)**: Uses a full Keras `.h5` model with a persistent `tf.GradientTape` to compute gradients and generate heatmaps showing the model's region of interest.

## Project Structure

```
ovacare/
├── frontend/           # React TypeScript frontend (Pages, Components, Context)
├── backend/            # Dual backend setup
│   ├── api/            # Python Flask Routes (Upload, Analyze)
│   ├── models/         # Python AI logic & Mongoose Schemas (User, Doctor)
│   ├── routes/         # Express Routes (Auth, Doctors, Bookings)
│   ├── services/       # Email services
│   ├── server.js       # Node.js entry point
│   └── app.py          # Flask entry point
```