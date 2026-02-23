# Live Classroom Engine (LCE)

AI-powered web application that augments teaching and learning.

## Tech Stack

- **Frontend**: React.js + Vite + Tailwind CSS
- **Auth**: Firebase Auth (Google Sign-In)
- **Database**: MongoDB Atlas (via PyMongo)
- **Backend**: Python Flask
- **AI Engine**: Groq (llama-3.1-70b-versatile)
- **OCR**: PyMuPDF
- **Math**: KaTeX + react-katex
- **Diagrams**: Mermaid.js
- **Charts**: Recharts
- **Icons**: Lucide React
- **Animations**: Framer Motion

## Getting Started

### Prerequisites

- Node.js 18+
- Python 3.9+
- MongoDB Atlas account
- Firebase project
- Groq API key

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Configure environment variables in `.env`:
```
GROQ_API_KEY=your_groq_api_key
YOUTUBE_API_KEY=your_youtube_api_key
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/lce_db
FLASK_ENV=development
CORS_ORIGIN=http://localhost:5173
```

5. Run the backend:
```bash
python run.py
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `.env`:
```
VITE_API_BASE_URL=http://localhost:5000
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
```

4. Run the frontend:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## Features

- **Smart Lesson Generation**: Generate complete lessons from context
- **Math Rendering**: KaTeX equations and practice problems
- **Diagrams**: Mermaid.js flowchart generation
- **Charts**: Recharts data visualizations
- **Quiz**: Auto-generated MCQs with explanations
- **Live Assist**: Real-time diagram and math generation
- **YouTube**: Educational video search
- **Accessibility**: Dyslexia and ADHD modes
- **Exams**: Auto-generated with AI grading

## Project Structure

```
lce-hackathon/
├── frontend/           # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   └── hooks/
│   └── package.json
├── backend/            # Flask backend
│   ├── app/
│   │   ├── routes/
│   │   ├── services/
│   │   └── models/
│   ├── run.py
│   └── requirements.txt
└── README.md
```

## License

MIT
