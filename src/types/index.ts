export interface WeightingMatrix {
  skills: number;       // e.g. 40%
  experience: number;   // e.g. 25%
  education: number;    // e.g. 15%
  projects: number;     // e.g. 10%
  softSkills: number;   // e.g. 10%
}

export interface JobRequisition {
  id: string;
  title: string;
  department: string;
  location: string;
  employmentType: 'Full-time' | 'Contract' | 'Internship' | 'Remote';
  experienceLevel: 'Entry-Level' | 'Mid-Level' | 'Senior' | 'Staff/Principal' | 'Executive';
  minExperienceYears: number;
  description: string;
  mustHaveSkills: string[];
  goodToHaveSkills: string[];
  weightingMatrix: WeightingMatrix;
  targetSalaryRange?: string;
  openPositions?: number;
  createdDate?: string;
}

export interface ExperienceItem {
  title: string;
  company: string;
  duration: string;
  description: string;
  technologies?: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  gpaOrHonors?: string;
}

export interface ProjectItem {
  name: string;
  techStack: string;
  description: string;
  link?: string;
}

export interface ExtractedResumeData {
  skills: string[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: string[];
  projects: ProjectItem[];
}

export interface ScreeningSubScores {
  skillsScore: number;       // 0-100
  experienceScore: number;   // 0-100
  educationScore: number;    // 0-100
  projectsScore: number;     // 0-100
  softSkillsScore: number;   // 0-100
}

export type CandidateStatus = 'Screened' | 'Shortlisted' | 'Technical Round' | 'Manager Round' | 'Offer Extended' | 'Rejected';

export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  currentTitle: string;
  yearsOfExperience: number;
  overallScore: number; // 0-100
  scores: ScreeningSubScores;
  matchedSkills: string[];
  missingSkills: string[];
  strengths: string[];
  areasOfConcern: string[];
  aiSummary: string;
  recommendation: 'Strongly Recommend' | 'Recommend for Screening' | 'Conditional Review' | 'Hold / Potential Fit' | 'Do Not Proceed' | string;
  status?: CandidateStatus;
  notes?: string;
  blindMasked?: boolean;
  avatarColor?: string;
  extractedData?: ExtractedResumeData;
  rawResumeText?: string;
  uploadedAt?: string;
}

export interface TechnicalQuestion {
  question: string;
  idealAnswerKey: string;
  skillAssessed: string;
  difficulty: 'Basic' | 'Intermediate' | 'Advanced' | 'Expert';
}

export interface BehavioralQuestion {
  question: string;
  competency: string;
  evaluationRubric: string;
}

export interface CodingChallenge {
  title: string;
  description: string;
  timeMinutes: number;
  evaluationCriteria: string[];
}

export interface InterviewKit {
  candidateId: string;
  roleTitle: string;
  overview: string;
  technicalQuestions: TechnicalQuestion[];
  behavioralQuestions: BehavioralQuestion[];
  codingChallenge: CodingChallenge;
  evaluationChecklist: string[];
}

export interface DetectedBias {
  type: string;
  phrase: string;
  recommendation: string;
  severity: 'Low' | 'Medium' | 'High';
}

export interface BiasAuditResult {
  fairnessScore: number; // 0-100
  biasLevel: 'Minimal' | 'Low' | 'Moderate' | 'High';
  detectedBiases: DetectedBias[];
  inclusiveImprovements: string[];
  optimizedJobDescription: string;
}

export interface RecruiterChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  highlightedCandidateIds?: string[];
  suggestedActions?: string[];
}
