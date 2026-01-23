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

### 1. Multi-Step Signup Flow
- **Step 1:** Basic Profile (Name, Email, Password, Education Level)
- **Step 2:** Academic Profile (Institution, CGPA, Skills, Interests)

### 2. Career Knowledge Graph
Structured understanding of skills, education, and roles—see how everything connects.

### 3. What-If Career Simulation
Explore multiple possible futures safely. Test decisions before committing.

### 4. Micro-Pivot Re-Routing
Alternative paths when setbacks occur. Failure becomes a detour, not a dead end.

### 5. Social Authentication (Coming Soon)
- Google Sign-In
- GitHub Sign-In
- LinkedIn Sign-In

---

## 👥 Target Users

- **School Students** — Career discovery & exploration
- **Arts & Science Students** — Skill-based career pathways
- **Engineering Students** — Specialization & optimization

---

## 📱 Application Pages

| Page | Purpose |
|------|---------|
| Landing Page | Product overview with GPS metaphor |
| Login Page | Sign in with email or social providers |
| Sign Up (Step 1) | Basic profile & education level |
| Academic Profile (Step 2) | Skills, CGPA, setbacks |
| Dashboard | GPS roadmap + What-If simulation |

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

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/signup` | Create new user account |
| POST | `/auth/login` | Login and get JWT token |
| GET | `/auth/profile` | Get current user profile |
| PUT | `/auth/profile/academic` | Update academic profile |
| GET | `/health` | Health check endpoint |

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

- [x] Multi-step signup flow
- [x] User authentication (JWT)
- [x] Academic profile collection
- [x] GPS-style career visualization
- [x] What-If simulation UI
- [x] Social login UI (Google, GitHub, LinkedIn)
- [ ] Social login backend integration
- [ ] AI-powered career recommendations
- [ ] Real career data API
- [ ] Personalized roadmaps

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
