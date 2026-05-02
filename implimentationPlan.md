# AI Microloan Eligibility Checker – Implementation Plan

## 📌 Project Overview
A web-based decision-support system that evaluates a user's eligibility for a microloan using financial inputs, rule-based scoring, and explainable results.

---

## 🧱 Phase 1: Project Setup

### Frontend
- Initialize React + TypeScript project (Vite or CRA)
- Install dependencies:
  - Tailwind CSS
  - React Router
  - Axios
  - Chart library (Recharts / Chart.js)

### Backend (Optional but Recommended)
- Setup API using Laravel / FastAPI
- Configure database (MySQL / PostgreSQL)

---

## 🧩 Phase 2: Core Features (MVP)

### 1. Multi-Step Loan Application Form
**Goal:** Collect structured user financial data

**Fields:**
- Personal Info (age, employment type)
- Monthly Income
- Monthly Expenses
- Existing Debts
- Loan Amount Requested
- Loan Purpose

**Tasks:**
- Build multi-step UI
- Add form validation
- Manage state (React Hook Form / useState)

---

### 2. Scoring & Eligibility Engine
**Goal:** Determine loan approval status

**Logic (Example):**
- Calculate Debt-to-Income Ratio
- Assign weighted scores:
  - Income stability
  - Expense ratio
  - Debt level
- Output:
  - Risk Score (0–100)
  - Status (Approved / Review / Rejected)

**Tasks:**
- Implement scoring function (frontend or backend)
- Create reusable utility functions

---

### 3. Results & Explanation Dashboard
**Goal:** Display decision with transparency

**Display:**
- Approval Status
- Risk Score
- Key Metrics (DTI ratio, disposable income)

**Explanation Panel:**
- Reasons for decision
- Improvement suggestions

**Tasks:**
- Build result UI
- Map scoring output to explanations

---

### 4. Loan Simulation Tool
**Goal:** Allow users to explore repayment scenarios

**Features:**
- Adjust:
  - Loan amount
  - Interest rate
  - Duration
- Display:
  - Monthly repayment
  - Total repayment

**Tasks:**
- Implement calculation logic
- Add interactive sliders / inputs

---

### 5. Application History
**Goal:** Track previous eligibility checks

**Features:**
- Save application data
- View past results
- Compare entries

**Tasks:**
- Create API endpoints (if backend)
- Store data (localStorage or database)
- Build history UI

---

## 🚀 Phase 3: Enhancements

### 6. Data Visualization
- Income vs Expenses chart
- Risk score gauge
- Loan breakdown chart

---

### 7. Authentication System
- User registration & login
- Protect routes
- Associate data with users

---

### 8. Admin Panel (Advanced)
**Features:**
- View all applications
- Manually approve/reject
- Adjust scoring rules

---

### 9. AI Explanation Assistant (Optional)
- Chat-style interface
- Answer:
  - “Why was I rejected?”
  - “How to improve eligibility?”

---

## 🧪 Phase 4: Testing & Optimization

- Validate edge cases (zero income, high debt)
- Improve UX (loading states, error handling)
- Optimize performance

---

## 🌐 Phase 5: Deployment

### Frontend
- Deploy via Vercel / Netlify

### Backend
- Deploy via Railway / Render

### Database
- Use managed DB (PlanetScale / Supabase)

---

## 📂 Suggested Folder Structure (Frontend)

src/
 ├── features/
 │    └── loan-checker/
 │         ├── components/
 │         ├── pages/
 │         ├── hooks/
 │         ├── services/
 │         └── utils/
 │
 ├── components/
 ├── layouts/
 ├── pages/
 ├── types/
 └── utils/

---

## 📊 Key Metrics to Implement

- Debt-to-Income Ratio (DTI)
- Disposable Income
- Risk Score (0–100)

---

## 🎯 Final Deliverables

- Fully functional web application
- Clean UI/UX
- Explainable decision logic
- Deployed live project
- GitHub repository with README

---

## 💡 Future Improvements

- Integrate real ML model
- Connect to credit scoring APIs
- Add mobile responsiveness
- Enhance AI assistant