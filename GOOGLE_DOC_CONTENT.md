# ORBIT AI - Google Documentation

> **Optimized Routing for Building Individual Talent**
> Navigate your career like a GPS, not a guess.

---

## 🎯 Quick Overview

ORBIT AI is an **AI-powered career navigation platform** that treats career planning like GPS navigation. Instead of generic advice, it provides personalized, adaptive roadmaps that adjust when life happens.

| Feature | Description |
|---------|-------------|
| **Start Point** | Analyze your education, skills, interests |
| **Destination** | Understand your career aspirations |
| **Route** | Generate step-by-step roadmaps |
| **Re-routing** | Adapt when setbacks occur |
| **What-If** | Simulate alternative career paths |

---

## 🛠️ Technology Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| React 18 | UI Components |
| Vite 5 | Build Tool |
| Framer Motion | Animations |
| React Router 6 | Navigation |
| Lucide React | Icons |

### Backend
| Technology | Purpose |
|------------|---------|
| FastAPI | REST API Framework |
| Python 3.9+ | Backend Language |
| SQLAlchemy | Database ORM |
| SQLite/PostgreSQL | Database |
| JWT (PyJWT) | Authentication |
| Google Gemini AI | AI Features |

---

## ✨ Core Features

### 1. Career Discovery
- **Career Personality Quiz** — 7-question interactive quiz to discover ideal career paths
- **AI Career Chat** — Conversational AI using multi-agent system for personalized guidance
- **Skills Gap Analysis** — AI-powered skill gap detection with learning recommendations

### 2. Education Planning
- **College Predictor** — Predict colleges based on JEE, NEET, CAT, 12th Board scores
- **Higher Studies Explorer** — Browse MS, MBA, and study abroad options
- **Course Recommendations** — Curated courses from top platforms

### 3. Career Preparation
- **AI Mock Interview** — Practice interviews with AI feedback (5 questions per session)
- **Resume Analyzer** — Get AI insights on your resume with ATS compatibility check
- **Job Opportunities** — Browse and apply for relevant jobs

### 4. Market Intelligence
- **Market Trends Live** — Real-time industry insights for 8 sectors
- **Mentor Connect** — Connect with industry professionals
- **Goal Tracker** — Set and track career milestones

### 5. Learning & Development
- **Learning Roadmap** — Interactive train-track learning path with milestones
- **Skill Assessment** — Evaluate your current skill levels with AI analysis
- **Personalized Recommendations** — AI-curated courses and resources

---

## 🤖 Multi-Agent AI System

ORBIT AI uses a collaborative AI architecture with 5 specialized agents:

```
┌─────────────────────────────────────────────────────────────┐
│                    Agent Orchestrator                        │
│                  (Coordinates all agents)                    │
└──────────────┬──────────────────────────────────────────────┘
               │
    ┌──────────┴──────────┐
    ▼                     ▼
┌──────────────┐  ┌──────────────┐
│  Scenario    │  │    Risk &    │
│  Generator   │→ │   Fragility  │
│    Agent     │  │    Agent     │
└──────────────┘  └──────────────┘
                         │
    ┌────────────────────┼────────────────────┐
    ▼                    ▼                    ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│   What-If    │  │   Roadmap    │  │  Re-Routing  │
│  Simulator   │  │   Planner    │  │    Agent     │
└──────────────┘  └──────────────┘  └──────────────┘
```

| Agent | Function |
|-------|----------|
| **Scenario Generator** | Creates possible career futures based on profile & market trends |
| **Risk & Fragility** | Evaluates risks like skill gaps, market volatility, competition |
| **What-If Simulator** | Tests scenarios: skill delay, market shift, academic setback |
| **Roadmap Planner** | Creates detailed step-by-step learning paths |
| **Re-Routing Agent** | Monitors progress and suggests alternative paths |

---

## 👥 Target Users

| User Type | Description |
|-----------|-------------|
| 🎓 School Students | Career discovery & exploration |
| 📚 Arts & Science Students | Skill-based career pathways |
| ⚙️ Engineering Students | Specialization & optimization |

---

## 📱 Application Pages

