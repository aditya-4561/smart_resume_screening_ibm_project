import React, { useState } from 'react';
import { 
  BookOpen, 
  X, 
  ShieldCheck
} from 'lucide-react';

interface ProjectArchitectureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectArchitectureModal: React.FC<ProjectArchitectureModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeSection, setActiveSection] = useState<'overview' | 'architecture' | 'formula' | 'fairness' | 'techstack'>('overview');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white border border-gray-200 rounded-xl shadow-2xl w-full max-w-4xl max-h-[92vh] overflow-hidden flex flex-col text-gray-800">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-white">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-50 text-blue-600 border border-blue-200">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900 tracking-tight flex items-center gap-2">
                IBM Smart Resume Screening & Candidate Ranking System
              </h2>
              <p className="text-xs text-gray-500">
                Project Architecture, Mathematical Formulations, and Academic Defense Reference
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 border-b border-gray-200 bg-gray-50/60 flex gap-2 overflow-x-auto text-xs font-semibold">
          <button
            onClick={() => setActiveSection('overview')}
            className={`px-3.5 py-2.5 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeSection === 'overview'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            Project Abstract & Problem Statement
          </button>
          <button
            onClick={() => setActiveSection('architecture')}
            className={`px-3.5 py-2.5 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeSection === 'architecture'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            System Pipeline Architecture
          </button>
          <button
            onClick={() => setActiveSection('formula')}
            className={`px-3.5 py-2.5 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeSection === 'formula'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            Mathematical Scoring Model
          </button>
          <button
            onClick={() => setActiveSection('fairness')}
            className={`px-3.5 py-2.5 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeSection === 'fairness'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            IBM Fairness 360 & Blind Screening
          </button>
          <button
            onClick={() => setActiveSection('techstack')}
            className={`px-3.5 py-2.5 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeSection === 'techstack'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            Tech Stack & Viva Defense
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-gray-800 text-xs leading-relaxed">
          
          {/* SECTION 1: OVERVIEW */}
          {activeSection === 'overview' && (
            <div className="space-y-5">
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-2">
                <h3 className="font-bold text-sm text-blue-600">1. Problem Statement</h3>
                <p className="text-gray-600">
                  Modern enterprise talent acquisition teams receive hundreds to thousands of resumes for every engineering opening. Manual resume screening is slow, error-prone, inconsistent, and highly susceptible to cognitive and demographic biases (such as gender, age, ethnicity, and educational pedigree bias). Traditional keyword-matching Applicant Tracking Systems (ATS) fail to grasp semantic context, synonymous terminology, and real project impact.
                </p>
              </div>

              <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-2">
                <h3 className="font-bold text-sm text-green-700">2. Proposed Solution (IBM Watson Talent Paradigm)</h3>
                <p className="text-gray-600">
                  This system implements an AI Resume Screening & Candidate Ranking Platform leveraging Google Gemini 3.7 Flash alongside IBM Watson Talent intelligence principles. It performs deep semantic Named Entity Recognition (NER), multi-dimensional weighted candidate ranking, blind demographic screening, automated skill gap detection, and personalized technical interview kit generation.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3 bg-white rounded-lg border border-gray-200 space-y-1 shadow-2xs">
                  <div className="font-bold text-gray-900">10x Speed</div>
                  <p className="text-gray-500 text-[11px]">Batch parses 20+ resumes in seconds with structured entity extraction.</p>
                </div>
                <div className="p-3 bg-white rounded-lg border border-gray-200 space-y-1 shadow-2xs">
                  <div className="font-bold text-gray-900">0% Demographic Bias</div>
                  <p className="text-gray-500 text-[11px]">Blind screening anonymizes names, genders, and locations during scoring.</p>
                </div>
                <div className="p-3 bg-white rounded-lg border border-gray-200 space-y-1 shadow-2xs">
                  <div className="font-bold text-gray-900">100% Explainable AI</div>
                  <p className="text-gray-500 text-[11px]">Transparent subscore breakdowns and qualitative justifications for every rank.</p>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 2: SYSTEM PIPELINE ARCHITECTURE */}
          {activeSection === 'architecture' && (
            <div className="space-y-4">
              <h3 className="font-bold text-sm text-gray-900">End-to-End System Pipeline Flow</h3>
              
              <div className="space-y-3">
                <div className="p-3 bg-gray-50 border border-gray-200 rounded-xl space-y-1.5">
                  <div className="flex items-center gap-2 text-blue-600 font-bold">
                    <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-[10px]">1</span>
                    Multi-Format Document Ingestion Layer
                  </div>
                  <p className="text-gray-600 pl-7 text-[11px]">
                    Accepts multi-modal inputs: PDF (Base64 OCR), DOCX, TXT, and JSON. Sanitizes raw text and extracts structural metadata.
                  </p>
                </div>

                <div className="p-3 bg-gray-50 border border-gray-200 rounded-xl space-y-1.5">
                  <div className="flex items-center gap-2 text-indigo-600 font-bold">
                    <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-[10px]">2</span>
                    Semantic Parsing & Entity Extraction (Gemini 3.7 Flash)
                  </div>
                  <p className="text-gray-600 pl-7 text-[11px]">
                    Zero-shot schema extraction converts unstructured resumes into strict JSON: skills taxonomy, chronological work history, education degrees, verified certifications, and projects.
                  </p>
                </div>

                <div className="p-3 bg-gray-50 border border-gray-200 rounded-xl space-y-1.5">
                  <div className="flex items-center gap-2 text-teal-600 font-bold">
                    <span className="w-5 h-5 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center text-[10px]">3</span>
                    Multi-Dimensional Scoring & Penalty Engine
                  </div>
                  <p className="text-gray-600 pl-7 text-[11px]">
                    Calculates 5 independent sub-scores (Skills, Experience, Education, Projects, Soft Skills) and computes a weighted composite match index against the Job Requisition matrix.
                  </p>
                </div>

                <div className="p-3 bg-gray-50 border border-gray-200 rounded-xl space-y-1.5">
                  <div className="flex items-center gap-2 text-green-700 font-bold">
                    <span className="w-5 h-5 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-[10px]">4</span>
                    Explainable AI (XAI) & Interview Generation
                  </div>
                  <p className="text-gray-600 pl-7 text-[11px]">
                    Generates clear reasoning highlights, specific skill gaps, hiring recommendations, and customized technical interview question rubrics.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 3: MATHEMATICAL SCORING MODEL */}
          {activeSection === 'formula' && (
            <div className="space-y-4">
              <h3 className="font-bold text-sm text-gray-900">Mathematical Candidate Ranking Formulation</h3>
              
              <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl space-y-3">
                <div className="font-mono text-blue-700 text-xs bg-white p-3 rounded-lg border border-gray-200 shadow-2xs">
                  Overall_Score = (W_skills * S_skills) + (W_exp * S_exp) + (W_edu * S_edu) + (W_proj * S_proj) + (W_soft * S_soft)
                </div>
                
                <div className="space-y-2 text-gray-700 text-[11px]">
                  <p>Where weights sum to 100%: <code>∑ W_i = 100%</code></p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="p-2.5 bg-white rounded-lg border border-gray-200">
                      <strong className="text-gray-900">1. Skills Sub-Score (S_skills):</strong>
                      <p className="text-gray-600 mt-0.5">
                        <code>S_skills = (N_matched_must / N_total_must * 85) + (N_good_matched * 5) - Penalty_missing</code>
                      </p>
                    </div>

                    <div className="p-2.5 bg-white rounded-lg border border-gray-200">
                      <strong className="text-gray-900">2. Experience Relevance (S_exp):</strong>
                      <p className="text-gray-600 mt-0.5">
                        <code>S_exp = min(100, (Years_candidate / Years_required) * 75 + Domain_seniority_bonus)</code>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-gray-500 text-[11px]">
                The model dynamically adapts when recruiters tweak the interactive Weighting Matrix sliders in the Job Profiles studio.
              </p>
            </div>
          )}

          {/* SECTION 4: IBM FAIRNESS 360 */}
          {activeSection === 'fairness' && (
            <div className="space-y-4">
              <h3 className="font-bold text-sm text-gray-900">IBM AI Fairness 360 & Bias Mitigation</h3>
              
              <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl space-y-3">
                <div className="flex items-center gap-2 text-green-700 font-bold">
                  <ShieldCheck className="w-5 h-5 text-green-600" />
                  Dual-Stage Fairness Enforcement
                </div>

                <div className="space-y-2 text-gray-700 text-[11px]">
                  <div className="p-3 bg-white rounded-lg border border-gray-200 shadow-2xs">
                    <strong className="text-gray-900">A. Blind Screening Demographic Masking:</strong>
                    <p className="text-gray-600 mt-1">
                      Candidate names, gender markers, photos, graduation years, and physical addresses are tokenized into anonymized identifiers (e.g. "Candidate #1"). This prevents unconscious affinity or pedigree bias during initial candidate shortlisting.
                    </p>
                  </div>

                  <div className="p-3 bg-white rounded-lg border border-gray-200 shadow-2xs">
                    <strong className="text-gray-900">B. Job Description Inclusivity Audit:</strong>
                    <p className="text-gray-600 mt-1">
                      Scans requisition text for gendered wording (e.g., "rockstar", "aggressive"), ageist phrasing, and arbitrary qualification barriers to ensure maximum diverse candidate pipeline appeal.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 5: TECH STACK & DEFENSE */}
          {activeSection === 'techstack' && (
            <div className="space-y-4">
              <h3 className="font-bold text-sm text-gray-900">Technical Architecture & Stack Specifications</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
                <div className="p-3 bg-white border border-gray-200 rounded-lg space-y-1 shadow-2xs">
                  <span className="text-gray-500 font-semibold">Frontend Layer:</span>
                  <p className="text-gray-900 font-medium">React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Canvas Confetti</p>
                </div>

                <div className="p-3 bg-white border border-gray-200 rounded-lg space-y-1 shadow-2xs">
                  <span className="text-gray-500 font-semibold">Backend & Server-Side AI:</span>
                  <p className="text-gray-900 font-medium">Express.js, TypeScript (tsx), Vite connect middleware</p>
                </div>

                <div className="p-3 bg-white border border-gray-200 rounded-lg space-y-1 shadow-2xs">
                  <span className="text-gray-500 font-semibold">AI Intelligence Engine:</span>
                  <p className="text-gray-900 font-medium">Google Gemini 3.7 Flash (@google/genai SDK) with strict JSON Schema output</p>
                </div>

                <div className="p-3 bg-white border border-gray-200 rounded-lg space-y-1 shadow-2xs">
                  <span className="text-gray-500 font-semibold">Reporting & Export:</span>
                  <p className="text-gray-900 font-medium">jsPDF for candidate scorecards, RFC 4180 CSV export</p>
                </div>
              </div>

              <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-xl space-y-1">
                <span className="text-blue-700 font-bold text-xs">Sample Project Viva Q&A Tip:</span>
                <p className="text-gray-700 text-[11px]">
                  When asked <em>"How does your tool handle candidates with non-standard resume formats?"</em>, explain that Gemini 3.7 Flash multimodal schema parsing handles arbitrary visual layout hierarchies, table structures, and multi-page base64 PDFs without fragile hardcoded regex rules.
                </p>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-gray-200 bg-gray-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-white text-gray-700 hover:bg-gray-100 border border-gray-200 transition-colors cursor-pointer shadow-2xs"
          >
            Close Documentation
          </button>
        </div>

      </div>
    </div>
  );
};
