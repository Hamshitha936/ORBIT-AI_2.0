# ORBIT AI - Complete Documentation 📚

> **Optimized Routing for Building Individual Talent**  
> *Navigate your career like a GPS, not a guess.*

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Architecture Overview](#2-architecture-overview)
3. [Technology Stack](#3-technology-stack)
4. [Project Structure](#4-project-structure)
5. [Frontend Documentation](#5-frontend-documentation)
6. [Backend Documentation](#6-backend-documentation)
7. [Multi-Agent AI System](#7-multi-agent-ai-system)
8. [Database Schema](#8-database-schema)
9. [API Reference](#9-api-reference)
10. [Authentication System](#10-authentication-system)
11. [Features Documentation](#11-features-documentation)
12. [Environment Variables](#12-environment-variables)
13. [Installation & Setup](#13-installation--setup)
14. [Deployment Guide](#14-deployment-guide)
15. [Mobile App (APK)](#15-mobile-app-apk)

---

## 1. Project Overview

### 1.1 What is ORBIT AI?

ORBIT AI is an **AI-powered career navigation platform** designed to help students and professionals navigate their career paths intelligently. Unlike traditional career counseling that offers generic advice, ORBIT AI treats career planning as a **navigation problem** — similar to how GPS helps you reach your destination.

### 1.2 The Problem We Solve

Students often struggle with career decisions, especially after academic setbacks. Traditional guidance is linear and doesn't adapt to individual circumstances.

### 1.3 Our Solution

ORBIT AI creates personalized, adaptive career roadmaps that:

- **Analyze** your current education, skills, and interests (Start Point)
- **Understand** your career aspirations (Destination)
- **Generate** step-by-step actionable roadmaps (Route)
- **Adapt** when setbacks occur — arrears, skill gaps, or career pivots (Re-routing)
- **Simulate** "What-If" scenarios to explore alternative career paths safely

### 1.4 Target Users

| User Type | Description |
|-----------|-------------|
| School Students | Career discovery & exploration |
| Arts & Science Students | Skill-based career pathways |
| Engineering Students | Specialization & optimization |

---

## 2. Architecture Overview

### 2.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT (Browser)                         │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │                    React 18 + Vite 5                        │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │ │
│  │  │  Pages   │  │Components│  │ Context  │  │ Services │   │ │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │ │
│  └─────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼ REST API (HTTP/JSON)
┌─────────────────────────────────────────────────────────────────┐
│                       BACKEND SERVER                             │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │                    FastAPI 0.109+                           │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │ │
│  │  │ Auth API │  │Career API│  │Orbit API │  │Market API│   │ │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │ │
│  │                                                             │ │
│  │  ┌─────────────────────────────────────────────────────────┐│ │
│  │  │              Multi-Agent AI System                      ││ │
│  │  │  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐       ││ │
│  │  │  │Scenario │ │  Risk   │ │ What-If │ │Roadmap  │       ││ │
│  │  │  │Generator│ │Analyzer │ │Simulator│ │Planner  │       ││ │
│  │  │  └─────────┘ └─────────┘ └─────────┘ └─────────┘       ││ │
│  │  │                    ┌─────────┐                          ││ │
│  │  │                    │Re-Route │                          ││ │
│  │  │                    │ Agent   │                          ││ │
│  │  │                    └─────────┘                          ││ │
│  │  └─────────────────────────────────────────────────────────┘│ │
│  └─────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│  ┌──────────────┐                    ┌─────────────────────┐   │
│  │  SQLAlchemy  │ ◄─────────────────▶│  SQLite/PostgreSQL  │   │
│  │     ORM      │                    │      Database       │   │
│  └──────────────┘                    └─────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    External Services                             │
│  ┌─────────────────────────────────────────────────────────────┐ │
│  │                  Google Gemini AI API                       │ │
│  │              (AI Features & Chat Responses)                 │ │
│  └─────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
```

### 2.2 Data Flow

1. **User Interaction** → React Frontend captures user input
2. **API Request** → authService/orbitApi sends request to FastAPI backend
3. **Authentication** → JWT token validation via HTTPBearer
4. **Business Logic** → Career Engine / Multi-Agent System processes request
5. **AI Processing** → Gemini AI generates intelligent responses
6. **Database** → SQLAlchemy ORM manages data persistence
7. **Response** → JSON response sent back to frontend
8. **UI Update** → React state updates, Framer Motion animates changes

---

## 3. Technology Stack

### 3.1 Frontend Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.2.0 | UI component library |
| **Vite** | 5.0.0 | Build tool & dev server |
| **React Router** | 6.20.0 | Client-side routing |
| **Framer Motion** | 10.16.0 | Animations & transitions |
| **Lucide React** | 0.294.0 | Icon library |

### 3.2 Backend Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| **Python** | 3.9+ | Backend language |
| **FastAPI** | 0.109.0 | REST API framework |
| **SQLAlchemy** | 2.0.46 | Database ORM |
| **SQLite** | 3.x | Development database |
| **PostgreSQL** | - | Production database |
| **Pydantic** | 2.5.0 | Data validation |
| **PyJWT (python-jose)** | 3.5.0 | JWT authentication |
| **bcrypt (passlib)** | 5.0.0 | Password hashing |
| **Uvicorn** | 0.27.0 | ASGI server |
| **Gunicorn** | - | Production WSGI server |
| **Google Generative AI** | 0.3.2 | Gemini AI integration |

### 3.3 Development Tools

| Tool | Purpose |
|------|---------|
| **Git** | Version control |
| **npm** | Frontend package management |
| **pip** | Python package management |
| **VS Code** | Code editor |
| **Postman** | API testing |

---

## 4. Project Structure

```
Ai-Powered-Career-Navigation-System/
├── src/                              # Frontend React application
│   ├── components/                   # Reusable UI components (22 files)
│   │   ├── AgentConversation.jsx     # Multi-agent AI chat interface
│   │   ├── ChatBot.jsx               # Floating AI chatbot
│   │   ├── DestinationSelector.jsx   # Career destination picker
│   │   ├── DetourPanel.jsx           # Alternative path display
│   │   ├── LanguageSelector.jsx      # Multi-language support
│   │   ├── MilestoneCard.jsx         # Roadmap milestone display
│   │   ├── Navbar.jsx                # Top navigation bar
│   │   ├── NavigationMap.jsx         # Visual career roadmap
│   │   ├── RouteGuards.jsx           # Protected route components
│   │   ├── Sidebar.jsx               # Main navigation sidebar
│   │   ├── StudentProfileForm.jsx    # Profile input form
│   │   └── TranslatedText.jsx        # i18n text wrapper
│   ├── context/                      # React Context providers (3 files)
│   │   ├── AuthContext.jsx           # Authentication state
│   │   ├── LanguageContext.jsx       # Language/i18n state
│   │   └── TTSContext.jsx            # Text-to-Speech state
│   ├── pages/                        # Application pages (59 files)
│   │   ├── AcademicProfilePage.jsx   # Step 2 onboarding
│   │   ├── AICareerResultPage.jsx    # AI analysis results
│   │   ├── AIChatPage.jsx            # AI career chat
│   │   ├── CareerQuizPage.jsx        # Career personality quiz
│   │   ├── CollegePredictorPage.jsx  # College prediction tool
│   │   ├── CoursesPage.jsx           # Course recommendations
│   │   ├── DashboardPage.jsx         # Legacy dashboard
│   │   ├── FullDashboard.jsx         # Full feature dashboard
│   │   ├── GeneralDashboard.jsx      # Main smart dashboard
│   │   ├── GoalTrackerPage.jsx       # Career goal tracker
│   │   ├── HelpSupportPage.jsx       # FAQ & support
│   │   ├── HigherStudiesPage.jsx     # MS/MBA explorer
│   │   ├── JobsPage.jsx              # Job opportunities
│   │   ├── LandingPage.jsx           # Homepage
│   │   ├── LearningRoadmapPage.jsx   # Interactive learning path
│   │   ├── LimitedAccessPage.jsx     # Profile-locked content
│   │   ├── LoginPage.jsx             # User login
│   │   ├── MarketTrendsPage.jsx      # Industry trends
│   │   ├── MentorProfilesPage.jsx    # Mentor directory
│   │   ├── MockInterviewPage.jsx     # AI interview practice
│   │   ├── MyAccountPage.jsx         # User account settings
│   │   ├── ProfilePage.jsx           # User profile view
│   │   ├── ResumeAnalyzerPage.jsx    # AI resume analysis
│   │   ├── RoadmapPage.jsx           # Career roadmap
│   │   ├── SettingsPage.jsx          # App settings
│   │   ├── SignUpPage.jsx            # User registration
│   │   ├── SkillAssessmentPage.jsx   # Skills evaluation
│   │   ├── SkillsGapPage.jsx         # Skills gap analysis
│   │   └── SmartDashboard.jsx        # Main dashboard router
│   ├── services/                     # API service layer (2 files)
│   │   ├── authService.js            # Authentication API calls
│   │   └── orbitApi.js               # Career navigation API calls
│   ├── data/                         # Static data files
│   ├── App.jsx                       # Main app with routing
│   ├── index.css                     # Global styles
│   └── main.jsx                      # Entry point
├── Backend/                          # FastAPI backend (22 files)
│   ├── agents/                       # Multi-agent AI system (9 files)
│   │   ├── __init__.py               # Agent exports
│   │   ├── base_agent.py             # Base agent class
│   │   ├── mock_data.py              # Fallback data
│   │   ├── orchestrator.py           # Agent coordinator
│   │   ├── rerouting_agent.py        # Path adjustment agent
│   │   ├── risk_fragility.py         # Risk analysis agent
│   │   ├── roadmap_planner.py        # Roadmap generation agent
│   │   ├── scenario_generator.py     # Career scenario agent
│   │   └── whatif_simulator.py       # What-if simulation agent
│   ├── routes/                       # API route modules (2 files)
│   │   ├── __init__.py
│   │   └── orbit_routes.py           # ORBIT AI endpoints
│   ├── main.py                       # FastAPI app entry point
│   ├── auth.py                       # Authentication utilities
│   ├── auth_routes.py                # Auth API endpoints
│   ├── career_engine.py              # Career roadmap generator
│   ├── database.py                   # Database configuration
│   ├── market_data.py                # Market intelligence data
│   ├── models.py                     # SQLAlchemy models
│   ├── schemas.py                    # Pydantic schemas
│   ├── requirements.txt              # Python dependencies
│   └── .env                          # Environment variables
├── public/                           # Static assets
├── index.html                        # HTML entry point
├── package.json                      # Frontend dependencies
├── vite.config.js                    # Vite configuration
├── render.yaml                       # Render deployment config
├── README.md                         # Project readme
├── ORBIT AI.apk                      # Android APK build
└── ORBIT AI.aab                      # Android App Bundle
```

---

## 5. Frontend Documentation

### 5.1 Application Entry Point

**File:** `src/App.jsx`

```jsx
// Main application with routing
function App() {
    return (
        <Router>
            <TTSProvider>         {/* Text-to-Speech */}
                <LanguageProvider> {/* Multi-language */}
                    <AuthProvider>  {/* Authentication */}
                        <div className="app">
                            <Navbar />
                            <ChatBot />
                            <AnimatePresence mode="wait">
                                <Routes>
                                    {/* All routes */}
                                </Routes>
                            </AnimatePresence>
                        </div>
                    </AuthProvider>
                </LanguageProvider>
            </TTSProvider>
        </Router>
    );
}
```

### 5.2 Routing Structure

| Route | Page | Access Level |
|-------|------|--------------|
| `/` | LandingPage | Public |
| `/signup` | SignUpPage | Public Only |
| `/login` | LoginPage | Public Only |
| `/academic-profile` | AcademicProfilePage | Authenticated |
| `/dashboard` | SmartDashboard | Public (with limited features) |
| `/ai-chat` | AIChatPage | Profile Required |
| `/ai-result` | AICareerResultPage | Profile Required |
| `/resume-analyzer` | ResumeAnalyzerPage | Authenticated |
| `/education` | HigherStudiesPage | Authenticated |
| `/courses` | CoursesPage | Authenticated |
| `/jobs` | JobsPage | Authenticated |
| `/career-quiz` | CareerQuizPage | Authenticated |
| `/college-predictor` | CollegePredictorPage | Authenticated |
| `/goal-tracker` | GoalTrackerPage | Authenticated |
| `/mock-interview` | MockInterviewPage | Profile Required 🔒 |
| `/skills-gap` | SkillsGapPage | Profile Required 🔒 |
| `/mentors` | MentorProfilesPage | Profile Required 🔒 |
| `/market-trends` | MarketTrendsPage | Profile Required 🔒 |
| `/learning-roadmap` | LearningRoadmapPage | Authenticated |
| `/skill-assessment` | SkillAssessmentPage | Authenticated |
| `/account` | MyAccountPage | Authenticated |
| `/settings` | SettingsPage | Authenticated |
| `/help` | HelpSupportPage | Authenticated |

### 5.3 Context Providers

#### AuthContext
**File:** `src/context/AuthContext.jsx`

Manages user authentication state across the application.

**Provided Values:**
| Property | Type | Description |
|----------|------|-------------|
| `user` | Object | Current user profile data |
| `isAuthenticated` | boolean | Whether user is logged in |
| `profileCompleted` | boolean | Whether academic profile is complete |
| `isLoading` | boolean | Loading state during auth check |
| `login(userData, profileComplete)` | Function | Log in user |
| `logout()` | Function | Log out user |
| `updateProfileStatus(completed)` | Function | Update profile status |
| `refreshProfile()` | Function | Refresh user profile from API |
| `checkAuthStatus()` | Function | Re-check authentication |

#### LanguageContext
**File:** `src/context/LanguageContext.jsx`

Manages multi-language support (i18n).

**Supported Languages:**
- English (en)
- Hindi (hi)
- Tamil (ta)
- Telugu (te)

#### TTSContext
**File:** `src/context/TTSContext.jsx`

Manages Text-to-Speech functionality for accessibility.

### 5.4 Route Guards

**File:** `src/components/RouteGuards.jsx`

| Component | Purpose |
|-----------|---------|
| `ProtectedRoute` | Requires authentication, redirects to `/login` if not |
| `ProfileRequiredRoute` | Requires completed profile, redirects to dashboard if not |
| `PublicOnlyRoute` | Only for unauthenticated users, redirects to `/dashboard` if logged in |

### 5.5 Key Components

#### Sidebar
**File:** `src/components/Sidebar.jsx`

The main navigation component with:
- Hamburger menu toggle
- Navigation items with icons
- Language selector
- User account links
- Logout functionality

**Menu Items:**
- Dashboard, AI Career Chat, Career Quiz
- College Predictor, Resume Analyzer, Courses
- Jobs, Higher Studies, Skills Gap
- Mock Interview, Goal Tracker, Mentors
- My Account, Settings, Help & Support

#### ChatBot
**File:** `src/components/ChatBot.jsx`

A floating AI chatbot that:
- Uses Gemini AI for responses
- Provides quick suggestions
- Handles career-related queries
- Persists across page navigation

#### AgentConversation
**File:** `src/components/AgentConversation.jsx`

The multi-agent AI chat interface that:
- Orchestrates multiple AI agents
- Shows agent reasoning
- Generates career scenarios
- Creates personalized roadmaps

---

## 6. Backend Documentation

### 6.1 Application Entry Point

**File:** `Backend/main.py`

```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Career Navigation API", version="1.0.0")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize services
career_engine = CareerEngine()
market_data = MarketData()

# Create database tables on startup
@app.on_event("startup")
async def startup_event():
    Base.metadata.create_all(bind=engine)

# Include routers
app.include_router(auth_router)
```

### 6.2 Core Service Classes

#### CareerEngine
**File:** `Backend/career_engine.py`

AI-powered career path generation engine.

**Methods:**
| Method | Description |
|--------|-------------|
| `generate_roadmap(profile, destination, market_trends)` | Generate a 5-step career roadmap |
| `_generate_with_ai(...)` | Generate roadmap using Gemini AI |
| `_generate_fallback(...)` | Generate roadmap without AI (fallback) |
| `generate_detour(profile, destination, failed_milestone)` | Generate alternative path when milestone fails |

**Supported Role Roadmaps:**
- Full Stack Developer
- Frontend Developer
- Backend Developer
- Data Scientist
- ML Engineer
- DevOps Engineer
- Cybersecurity Analyst

#### MarketData
**File:** `Backend/market_data.py`

Market intelligence and skill demand data.

**Roles Covered:**
| Role ID | Role Name | Demand Level | Growth |
|---------|-----------|--------------|--------|
| `fullstack` | Full Stack Developer | Very High | +25% |
| `frontend` | Frontend Developer | High | +22% |
| `backend` | Backend Developer | High | +20% |
| `mobile` | Mobile Developer | High | +18% |
| `data-scientist` | Data Scientist | Very High | +35% |
| `ml-engineer` | ML Engineer | Very High | +40% |
| `data-engineer` | Data Engineer | High | +28% |
| `ai-researcher` | AI Researcher | High | +32% |
| `devops` | DevOps Engineer | Very High | +30% |
| `cloud-architect` | Cloud Architect | High | +26% |
| `sre` | Site Reliability Engineer | High | +24% |
| `platform-engineer` | Platform Engineer | High | +28% |
| `cybersecurity` | Security Engineer | Very High | +33% |
| `blockchain` | Blockchain Developer | Medium | +15% |
| `game-dev` | Game Developer | Medium | +12% |
| `embedded` | Embedded Systems Engineer | Medium | +10% |

**Data Provided per Role:**
- Top Skills (6 skills)
- Emerging Skills (4-5 skills)
- Average Salary Range
- Job Openings Count

---

## 7. Multi-Agent AI System

### 7.1 Agent Overview

**File:** `Backend/agents/orchestrator.py`

ORBIT AI uses a multi-agent architecture for collaborative career navigation:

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
│    Agent     │  │    Agent     │  │              │
└──────────────┘  └──────────────┘  └──────────────┘
```

### 7.2 Agent Descriptions

#### Scenario Generator Agent
**File:** `Backend/agents/scenario_generator.py`

Creates possible career futures based on:
- Student profile (skills, CGPA, interests)
- Market trends
- Education level

**Output:** Multiple career scenario options with probability scores.

#### Risk & Fragility Agent
**File:** `Backend/agents/risk_fragility.py`

Evaluates risks for each career scenario:
- Skill gap risks
- Market volatility
- Academic performance requirements
- Competition level

**Output:** Risk scores and resilience ratings.

#### What-If Simulator Agent
**File:** `Backend/agents/whatif_simulator.py`

Tests counterfactual scenarios:
- Skill delay: What if learning is delayed?
- Market shift: What if demand changes?
- Academic setback: What if GPA drops?
- Internship miss: What if opportunity is missed?
- Economy downturn: What if recession hits?

**Output:** Robustness scores and impact analysis.

#### Roadmap Planner Agent
**File:** `Backend/agents/roadmap_planner.py`

Creates detailed step-by-step roadmaps:
- Milestone definitions
- Skill acquisition order
- Resource recommendations
- Timeline estimates
- Checkpoint reviews

**Output:** Complete learning roadmap with actions.

#### Re-Routing Agent
**File:** `Backend/agents/rerouting_agent.py`

Monitors progress and adjusts paths:
- Progress tracking
- Bottleneck detection
- Alternative path suggestions
- Micro-action recommendations

**Output:** Re-routing recommendations and micro-actions.

### 7.3 Orchestrator Workflow

```python
def generate_career_analysis(profile, preferences):
    # Step 1: Generate scenarios
    scenarios = scenario_generator.analyze(profile)
    
    # Step 2: Risk analysis
    risks = risk_analyzer.analyze(scenarios)
    
    # Step 3: What-if simulations
    simulations = whatif_simulator.analyze(ranked_scenarios)
    
    # Step 4: Generate roadmap for best scenario
    best_scenario = select_best_scenario(ranked_scenarios, simulations)
    roadmap = roadmap_planner.analyze(best_scenario, profile)
    
    # Step 5: Setup monitoring
    monitoring = rerouting_agent.setup(roadmap)
    
    return {
        "scenarios": scenarios,
        "risk_analysis": risks,
        "simulations": simulations,
        "selected_scenario": best_scenario,
        "roadmap": roadmap,
        "monitoring": monitoring
    }
```

---

## 8. Database Schema

### 8.1 Overview

**File:** `Backend/models.py`

ORBIT AI uses SQLAlchemy ORM with two main tables:

### 8.2 User Table

```python
class User(Base):
    __tablename__ = "users"
    
    id = Column(String(36), primary_key=True)      # UUID
    email = Column(Text, unique=True, nullable=False)
    password_hash = Column(Text, nullable=False)   # bcrypt hash
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationship
    profile = relationship("UserProfile", back_populates="user", uselist=False)
```

### 8.3 UserProfile Table

```python
class UserProfile(Base):
    __tablename__ = "user_profiles"
    
    id = Column(String(36), primary_key=True)
    user_id = Column(String(36), ForeignKey("users.id"), unique=True)
    
    # Basic Profile
    full_name = Column(Text, nullable=True)
    
    # Academic Profile
    education_level = Column(Text)      # School / Diploma / UG / PG
    institution_name = Column(Text)
    degree_or_program = Column(Text)
    department = Column(Text)
    current_semester_or_grade = Column(Text)
    passing_in_year = Column(Integer)
    passing_out_year = Column(Integer)
    
    # Academic Performance
    cgpa = Column(Text)
    grading_scale = Column(Text)        # "10", "4", "Percentage"
    
    # Arrear Information
    has_arrears = Column(Boolean, default=False)
    cleared_arrears_count = Column(Integer)
    standing_arrears_count = Column(Integer)
    standing_arrears_subjects = Column(Text)  # JSON array
    
    # Skills & Interests
    skills = Column(Text)               # JSON array
    area_of_interest = Column(Text)     # JSON array
    
    # Status
    profile_completed = Column(Boolean, default=False)
    created_at = Column(DateTime)
    updated_at = Column(DateTime)
```

### 8.4 Entity Relationship Diagram

```
┌──────────────────────────────────────┐
│              users                    │
├──────────────────────────────────────┤
│ id (PK)         VARCHAR(36)          │
│ email           TEXT (unique)         │
│ password_hash   TEXT                  │
│ created_at      DATETIME             │
└──────────────────┬───────────────────┘
                   │ 1
                   │
                   │ 1
┌──────────────────┴───────────────────┐
│          user_profiles               │
├──────────────────────────────────────┤
│ id (PK)         VARCHAR(36)          │
│ user_id (FK)    VARCHAR(36)          │
│ full_name       TEXT                  │
│ education_level TEXT                  │
│ institution_name TEXT                 │
│ degree_or_program TEXT               │
│ department      TEXT                  │
│ ... (other fields)                    │
│ profile_completed BOOLEAN            │
│ created_at      DATETIME             │
│ updated_at      DATETIME             │
└──────────────────────────────────────┘
```

---

## 9. API Reference

### 9.1 Base URLs

| Environment | Backend URL |
|-------------|-------------|
| Development | `http://localhost:8000` |
| Production | Configured via `VITE_API_BASE_URL` |

### 9.2 Authentication Endpoints

**Base Path:** `/api/auth`

#### POST /api/auth/signup
Create a new user account.

**Request Body:**
```json
{
    "email": "user@example.com",
    "password": "password123"
}
```

**Response:**
```json
{
    "message": "User created successfully",
    "profile_completed": false
}
```

#### POST /api/auth/login
Authenticate user and get JWT token.

**Request Body:**
```json
{
    "email": "user@example.com",
    "password": "password123"
}
```

**Response:**
```json
{
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "token_type": "bearer",
    "profile_completed": true
}
```

#### GET /api/auth/me
Get current user's profile.

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
    "id": "uuid",
    "email": "user@example.com",
    "full_name": "John Doe",
    "education_level": "UG",
    "institution_name": "MIT",
    "cgpa": "8.5",
    "skills": ["Python", "React"],
    "area_of_interest": ["AI", "Web Development"],
    "profile_completed": true
}
```

#### PUT /api/auth/profile
Update user profile.

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
    "full_name": "John Doe Updated",
    "education_level": "PG"
}
```

#### POST /api/auth/academic-profile
Submit academic profile (Step 2 of onboarding).

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
    "full_name": "John Doe",
    "education_level": "UG",
    "institution_name": "IIT Delhi",
    "degree_or_program": "B.Tech",
    "department": "Computer Science",
    "current_semester_or_grade": "6th",
    "passing_in_year": 2022,
    "passing_out_year": 2026,
    "cgpa": "8.5",
    "grading_scale": "10",
    "has_arrears": false,
    "skills": ["Python", "JavaScript", "React"],
    "area_of_interest": ["Machine Learning", "Web Development"]
}
```

#### POST /api/auth/logout
Logout user.

**Headers:**
```
Authorization: Bearer <token>
```

### 9.3 Career API Endpoints

**Base Path:** `/api`

#### POST /api/generate-roadmap
Generate a 5-step career roadmap.

**Request Body:**
```json
{
    "profile": {
        "name": "John",
        "skills": ["Python", "React"],
        "cgpa": "8.5",
        "interests": ["AI", "Web Dev"],
        "yearsToGraduation": "2"
    },
    "destination": {
        "id": "fullstack",
        "title": "Full Stack Developer",
        "demand": "Very High",
        "growth": "+25%"
    }
}
```

**Response:**
```json
{
    "status": "success",
    "route_summary": "Personalized roadmap to become a Full Stack Developer",
    "navigation_steps": [
        {
            "step_number": 1,
            "milestone": "Master Frontend Fundamentals",
            "actions": ["Complete React course", "Build 3 projects", "Learn Redux"],
            "duration": "6 weeks",
            "status": "current"
        }
    ],
    "alternative_detour": null
}
```

#### POST /api/reroute
Generate alternative path when milestone fails.

#### GET /api/market-trends/{role_id}
Get market trends for a specific role.

**Response:**
```json
{
    "role": "Full Stack Developer",
    "demand": "Very High",
    "growth": "+25%",
    "top_skills": ["JavaScript", "React", "Node.js"],
    "emerging_skills": ["AI/ML integration", "GraphQL"],
    "avg_salary": "$95,000 - $150,000",
    "job_openings": "250,000+"
}
```

### 9.4 ORBIT AI Endpoints

**Base Path:** `/api/orbit`

#### POST /api/orbit/analyze
Run full career analysis with all agents.

**Request Body:**
```json
{
    "profile": {
        "name": "Student",
        "skills": ["python", "sql"],
        "cgpa": "8.5",
        "interests": ["data science", "machine learning"],
        "yearsToGraduation": "2"
    },
    "preferences": {
        "pace": "normal",
        "risk_tolerance": "medium"
    }
}
```

#### POST /api/orbit/scenarios
Generate career scenarios only.

#### POST /api/orbit/risk-analysis
Analyze risks for given scenarios.

#### POST /api/orbit/simulate
Run a what-if simulation.

**Simulation Types:**
- `skill_delay`
- `market_shift`
- `academic_setback`
- `internship_miss`
- `economy_downturn`

#### POST /api/orbit/roadmap
Generate detailed roadmap for a scenario.

#### POST /api/orbit/check-progress
Check progress and get re-routing recommendations.

#### POST /api/orbit/micro-actions
Get micro-actions for mobile GPS experience.

#### GET /api/orbit/agents
List all available agents.

#### GET /api/orbit/reasoning
Get reasoning traces from all agents.

### 9.5 Health Check

#### GET /api/health
```json
{
    "status": "healthy"
}
```

---

## 10. Authentication System

### 10.1 Overview

ORBIT AI uses JWT (JSON Web Tokens) for stateless authentication with bcrypt password hashing.

### 10.2 Security Features

| Feature | Implementation |
|---------|----------------|
| Password Hashing | bcrypt via passlib (max 72 bytes) |
| Token Type | JWT (HS256 algorithm) |
| Token Expiry | 30 minutes (configurable) |
| Token Transport | HTTP Bearer header |

### 10.3 Authentication Flow

```
┌─────────┐          ┌─────────┐          ┌─────────┐
│ Frontend│          │ Backend │          │Database │
└────┬────┘          └────┬────┘          └────┬────┘
     │                    │                    │
     │ 1. POST /login     │                    │
     │ (email, password)  │                    │
     │───────────────────>│                    │
     │                    │ 2. Find user       │
     │                    │───────────────────>│
     │                    │<───────────────────│
     │                    │ 3. Verify password │
     │                    │ (bcrypt compare)   │
     │                    │                    │
     │                    │ 4. Create JWT      │
     │                    │ (HS256)            │
     │                    │                    │
     │ 5. Return token    │                    │
     │<───────────────────│                    │
     │                    │                    │
     │ 6. Store token     │                    │
     │ (localStorage)     │                    │
     │                    │                    │
     │ 7. API request     │                    │
     │ (Authorization:    │                    │
     │  Bearer <token>)   │                    │
     │───────────────────>│                    │
     │                    │ 8. Verify JWT      │
     │                    │ (check signature   │
     │                    │  & expiry)         │
     │                    │                    │
     │                    │ 9. Get user        │
     │                    │───────────────────>│
     │                    │<───────────────────│
     │ 10. Protected      │                    │
     │     response       │                    │
     │<───────────────────│                    │
```

### 10.4 Password Security

```python
# Password hashing
from passlib.context import CryptContext
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def hash_password(password: str) -> str:
    return pwd_context.hash(password[:72])  # bcrypt max length

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password[:72], hashed_password)
```

### 10.5 JWT Token Structure

```python
{
    "sub": "user-uuid-string",    # User ID
    "exp": 1704067200             # Expiration timestamp
}
```

### 10.6 Frontend Token Storage

```javascript
// After login
localStorage.setItem('orbitToken', data.access_token);
localStorage.setItem('orbitProfileCompleted', data.profile_completed);

// For API requests
const token = localStorage.getItem('orbitToken');
headers: {
    'Authorization': `Bearer ${token}`
}

// Logout
localStorage.removeItem('orbitToken');
```

---

## 11. Features Documentation

### 11.1 Career Discovery

#### Career Personality Quiz
**Page:** `/career-quiz`

A 7-question interactive quiz to discover ideal career paths.

**Question Categories:**
- Activity preferences
- Subject interests
- Work environment preferences
- Problem-solving style
- Dream achievements

**Career Paths Detected:**
| Trait | Career Path |
|-------|-------------|
| tech | Technology & Software |
| analytical | Data & Analytics |
| creative | Design & Creative |
| leadership | Management & Leadership |
| social | People & Communications |
| research | Research & Academia |
| business | Business & Finance |
| engineering | Engineering |
| innovation | Innovation & Startups |

#### AI Career Chat
**Page:** `/ai-chat`

Conversational AI for personalized career guidance using multi-agent system.

**Features:**
- Multi-agent AI analysis
- Personalized roadmap generation
- What-if scenario simulation
- Real-time career advice

#### Skills Gap Analysis
**Page:** `/skills-gap` (🔒 Profile Required)

AI-powered skill gap detection with learning recommendations.

**Supported Target Roles:**
- Software Developer, Data Scientist, Frontend Developer
- Backend Developer, Full Stack Developer, DevOps Engineer
- ML Engineer, Product Manager, UI/UX Designer

**Output:**
- Current skills assessment
- Required skills for target role
- Gap identification
- Learning resource recommendations

### 11.2 Education Planning

#### College Predictor
**Page:** `/college-predictor`

Predict colleges based on exam scores.

**Supported Exams:**
| Exam | Max Score | Prediction Basis |
|------|-----------|------------------|
| JEE Main | 300 | Rank-based |
| NEET | 720 | Score-based |
| 12th Boards | 100 | Percentage-based |
| CAT | 100 | Percentile-based |

**Colleges Database:**
- IITs (Bombay, Delhi, Madras, Kanpur, Kharagpur)
- NITs (Trichy, Warangal, Surathkal)
- IIMs (Ahmedabad, Bangalore, Calcutta)
- AIIMS, JIPMER (Medical)
- Private institutions

#### Higher Studies Explorer
**Page:** `/education`

Browse MS, MBA, and study abroad options.

**Options Covered:**
- MS in Computer Science
- MBA Programs
- M.Tech in India
- PhD Programs
- Professional Certifications

**Countries:**
USA, Canada, UK, Germany, Australia, India, Singapore, Netherlands, Ireland, France

### 11.3 Career Preparation

#### AI Mock Interview
**Page:** `/mock-interview` (🔒 Profile Required)

Practice interviews with AI feedback (5 questions per session).

**Supported Roles:**
- Software Developer, Data Scientist, Product Manager
- Frontend/Backend/Full Stack Developer
- DevOps Engineer, ML Engineer

**Features:**
- Role-specific questions
- AI-generated feedback per answer
- Score and improvement suggestions

#### Resume Analyzer
**Page:** `/resume-analyzer`

AI-powered resume analysis using Gemini.

**Analysis Includes:**
- Overall score (0-100)
- Section-by-section analysis
- Improvement suggestions
- Keyword optimization
- ATS compatibility check

**Supported Formats:** PDF, TXT

#### Job Opportunities
**Page:** `/jobs`

Browse and apply for relevant jobs.

**Job Categories:**
- Software Development
- Data Science
- Product Management
- Design
- Marketing

### 11.4 Market Intelligence

#### Market Trends Live
**Page:** `/market-trends` (🔒 Profile Required)

Real-time industry insights for 8 sectors.

**Industries Covered:**
| Industry | Key Features |
|----------|--------------|
| Technology | AI/ML growth, salary trends |
| Healthcare | Telemedicine, health-tech |
| Finance | FinTech, blockchain |
| E-commerce | D2C, quick commerce |
| Education | EdTech, hybrid learning |
| Manufacturing | Industry 4.0, automation |
| Consulting | Digital transformation |
| Media & Entertainment | OTT, gaming |

**Data Points:**
- Growth percentage
- Average salary
- Open positions
- Hot skills
- Emerging skills
- Future predictions

#### Mentor Connect
**Page:** `/mentors` (🔒 Profile Required)

Connect with industry professionals.

**Mentor Information:**
- Name, title, company
- Experience level
- Areas of expertise
- Session availability
- Ratings

### 11.5 Goal Tracking

#### Goal Tracker
**Page:** `/goal-tracker`

Set and track career milestones with localStorage persistence.

**Features:**
- Create career goals
- Set deadlines
- Track progress
- Mark completion
- View history

### 11.6 Learning Roadmap

#### Learning Roadmap
**Page:** `/learning-roadmap`

Interactive learning path with train animation.

**Career Tracks:**
- Full Stack Developer, Frontend Developer, Backend Developer
- Data Scientist, Machine Learning Engineer, AI Engineer
- DevOps Engineer, Cloud Architect, Cybersecurity Analyst
- Product Manager, UI/UX Designer, Mobile Developer

**Features:**
- AI-generated milestones
- Task checklists with order validation
- Progress tracking with train animation
- Course recommendations with provider logos
- Encouragement popups
- Milestone completion celebrations

**Course Providers:**
Google, IBM, Microsoft, AWS, Coursera, Udacity, LinkedIn Learning, freeCodeCamp, edX

### 11.7 Courses & Education

#### Course Recommendations
**Page:** `/courses`

Curated courses from top platforms.

**Course Categories:**
- Programming & Development
- Data Science & Analytics
- Cloud Computing
- Cybersecurity
- Soft Skills

### 11.8 Support

#### Help & Support
**Page:** `/help`

FAQs and contact information.

---

## 12. Environment Variables

### 12.1 Backend Environment Variables

**File:** `Backend/.env`

```env
# Database Configuration
DATABASE_URL=sqlite:///./orbit_ai.db          # Use PostgreSQL URL for production

# JWT Authentication
SECRET_KEY=your-secret-key-change-in-production-32chars
ACCESS_TOKEN_EXPIRE_MINUTES=30

# Google Gemini AI
GEMINI_API_KEY=your-gemini-api-key
GOOGLE_API_KEY=your-google-api-key            # Alternative key name
```

### 12.2 Frontend Environment Variables

**File:** `.env` (root directory)

```env
# API Base URL
VITE_API_BASE_URL=http://localhost:8000       # Backend URL
```

### 12.3 Environment Variable Reference

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `DATABASE_URL` | No | SQLite | PostgreSQL connection string |
| `SECRET_KEY` | Yes | (insecure default) | JWT signing key |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | No | 30 | Token expiry in minutes |
| `GEMINI_API_KEY` | No | None | Google Gemini AI API key |
| `GOOGLE_API_KEY` | No | None | Alternative Gemini key |
| `VITE_API_BASE_URL` | No | localhost:8000 | Backend API URL |

---

## 13. Installation & Setup

### 13.1 Prerequisites

- **Node.js** 18+ (for frontend)
- **Python** 3.9+ (for backend)
- **npm** or yarn (package manager)
- **Git** (version control)

### 13.2 Clone Repository

```bash
git clone https://github.com/Phantom-deluxe06/Ai-Powered-Career-Navigation-System.git
cd Ai-Powered-Career-Navigation-System
```

### 13.3 Frontend Setup

```bash
# Install frontend dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

**Frontend runs at:** `http://localhost:5173`

### 13.4 Backend Setup

```bash
# Navigate to backend directory
cd Backend

# Create virtual environment (recommended)
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
# Edit .env with your API keys

# Start development server
python -m uvicorn main:app --reload --port 8000
```

**Backend runs at:** `http://localhost:8000`
**API Documentation:** `http://localhost:8000/docs`

### 13.5 Access the Application

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:8000 |
| API Docs (Swagger) | http://localhost:8000/docs |
| API Docs (ReDoc) | http://localhost:8000/redoc |

---

## 14. Deployment Guide

### 14.1 Render Deployment

ORBIT AI is configured for deployment on Render.

**Configuration File:** `render.yaml`

```yaml
services:
  # Frontend
  - type: web
    name: orbit-ai-frontend
    env: static
    buildCommand: npm install && npm run build
    staticPublishPath: ./dist
    routes:
      - type: rewrite
        source: /*
        destination: /index.html
    envVars:
      - key: VITE_API_BASE_URL
        value: https://your-backend-url.onrender.com

  # Backend
  - type: web
    name: orbit-ai-backend
    env: python
    buildCommand: pip install -r requirements.txt
    startCommand: gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker
    envVars:
      - key: DATABASE_URL
        sync: false
      - key: SECRET_KEY
        generateValue: true
      - key: GEMINI_API_KEY
        sync: false
```

### 14.2 Production Database

For production, use PostgreSQL instead of SQLite:

1. Create a PostgreSQL database (Supabase, Render, Heroku)
2. Set `DATABASE_URL` environment variable:
```
postgresql://user:password@host:port/database
```

### 14.3 Security Checklist

- [ ] Change `SECRET_KEY` to a secure random value
- [ ] Use HTTPS for all connections
- [ ] Set appropriate CORS origins (remove `*`)
- [ ] Store API keys securely (environment variables)
- [ ] Enable rate limiting
- [ ] Set up proper logging

---

## 15. Mobile App (APK)

### 15.1 Overview

ORBIT AI is available as an Android application via APK.

**Files:**
- `ORBIT AI.apk` - Android Application Package
- `ORBIT AI.aab` - Android App Bundle (for Play Store)

### 15.2 Features

The mobile app includes:
- All web features
- Native bottom navigation
- Touch-optimized UI
- Offline caching (localStorage)
- Camera access for resume upload

### 15.3 Building APK

The project can be converted to APK using Capacitor:

```bash
# Install Capacitor
npm install @capacitor/core @capacitor/cli
npx cap init

# Add Android platform
npx cap add android

# Build production frontend
npm run build

# Sync with Android
npx cap sync android

# Open in Android Studio
npx cap open android

# Build APK from Android Studio
```

### 15.4 Signing Information

**File:** `signing-key-info.txt`

Contains keystore information for signing production builds.

---

## Design Language

| Element | Value |
|---------|-------|
| Primary Colors | Deep purple, slate gray |
| Accent Colors | Orange (#f97316), Blue (#3b82f6) |
| Typography | Inter (sans-serif) |
| Style | Modern, glassmorphism, gradient-rich |

---

## License

This project is licensed under the **MIT License**.

---

## Author

**Phantom-deluxe06**

- GitHub: [@Phantom-deluxe06](https://github.com/Phantom-deluxe06)

---

<p align="center">
  <strong>ORBIT AI</strong> — Career navigation that adapts to you 🌟
</p>
