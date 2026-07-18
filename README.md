# ORBIT AI 🚀

**Optimized Routing for Building Individual Talent**

> Navigate your career like a GPS, not a guess.

![ORBIT AI Banner](https://img.shields.io/badge/ORBIT-AI-blue?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688?style=flat-square&logo=fastapi)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## 📋 Project Description

ORBIT AI is an **AI-powered career navigation platform** designed to help students and professionals navigate their career paths intelligently. Unlike traditional career counseling that offers generic advice, ORBIT AI treats career planning as a **navigation problem** — similar to how GPS helps you reach your destination.

**The Problem:** Students often struggle with career decisions, especially after academic setbacks. Traditional guidance is linear and doesn't adapt to individual circumstances.

**Our Solution:** ORBIT AI creates personalized, adaptive career roadmaps that:
- Analyze your current education, skills, and interests (Start Point)
- Understand your career aspirations (Destination)
- Generate step-by-step actionable roadmaps (Route)
- Adapt when setbacks occur — arrears, skill gaps, or career pivots (Re-routing)
- Simulate "What-If" scenarios to explore alternative career paths safely

---

## 🛠️ Tools Used

### Frontend Technologies
| Tool | Version | Purpose |
|------|---------|---------|
| **React** | 18.x | UI component library |
| **Vite** | 5.x | Build tool & dev server |
| **React Router** | 6.x | Client-side routing |
| **Framer Motion** | 10.x | Animations & transitions |
| **Lucide React** | Latest | Icon library |

### Backend Technologies
| Tool | Version | Purpose |
|------|---------|---------|
| **Python** | 3.9+ | Backend language |
| **FastAPI** | 0.100+ | REST API framework |
| **SQLAlchemy** | 2.x | Database ORM |
| **SQLite** | 3.x | Development database |
| **JWT (PyJWT)** | 2.x | Authentication tokens |
| **bcrypt** | 4.x | Password hashing |
| **Uvicorn** | 0.23+ | ASGI server |

### Development Tools
| Tool | Purpose |
|------|---------|
| **Git** | Version control |
| **npm** | Package management |
| **VS Code** | Code editor |
| **Postman** | API testing |

---

## 🎯 What is ORBIT AI?

---

## ✨ Core Features

### 🎯 Career Discovery
- **Career Personality Quiz** — 7-question interactive quiz to discover ideal career paths
- **AI Career Chat** — Conversational AI for personalized career guidance
- **Skills Gap Analysis** — AI-powered skill gap detection with learning recommendations

### 🎓 Education Planning
- **College Predictor** — Predict colleges based on JEE, NEET, CAT, 12th Board scores
- **Higher Studies Explorer** — Browse MS, MBA, and study abroad options
- **Course Recommendations** — Curated courses from top platforms

### 💼 Career Preparation
- **AI Mock Interview** — Practice interviews with AI feedback (5 questions per session)
- **Resume Analyzer** — Get AI insights on your resume
- **Job Opportunities** — Browse and apply for relevant jobs

### 📊 Market Intelligence
- **Market Trends Live** — Real-time industry insights for 8 sectors
- **Mentor Connect** — Connect with industry professionals
- **Goal Tracker** — Set and track career milestones

### 🎓 Learning & Development
- **Learning Roadmap** — Interactive train-track learning path with milestones
- **Skill Assessment** — Evaluate your current skill levels with AI analysis
- **Personalized Recommendations** — AI-curated courses and resources

### 🤖 Multi-Agent AI System
ORBIT AI uses a collaborative AI architecture with 5 specialized agents:
- **Scenario Generator** — Creates possible career futures
- **Risk & Fragility Agent** — Evaluates career path risks
- **What-If Simulator** — Tests counterfactual scenarios
- **Roadmap Planner** — Creates step-by-step learning paths
- **Re-Routing Agent** — Adjusts paths when setbacks occur

### 🔐 Profile-Locked Features
Advanced features unlock after completing your academic profile:
- AI Mock Interview
- Skills Gap Analysis
- Mentor Connect
- Market Trends Live

---

## 👥 Target Users

- **School Students** — Career discovery & exploration
- **Arts & Science Students** — Skill-based career pathways
- **Engineering Students** — Specialization & optimization

---

## 📱 Application Pages

| Page | Description |
|------|-------------|
| **Landing Page** | Product overview with GPS metaphor |
| **Login / Sign Up** | Authentication with multi-step profile |
| **Dashboard** | Smart dashboard with career insights |
| **AI Career Chat** | Conversational AI career guidance |
| **Career Quiz** | Personality-based career discovery |
| **College Predictor** | Predict colleges by exam scores |
| **Goal Tracker** | Set and track career milestones |
| **Learning Roadmap** | Interactive train-track learning path |
| **Skill Assessment** | Evaluate current skill levels |
| **Mock Interview** | AI-powered interview practice 🔒 |
| **Skills Gap** | AI skill gap analysis 🔒 |
| **Mentors** | Connect with industry experts 🔒 |
| **Market Trends** | Live industry insights 🔒 |
| **Resume Analyzer** | AI resume feedback |
| **Courses** | Course recommendations |
| **Higher Studies** | Graduate study options |
| **Jobs** | Job opportunities |
| **My Account** | User profile & settings |
| **Settings** | App preferences & accessibility |
| **Help & Support** | FAQs and contact |

🔒 = Requires profile completion

---

## 🛠️ Tech Stack

### Frontend
- **React 18** with Vite
- **Framer Motion** for animations
- **React Router** for navigation
- **Lucide React** for icons

### Backend
- **FastAPI** with Python
- **SQLAlchemy** ORM
- **SQLite** (development) / PostgreSQL (production)
- **JWT Authentication** with bcrypt password hashing

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Python 3.9+
- npm or yarn

### Installation

#### 1. Clone the Repository
```bash
git clone https://github.com/Phantom-deluxe06/Ai-Powered-Career-Navigation-System.git
cd Ai-Powered-Career-Navigation-System
```

#### 2. Setup Frontend
```bash
# Install frontend dependencies
npm install

# Start frontend development server
npm run dev
```

#### 3. Setup Backend
```bash
# Navigate to backend directory
cd backend

# Create virtual environment (optional but recommended)
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # Linux/Mac

# Install Python dependencies
pip install -r requirements.txt

# Start backend server
python -m uvicorn main:app --reload --port 8000
```

#### 4. Access the Application
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:8000
- **API Docs:** http://localhost:8000/docs

---

## 🔑 Environment Variables

Create a `.env` file in the `backend` directory:

```env
# Database (optional - defaults to SQLite)
DATABASE_URL=sqlite:///./orbit_ai.db

# JWT Secret (change in production!)
SECRET_KEY=your-secret-key-here

# Gemini AI API Key (for AI features)
GEMINI_API_KEY=your-gemini-api-key
```

---

## 📁 Project Structure

```
Ai-Powered-Career-Navigation-System/
├── src/                        # Frontend React app
│   ├── components/             # Reusable UI components
│   │   ├── Navbar.jsx
│   │   └── RouteGuards.jsx
│   ├── context/                # React Context providers
│   │   └── AuthContext.jsx
│   ├── pages/                  # Application pages
│   │   ├── LandingPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── SignUpPage.jsx
│   │   ├── AcademicProfilePage.jsx
│   │   └── GeneralDashboard.jsx
│   ├── services/               # API service layer
│   │   └── authService.js
│   ├── App.jsx                 # Main app with routing
│   ├── index.css               # Global styles
│   └── main.jsx                # Entry point
├── backend/                    # FastAPI backend
│   ├── main.py                 # API entry point
│   ├── auth_routes.py          # Authentication endpoints
│   ├── models.py               # SQLAlchemy models
│   ├── schemas.py              # Pydantic schemas
│   ├── database.py             # Database configuration
│   └── requirements.txt        # Python dependencies
├── public/
├── package.json
└── README.md
```

---

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Create new user account |
| POST | `/api/auth/login` | Login and get JWT token |
| GET | `/api/auth/me` | Get current user profile |
| PUT | `/api/auth/profile` | Update user profile |
| POST | `/api/auth/academic-profile` | Submit academic profile |

### Career Navigation
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/generate-roadmap` | Generate career roadmap |
| POST | `/api/reroute` | Generate alternative path |
| GET | `/api/market-trends/{role_id}` | Get market trends for role |

### ORBIT AI (Multi-Agent)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/orbit/analyze` | Full career analysis |
| POST | `/api/orbit/scenarios` | Generate career scenarios |
| POST | `/api/orbit/simulate` | Run what-if simulation |
| POST | `/api/orbit/roadmap` | Generate detailed roadmap |
| GET | `/api/health` | Health check endpoint |

---

## 🎨 Design Language

| Element | Value |
|---------|-------|
| Primary Colors | Deep purple, slate gray |
| Accent Colors | Orange (#f97316), Blue (#3b82f6) |
| Typography | Inter (sans-serif) |
| Style | Modern, glassmorphism, gradient-rich |

---

## 🔮 Roadmap

### ✅ Completed
- [x] Multi-step signup flow
- [x] User authentication (JWT)
- [x] Academic profile collection
- [x] AI Career Chat with Gemini AI
- [x] Career Personality Quiz
- [x] College Predictor (JEE/NEET/CAT/Boards)
- [x] AI Mock Interview with feedback
- [x] Skills Gap Analysis
- [x] Market Trends Live (8 industries)
- [x] Mentor Profiles
- [x] Goal Tracker with localStorage
- [x] Resume Analyzer
- [x] Help & Support page
- [x] Mobile-responsive sidebar
- [x] Profile-based page locking
- [x] Learning Roadmap with train animation
- [x] Skill Assessment page
- [x] Multi-Agent AI System (5 agents)
- [x] Text-to-Speech accessibility
- [x] Android APK build

### 🚧 In Progress
- [ ] Multi-language support (Hindi, Tamil, Telugu)
- [ ] Social login backend integration

### 📋 Planned
- [ ] Push notifications for goals
- [ ] AI resume builder
- [ ] Career path visualization

---

## 📝 Hackathon Notes

> **This is a hackathon prototype.**

- Backend uses SQLite for easy setup (no external database needed)
- Social login buttons are UI-ready (backend integration pending)
- Focus is on **UI/UX flow** and **concept clarity**
- "Limited Access" badges clearly label preview data

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📱 Mobile App

ORBIT AI is available as an Android application:

- **APK:** `ORBIT AI.apk` — Direct installation
- **AAB:** `ORBIT AI.aab` — Play Store bundle

### Building from Source
```bash
# Build production frontend
npm run build

# Sync with Android (requires Capacitor setup)
npx cap sync android

# Open in Android Studio
npx cap open android
```

---

## 📄 License

This project is licensed under the MIT License.

---

## 👤 Author

**Phantom-deluxe06**

- GitHub: [@Phantom-deluxe06](https://github.com/Phantom-deluxe06)

---

<p align="center">
  <strong>ORBIT AI</strong> — Career navigation that adapts to you 🌟
</p>
