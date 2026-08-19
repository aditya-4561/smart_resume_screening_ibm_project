import React, { useState } from 'react';
import { 
  X, 
  Download, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  Briefcase, 
  GraduationCap, 
  Award, 
  Code2, 
  HelpCircle, 
  Calendar, 
  MapPin, 
  CheckSquare, 
  Terminal
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Candidate, CandidateStatus, JobRequisition, InterviewKit } from '../types';
import { exportCandidateReportPDF } from '../utils/pdfExport';
import { generateInterviewKitApi } from '../services/api';

interface CandidateDetailModalProps {
  candidate: Candidate | null;
  selectedJob: JobRequisition;
  blindScreening: boolean;
  onClose: () => void;
  onUpdateStatus: (id: string, status: CandidateStatus) => void;
}

export const CandidateDetailModal: React.FC<CandidateDetailModalProps> = ({
  candidate,
  selectedJob,
  blindScreening,
  onClose,
  onUpdateStatus,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'experience' | 'interviewKit' | 'rawResume'>('overview');
  const [interviewKit, setInterviewKit] = useState<InterviewKit | null>(null);
  const [isGeneratingKit, setIsGeneratingKit] = useState(false);

  if (!candidate) return null;

  const displayName = blindScreening ? `Candidate #${candidate.id.slice(-4)}` : candidate.name;

  const handleStatusChange = (newStatus: CandidateStatus) => {
    onUpdateStatus(candidate.id, newStatus);
    if (newStatus === 'Offer Extended' || newStatus === 'Shortlisted') {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 }
      });
    }
  };

  const handleGenerateKit = async () => {
    try {
      setIsGeneratingKit(true);
      const kit = await generateInterviewKitApi(candidate, selectedJob);
      setInterviewKit(kit);
    } catch (err) {
      console.error('Failed to generate interview kit:', err);
    } finally {
      setIsGeneratingKit(false);
    }
  };

  const handleExportPDF = () => {
    exportCandidateReportPDF(candidate, selectedJob);
  };

  const subscoreItems = [
    { label: 'Technical Skills Match', score: candidate.scores.skillsScore, weight: selectedJob.weightingMatrix.skills, color: 'bg-blue-600' },
    { label: 'Experience & Seniority', score: candidate.scores.experienceScore, weight: selectedJob.weightingMatrix.experience, color: 'bg-indigo-600' },
    { label: 'Education & Credentials', score: candidate.scores.educationScore, weight: selectedJob.weightingMatrix.education, color: 'bg-teal-600' },
    { label: 'Project Impact & Scale', score: candidate.scores.projectsScore, weight: selectedJob.weightingMatrix.projects, color: 'bg-emerald-600' },
    { label: 'Soft Skills & Leadership', score: candidate.scores.softSkillsScore, weight: selectedJob.weightingMatrix.softSkills, color: 'bg-amber-600' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white border border-gray-200 rounded-xl shadow-2xl w-full max-w-4xl max-h-[92vh] overflow-hidden flex flex-col text-gray-800">
        
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[#161616] text-white flex items-center justify-center font-bold text-base shadow-xs shrink-0">
              {blindScreening ? 'ID' : candidate.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900 tracking-tight flex items-center gap-2">
                {displayName}
                <span className={`text-xs px-2.5 py-0.5 rounded font-semibold ${
                  candidate.overallScore >= 90
                    ? 'bg-green-50 text-green-700 border border-green-200'
                    : candidate.overallScore >= 80
                    ? 'bg-blue-50 text-blue-700 border border-blue-200'
                    : 'bg-gray-100 text-gray-700 border border-gray-200'
                }`}>
                  {candidate.overallScore}% Overall Match
                </span>
              </h2>
              <div className="text-xs text-gray-500 flex flex-wrap items-center gap-3 mt-0.5">
                <span>{candidate.currentTitle}</span>
                <span>•</span>
                <span>{candidate.yearsOfExperience} Years Exp</span>
                {!blindScreening && (
                  <>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-gray-400" /> {candidate.location}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            {/* Status Dropdown */}
            <select
              value={candidate.status || 'Screened'}
              onChange={(e) => handleStatusChange(e.target.value as CandidateStatus)}
              className="bg-white border border-gray-200 text-xs rounded-lg px-2.5 py-1.5 text-gray-800 font-medium focus:outline-none focus:border-blue-600 shadow-2xs cursor-pointer"
            >
              <option value="Screened">Screened</option>
              <option value="Shortlisted">Shortlisted</option>
              <option value="Technical Round">Technical Round</option>
              <option value="Manager Round">Manager Round</option>
              <option value="Offer Extended">Offer Extended</option>
              <option value="Rejected">Rejected</option>
            </select>

            {/* Export PDF Button */}
            <button
              onClick={handleExportPDF}
              className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              Download PDF Report
            </button>

            {/* Close */}
            <button
              onClick={onClose}
              className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="px-6 border-b border-gray-200 bg-gray-50/60 flex gap-2">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
              activeTab === 'overview'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            Scorecard & Gaps
          </button>
          <button
            onClick={() => setActiveTab('experience')}
            className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
              activeTab === 'experience'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            Experience & Education
          </button>
          <button
            onClick={() => setActiveTab('interviewKit')}
            className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'interviewKit'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            AI Interview Kit
          </button>
          {candidate.rawResumeText && (
            <button
              onClick={() => setActiveTab('rawResume')}
              className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
                activeTab === 'rawResume'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-900'
              }`}
            >
              Raw Extracted Resume
            </button>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-gray-800">
          
          {/* TAB 1: OVERVIEW & SCORECARD */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              
              {/* Top AI Summary Box */}
              <div className="bg-[#161616] text-white p-5 rounded-xl shadow-sm space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Watson Talent Assessment
                  </span>
                  <span className="text-xs text-gray-300">
                    Recommendation: <span className="text-white font-bold">{candidate.recommendation}</span>
                  </span>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed italic">
                  "{candidate.aiSummary}"
                </p>
              </div>

              {/* 5-Dimension Competency Score Breakdown */}
              <div className="bg-gray-50 border border-gray-200 p-4 rounded-xl space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700">
                  Competency Dimension Breakdown
                </h3>
                <div className="space-y-2.5">
                  {subscoreItems.map((item, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-xs text-gray-700">
                        <span className="font-medium">{item.label} <span className="text-gray-400 text-[10px]">({item.weight}% weight)</span></span>
                        <span className="font-bold text-gray-900">{item.score} / 100</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${item.color} rounded-full transition-all duration-500`}
                          style={{ width: `${item.score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills Match Matrix (Matched vs Gaps) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Matched Skills */}
                <div className="bg-gray-50 border border-gray-200 p-4 rounded-xl space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-green-700 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                      Matched Job Requirements ({candidate.matchedSkills.length})
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {candidate.matchedSkills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded text-xs font-medium bg-white text-gray-800 border border-gray-200 shadow-2xs"
                      >
                        ✓ {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Missing Skills / Gaps */}
                <div className="bg-gray-50 border border-gray-200 p-4 rounded-xl space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-rose-700 flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4 text-rose-600" />
                      Detected Skill Gaps ({candidate.missingSkills?.length || 0})
                    </span>
                  </div>
                  {candidate.missingSkills && candidate.missingSkills.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {candidate.missingSkills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded text-xs font-medium bg-white text-rose-700 border border-rose-200 shadow-2xs"
                        >
                          ✕ {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-gray-400 italic">No missing must-have requirements identified.</p>
                  )}
                </div>

              </div>

              {/* Strengths & Red Flags */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Strengths */}
                <div className="bg-gray-50 border border-gray-200 p-4 rounded-xl space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700">
                    Candidate Strengths & Highlights
                  </h4>
                  <ul className="space-y-1.5 text-xs text-gray-700">
                    {candidate.strengths?.map((str, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-blue-600 font-bold">•</span>
                        <span>{str}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Concerns */}
                <div className="bg-gray-50 border border-gray-200 p-4 rounded-xl space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700">
                    Hiring Probes & Areas of Attention
                  </h4>
                  <ul className="space-y-1.5 text-xs text-gray-700">
                    {candidate.areasOfConcern?.map((concern, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-amber-600 font-bold">•</span>
                        <span>{concern}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

            </div>
          )}

          {/* TAB 2: EXPERIENCE & EDUCATION TIMELINE */}
          {activeTab === 'experience' && (
            <div className="space-y-6">
              
              {/* Work Experience */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4 text-blue-600" />
                  Chronological Professional Experience
                </h3>

                {candidate.extractedData?.experience && candidate.extractedData.experience.length > 0 ? (
                  <div className="space-y-3 border-l-2 border-gray-200 ml-2 pl-4">
                    {candidate.extractedData.experience.map((exp, idx) => (
                      <div key={idx} className="space-y-1 relative">
                        <div className="w-2.5 h-2.5 rounded-full bg-blue-600 absolute -left-[21px] top-1.5 ring-4 ring-white" />
                        <div className="flex flex-wrap items-center justify-between gap-1">
                          <span className="font-bold text-gray-900 text-sm">{exp.title}</span>
                          <span className="text-gray-400 text-xs flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-gray-400" /> {exp.duration}
                          </span>
                        </div>
                        <div className="text-xs font-semibold text-blue-600">{exp.company}</div>
                        <p className="text-xs text-gray-600 leading-relaxed">{exp.description}</p>
                        {exp.technologies && exp.technologies.length > 0 && (
                          <div className="flex flex-wrap gap-1 pt-1">
                            {exp.technologies.map((t, i) => (
                              <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-gray-100 text-gray-700 font-medium">
                                {t}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-gray-400 italic">No structured work experience recorded.</p>
                )}
              </div>

              {/* Education & Certifications */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                
                {/* Education */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-blue-600" />
                    Academic Degrees
                  </h4>
                  {candidate.extractedData?.education && candidate.extractedData.education.length > 0 ? (
                    <div className="space-y-2">
                      {candidate.extractedData.education.map((edu, idx) => (
                        <div key={idx} className="p-3 bg-gray-50 rounded-lg border border-gray-200 text-xs">
                          <div className="font-bold text-gray-900">{edu.degree}</div>
                          <div className="text-gray-500">{edu.institution} • {edu.year}</div>
                          {edu.gpaOrHonors && (
                            <div className="text-[11px] text-green-700 mt-0.5">{edu.gpaOrHonors}</div>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-gray-400 italic">No degree data found.</p>
                  )}
                </div>

                {/* Certifications */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-blue-600" />
                    Verified Certifications & Licenses
                  </h4>
                  {candidate.extractedData?.certifications && candidate.extractedData.certifications.length > 0 ? (
                    <div className="space-y-1.5">
                      {candidate.extractedData.certifications.map((cert, idx) => (
                        <div key={idx} className="p-2.5 bg-gray-50 rounded-lg border border-gray-200 text-xs flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                          <span className="text-gray-800 font-medium">{cert}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-gray-400 italic">No professional certifications listed.</p>
                  )}
                </div>

              </div>

              {/* Projects */}
              {candidate.extractedData?.projects && candidate.extractedData.projects.length > 0 && (
                <div className="space-y-2 pt-4 border-t border-gray-100">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                    <Code2 className="w-4 h-4 text-blue-600" />
                    Key Projects & Technical Artifacts
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {candidate.extractedData.projects.map((proj, idx) => (
                      <div key={idx} className="p-3 bg-gray-50 rounded-lg border border-gray-200 text-xs space-y-1">
                        <div className="font-bold text-gray-900">{proj.name}</div>
                        <div className="text-[11px] text-blue-600 font-mono">{proj.techStack}</div>
                        <p className="text-gray-600 text-[11px] leading-relaxed">{proj.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}

          {/* TAB 3: AI INTERVIEW KIT */}
          {activeTab === 'interviewKit' && (
            <div className="space-y-6">
              
              {!interviewKit ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto border border-blue-200">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-gray-900">Generate Tailored AI Interview Kit</h3>
                    <p className="text-xs text-gray-500 max-w-md mx-auto">
                      Generate role-specific technical deep-dives, probe identified skill gaps, behavioral STAR questions, and a hands-on coding challenge for {displayName}.
                    </p>
                  </div>
                  <button
                    onClick={handleGenerateKit}
                    disabled={isGeneratingKit}
                    className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-all inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isGeneratingKit ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Generating Custom Interview Kit with Gemini...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        Generate Custom Interview Kit
                      </>
                    )}
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  
                  {/* Overview */}
                  <div className="bg-gray-50 border border-gray-200 p-4 rounded-xl space-y-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-700">
                      Interview Assessment Strategy
                    </span>
                    <p className="text-xs text-gray-600 leading-relaxed">{interviewKit.overview}</p>
                  </div>

                  {/* Technical Deep Dive Questions */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-800 flex items-center gap-1.5">
                      <Terminal className="w-4 h-4 text-blue-600" />
                      Targeted Technical Questions (Probing Claimed Stack & Gaps)
                    </h4>
                    <div className="space-y-3">
                      {interviewKit.technicalQuestions.map((q, idx) => (
                        <div key={idx} className="p-4 bg-white rounded-xl border border-gray-200 space-y-2 text-xs shadow-2xs">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-blue-600">
                              Q{idx + 1}: {q.skillAssessed}
                            </span>
                            <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-700 text-[10px] font-bold">
                              {q.difficulty}
                            </span>
                          </div>
                          <p className="font-bold text-gray-900 text-sm">{q.question}</p>
                          <div className="p-2.5 bg-gray-50 rounded-lg text-gray-700 border border-gray-200">
                            <span className="text-green-700 font-semibold text-[11px]">Expected Answer Key: </span>
                            <span className="text-gray-600 text-[11px]">{q.idealAnswerKey}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Behavioral & STAR Probes */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-800 flex items-center gap-1.5">
                      <HelpCircle className="w-4 h-4 text-blue-600" />
                      Behavioral & Leadership Probes
                    </h4>
                    <div className="space-y-3">
                      {interviewKit.behavioralQuestions.map((b, idx) => (
                        <div key={idx} className="p-4 bg-white rounded-xl border border-gray-200 space-y-2 text-xs shadow-2xs">
                          <span className="font-semibold text-gray-700">Competency: {b.competency}</span>
                          <p className="font-bold text-gray-900 text-sm">{b.question}</p>
                          <div className="p-2.5 bg-gray-50 rounded-lg text-gray-700 border border-gray-200">
                            <span className="text-gray-800 font-semibold text-[11px]">Evaluation Rubric: </span>
                            <span className="text-gray-600 text-[11px]">{b.evaluationRubric}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Coding / System Design Challenge */}
                  {interviewKit.codingChallenge && (
                    <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-2.5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-gray-800 flex items-center gap-1.5">
                          <Code2 className="w-4 h-4 text-blue-600" />
                          Coding Challenge: {interviewKit.codingChallenge.title}
                        </span>
                        <span className="text-gray-500 font-medium">
                          Time Limit: {interviewKit.codingChallenge.timeMinutes} mins
                        </span>
                      </div>
                      <p className="text-gray-700 leading-relaxed">{interviewKit.codingChallenge.description}</p>
                      <div>
                        <span className="text-gray-700 font-semibold text-[11px]">Evaluation Criteria:</span>
                        <ul className="list-disc list-inside text-gray-600 text-[11px] mt-1 space-y-0.5">
                          {interviewKit.codingChallenge.evaluationCriteria.map((crit, idx) => (
                            <li key={idx}>{crit}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* Checklist */}
                  <div className="p-4 bg-white rounded-xl border border-gray-200 space-y-2 text-xs">
                    <span className="font-bold text-gray-800 uppercase tracking-wider text-[11px]">
                      Hiring Manager Decision Checklist
                    </span>
                    <ul className="space-y-1 text-gray-700">
                      {interviewKit.evaluationChecklist.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <CheckSquare className="w-3.5 h-3.5 text-blue-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              )}

            </div>
          )}

          {/* TAB 4: RAW EXTRACTED RESUME TEXT */}
          {activeTab === 'rawResume' && candidate.rawResumeText && (
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 font-mono text-xs text-gray-800 whitespace-pre-wrap leading-relaxed">
              {candidate.rawResumeText}
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-gray-200 bg-gray-50 flex items-center justify-between">
          <div className="text-xs text-gray-500">
            Powered by IBM Watson Discovery & Gemini Flash
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-white text-gray-700 hover:bg-gray-100 border border-gray-200 transition-colors cursor-pointer shadow-2xs"
          >
            Close Scorecard
          </button>
        </div>

      </div>
    </div>
  );
};
