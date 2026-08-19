# 🚀 IBM Smart Resume Screening & Candidate Ranking System

<div align="center">

[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Express](https://img.shields.io/badge/Express-4.21-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Google Gemini](https://img.shields.io/badge/Google_Gemini-3.7_Flash-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Deployment](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://smart-resume-screening-ibm-project.vercel.app/)
[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg?style=for-the-badge)](LICENSE)

<p align="center">
  <strong>An enterprise-grade, AI-powered recruitment intelligence platform for automated resume parsing, multi-dimensional candidate ranking, bias-free blind screening, job description audit, and tailored interview kit generation.</strong>
</p>

<p align="center">
  <a href="https://smart-resume-screening-ibm-project.vercel.app/">
    <img src="https://img.shields.io/badge/🔗%20Live%20Demo-Visit%20App-0070F3?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" />
  </a>
</p>

</div>

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [System Architecture](#-system-architecture)
- [Technology Stack](#-technology-stack)
- [Project Structure](#-project-structure)
- [API Endpoints](#-api-endpoints)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Configuration](#environment-configuration)
  - [Running the Application](#running-the-application)
- [Workflows](#-workflows)
- [Deployment](#-deployment)
- [License](#-license)

---

## 🌟 Overview

The **IBM Smart Resume Screening & Candidate Ranking System** transforms enterprise hiring workflows from manual, slow, and bias-prone resume reviews into an automated, explainable, and fair talent intelligence pipeline.

Powered by **Gemini 3.7 Flash** with structured schema generation and built-in **IBM AI Fairness 360** principles, the platform scores candidates across multiple weighted dimensions, detects critical skill gaps, provides bias-free blind screening, audits job postings for exclusionary language, and generates candidate-tailored interview kits with evaluation rubrics in seconds.

---

## 🎯 Key Features

### 1. 📊 Multi-Dimensional Candidate Ranking & Scoring
- **Dynamic Weighting Matrix**: Configure weights across 5 key dimensions:
  - **Skills Match** (Must-Have & Good-to-Have competencies)
  - **Relevant Experience** (Years and seniority depth)
  - **Education & Credentials** (Degrees, institutions, honors)
  - **Projects & Portfolio Complexity** (Real-world system implementations)
  - **Soft Skills & Leadership Indicators**
- **Explainable AI (XAI)**: Every score includes matched skills, missing competencies, key strengths, areas of concern, and hiring recommendations (`Strongly Recommend`, `Recommend for Screening`, `Conditional Review`, `Hold / Potential Fit`, `Do Not Proceed`).

### 2. 🛡️ Bias-Free Blind Screening (DE&I Compliance)
- **1-Click Anonymization Mode**: Instantly mask candidate names, email addresses, phone numbers, locations, and personal identifiers.
- **Fair Evaluation**: Prevents unconscious bias based on gender, ethnicity, age, or socioeconomic indicators during initial resume screening.

### 3. 🔍 Job Description Bias & Inclusivity Auditor
- Inspired by **IBM AI Fairness 360**, audits job postings for:
  - Gender-coded language (e.g., hyper-competitive vs. collaborative phrasing)
  - Ageist proximity keywords
  - Unnecessary pedigree/educational barriers
  - Neurodiversity blockers
- Computes an overall **Fairness Score (0–100)** and generates an optimized, inclusive JD.

### 4. 📝 Automated Tailored Interview Kits
- Generates candidate-specific technical interview questions targeting their exact skills and probing identified gaps.
- Produces STAR-method behavioral questions tailored to role seniority.
- Hands-on coding and system design mini-challenges with evaluation rubrics and answer keys.

### 5. ⚖️ Side-by-Side Candidate Comparison Matrix
- Compare multiple candidates head-to-head across all sub-scores, skill overlaps, strengths, and gap differentials.
- Filter candidates by hiring stage (`Screened`, `Shortlisted`, `Technical Round`, `Manager Round`, `Offer Extended`, `Rejected`).

### 6. 💬 Recruiter AI Copilot
- Interactive conversational AI talent assistant for recruiters.
- Query candidates using natural language (e.g., *"Who has the strongest Kubernetes and microservices experience?"*, *"Draft an interview invitation email for the top candidate"*).

### 7. 📄 PDF Assessment Reports
- 1-Click client-ready PDF candidate evaluation sheets generated using `jsPDF`.

### 8. ⚡ Robust Hybrid Engine
- Seamlessly falls back to an intelligent heuristic scoring engine if offline or when running without an external API key.

---

## 🏗️ System Architecture

```mermaid
graph TD
    A[Recruiter / Hiring Manager] -->|Upload Resumes / PDF / Text| B[React 19 Frontend SPA]
    A -->|Set Job Requisition & Weights| B
    
    B -->|REST API Requests| C[Express.js Backend Server]
    
    subgraph AI Intelligence Layer
        C -->|Structured JSON Prompting| D[Google Gemini 3.7 Flash API]
        C -.->|Fallback Engine| E[Built-in Heuristic Screening Engine]
    end
    
    D -->|Validated JSON Schema Output| C
    E -->|Rule-Based Scores| C
    
    C -->|Screened Candidates & Sub-scores| B
    C -->|Custom Interview Kits| B
    C -->|JD Bias Audit & Fixes| B
    C -->|Recruiter Copilot Answers| B
    
    B -->|Export Reports| F[PDF Generation jsPDF]
```

---

## 💻 Technology Stack

### Frontend
- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite 6.2](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animation & FX**: [Motion](https://motion.dev/) & [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)
- **Document Export**: [jsPDF](https://github.com/parallax/jsPDF)

### Backend & AI
- **Server**: [Express.js 4](https://expressjs.com/) with TypeScript execution via `tsx`
- **AI Model**: [Google GenAI SDK](https://www.npmjs.com/package/@google/genai) (`@google/genai`) using `gemini-3.7-flash`
- **Schema Validation**: Structured JSON Schemas (`Type.OBJECT`, `Type.ARRAY`) for deterministic outputs
- **Fallback Layer**: Built-in Rule-Based Heuristic Matcher

---

## 📁 Project Structure

```
smart_resume_screening_ibm_project/
├── src/
│   ├── components/
│   │   ├── BlindScreeningBanner.tsx      # Anonymization mode indicator
│   │   ├── CandidateComparisonView.tsx   # Side-by-side candidate comparison matrix
│   │   ├── CandidateDetailModal.tsx      # Deep dive modal with interview kit & tabs
│   │   ├── CandidateRankingTable.tsx     # Ranked table with sorting, filters & actions
│   │   ├── JdBiasAuditModal.tsx          # DE&I job description auditor modal
│   │   ├── JobRequisitionPanel.tsx       # Job config & weighting matrix sliders
│   │   ├── Navbar.tsx                    # Header with live stats & quick actions
│   │   ├── ProjectArchitectureModal.tsx  # Interactive architecture viewer
│   │   ├── RecruiterCopilotChat.tsx      # AI conversational recruiter assistant
│   │   └── ResumeUploadZone.tsx          # Drag & drop multi-resume parser
│   ├── data/
│   │   └── mockDatasets.ts               # Preset jobs and enterprise candidate profiles
│   ├── services/
│   │   └── api.ts                        # Frontend API client service
│   ├── types/
│   │   └── index.ts                      # TypeScript data models & schemas
│   ├── utils/
│   │   └── pdfExport.ts                  # PDF summary sheet generator
│   ├── App.tsx                           # Main application orchestrator
│   ├── index.css                         # Tailwind CSS styling & custom themes
│   └── main.tsx                          # React DOM root mounting
├── assets/                               # Static resources
├── .env.example                          # Environment variables template
├── .gitignore                            # Git ignore rules
├── index.html                            # HTML entry template
├── metadata.json                         # Project metadata
├── package.json                          # NPM dependencies and scripts
├── server.ts                             # Express server + Gemini AI API routes
├── tsconfig.json                         # TypeScript configuration
├── vite.config.ts                        # Vite configuration
└── README.md                             # Project documentation
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/screen-resumes` | Batch screen and rank resumes against a job description with sub-scores |
| `POST` | `/api/parse-resume` | Parse individual resume (Text or PDF Base64) into structured JSON |
| `POST` | `/api/generate-interview-kit` | Generate candidate-tailored technical & behavioral interview kit |
| `POST` | `/api/analyze-jd-bias` | Audit job description for bias and generate inclusive improvements |
| `POST` | `/api/recruiter-query` | Recruiter AI Copilot chat for candidate queries and recommendations |
| `GET`  | `/api/health` | Health check endpoint |

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (version **18.0** or higher)
- [npm](https://www.npmjs.com/) or [bun](https://bun.sh/)
- A [Google Gemini API Key](https://aistudio.google.com/app/apikey) *(Optional — application includes heuristic fallback)*

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/aditya-4561/smart_resume_screening_ibm_project.git
   cd smart_resume_screening_ibm_project
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

### Environment Configuration

Create a `.env` file in the project root by copying `.env.example`:

```bash
cp .env.example .env
```

Add your Gemini API Key:

```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3000
```

### Running the Application

Start the full-stack development server (Express backend + Vite frontend):

```bash
npm run dev
```

Open your browser and navigate to:
```
http://localhost:3000
```

---

## 🔄 Workflows

1. **Select or Configure a Job Requisition**:
   - Choose from pre-configured roles (*Senior Full-Stack Engineer, Lead AI/ML Engineer, DevOps Specialist*) or create a custom role.
   - Adjust the **Weighting Matrix** (Skills, Experience, Education, Projects, Soft Skills).

2. **Upload or Load Candidate Resumes**:
   - Drag & drop multiple resumes (PDF / TXT) or click **"Load Demo Dataset"** for instant testing.

3. **Screen & Rank Candidates**:
   - Click **"Screen Resumes with AI"** to trigger the multi-dimensional evaluation.
   - Filter by recommendation tier or search candidates by skill.

4. **Deep-Dive & Generate Interview Kits**:
   - Open any candidate card to view detailed sub-score breakdowns, skill gap matrices, and 1-click tailored interview kits.

5. **Perform Bias Audit**:
   - Click **"Audit JD Bias"** in the top navigation to analyze the job posting for inclusive hiring compliance.

6. **Consult the Recruiter AI Copilot**:
   - Open the Copilot drawer to ask natural language questions about your candidate pool and shortlist top performers.

---

## 🚢 Deployment

### 🌐 Live Production Demo
- **URL**: [https://smart-resume-screening-ibm-project.vercel.app/](https://smart-resume-screening-ibm-project.vercel.app/)

### Build for Production

```bash
# Build frontend assets
npm run build

# Start production server
NODE_ENV=production npm start
```

### Deploy to Cloud (Render / Railway / Heroku / Cloud Run)
- Ensure the start command is set to: `node --loader tsx server.ts` or `npm start`
- Set `NODE_ENV=production`
- Add the `GEMINI_API_KEY` to your hosting platform's environment variables.

---

## 📄 License

This project is licensed under the [Apache-2.0 License](LICENSE).