| Page | Description | Access |
|------|-------------|--------|
| Landing Page | Product overview with GPS metaphor | Public |
| Login / Sign Up | Authentication with multi-step profile | Public |
| Dashboard | Smart dashboard with career insights | Authenticated |
| AI Career Chat | Conversational AI career guidance | Profile Required |
| Career Quiz | Personality-based career discovery | Authenticated |
| College Predictor | Predict colleges by exam scores | Authenticated |
| Goal Tracker | Set and track career milestones | Authenticated |
| Learning Roadmap | Interactive train-track learning path | Authenticated |
| Skill Assessment | Evaluate current skill levels | Authenticated |
| Mock Interview | AI-powered interview practice | 🔒 Profile Required |
| Skills Gap | AI skill gap analysis | 🔒 Profile Required |
| Mentors | Connect with industry experts | 🔒 Profile Required |
| Market Trends | Live industry insights | 🔒 Profile Required |
| Resume Analyzer | AI resume feedback | Authenticated |
| Courses | Course recommendations | Authenticated |
| Higher Studies | Graduate study options | Authenticated |
| Jobs | Job opportunities | Authenticated |
| Help & Support | FAQs and contact | Authenticated |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Python 3.9+
- npm or yarn

### Quick Start

#### 1. Clone Repository
```bash
git clone https://github.com/Phantom-deluxe06/Ai-Powered-Career-Navigation-System.git
cd Ai-Powered-Career-Navigation-System
```

#### 2. Start Frontend
```bash
npm install
npm run dev
```
**Access at:** http://localhost:5173

#### 3. Start Backend
```bash
cd Backend
python -m venv venv
venv\Scripts\activate  # Windows
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```
**API at:** http://localhost:8000
**Docs at:** http://localhost:8000/docs

---

## 🔑 Environment Variables

### Backend (.env)
```env
DATABASE_URL=sqlite:///./orbit_ai.db
SECRET_KEY=your-secret-key-here
GEMINI_API_KEY=your-gemini-api-key
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:8000
```

---

## 🔌 API Reference

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Create account |
| POST | `/api/auth/login` | Get JWT token |
| GET | `/api/auth/me` | Get user profile |
| PUT | `/api/auth/profile` | Update profile |
| POST | `/api/auth/academic-profile` | Submit academic info |

### Career Navigation
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/generate-roadmap` | Generate career roadmap |
| POST | `/api/reroute` | Generate alternative path |
| GET | `/api/market-trends/{role}` | Get market trends |

### ORBIT AI (Multi-Agent)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/orbit/analyze` | Full career analysis |
| POST | `/api/orbit/scenarios` | Generate scenarios |
| POST | `/api/orbit/simulate` | Run what-if simulation |
| POST | `/api/orbit/roadmap` | Generate roadmap |
| GET | `/api/orbit/agents` | List available agents |

---

## 📱 Mobile App

ORBIT AI is available as an Android application:

- **APK:** `ORBIT AI.apk` — Direct installation
- **AAB:** `ORBIT AI.aab` — Play Store bundle

### Features
- All web features available
- Native bottom navigation
- Touch-optimized UI
- Offline caching
- Camera access for resume upload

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
- Multi-step signup flow
- JWT Authentication
- Academic profile collection
- AI Career Chat with Gemini AI
- Career Personality Quiz
- College Predictor (JEE/NEET/CAT/Boards)
- AI Mock Interview with feedback
- Skills Gap Analysis
- Market Trends Live (8 industries)
- Mentor Profiles
- Goal Tracker
- Resume Analyzer
- Learning Roadmap with train animation
- Skill Assessment
- Multi-Agent AI System (5 agents)
- Text-to-Speech accessibility
- Android APK build
- Mobile-responsive UI

### 🚧 In Progress
- Multi-language support (Hindi, Tamil, Telugu)
- Social login backend integration

### 📋 Planned
- Push notifications for goals
- AI resume builder
- Career path visualization

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 👤 Author

**Phantom-deluxe06**

- GitHub: [@Phantom-deluxe06](https://github.com/Phantom-deluxe06)

---

<p align="center">
  <strong>ORBIT AI</strong> — Career navigation that adapts to you 🌟
</p>
