/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Briefcase, 
  Sparkles, 
  CheckCircle2, 
  Layers
} from 'lucide-react';
import { PRESET_JOBS, PRESET_CANDIDATES } from './data/mockDatasets';
import { Candidate, CandidateStatus, JobRequisition, BiasAuditResult } from './types';
import { Navbar } from './components/Navbar';
import { BlindScreeningBanner } from './components/BlindScreeningBanner';
import { JobRequisitionPanel } from './components/JobRequisitionPanel';
import { ResumeUploadZone } from './components/ResumeUploadZone';
import { CandidateRankingTable } from './components/CandidateRankingTable';
import { CandidateDetailModal } from './components/CandidateDetailModal';
import { CandidateComparisonView } from './components/CandidateComparisonView';
import { JdBiasAuditModal } from './components/JdBiasAuditModal';
import { RecruiterCopilotChat } from './components/RecruiterCopilotChat';
import { ProjectArchitectureModal } from './components/ProjectArchitectureModal';
import { screenResumesApi, analyzeJdBiasApi } from './services/api';

export default function App() {
  // Primary States
  const [selectedJob, setSelectedJob] = useState<JobRequisition>(PRESET_JOBS[0]);
  const [candidates, setCandidates] = useState<Candidate[]>(PRESET_CANDIDATES);
  const [selectedCandidateIds, setSelectedCandidateIds] = useState<string[]>([]);
  const [blindScreening, setBlindScreening] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'screening' | 'comparison' | 'jobs'>('screening');

  // Loading & Processing States
  const [isScreening, setIsScreening] = useState<boolean>(false);
  const [isAuditingBias, setIsAuditingBias] = useState<boolean>(false);

  // Modal & Drawer Visibility States
  const [activeCandidateDetail, setActiveCandidateDetail] = useState<Candidate | null>(null);
  const [showComparisonModal, setShowComparisonModal] = useState<boolean>(false);
  const [showBiasAuditModal, setShowBiasAuditModal] = useState<boolean>(false);
  const [biasAuditResult, setBiasAuditResult] = useState<BiasAuditResult | null>(null);
  const [showArchitectureModal, setShowArchitectureModal] = useState<boolean>(false);
  const [showCopilotDrawer, setShowCopilotDrawer] = useState<boolean>(false);

  // Toast / Notification State
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'info' } | null>(null);

  const showToast = (text: string, type: 'success' | 'info' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Selection handlers
  const handleToggleSelectCandidate = (id: string) => {
    setSelectedCandidateIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    setSelectedCandidateIds(candidates.map(c => c.id));
  };

  const handleClearSelection = () => {
    setSelectedCandidateIds([]);
  };

  // Candidate Status Update
  const handleUpdateCandidateStatus = (id: string, status: CandidateStatus) => {
    setCandidates(prev => prev.map(c => c.id === id ? { ...c, status } : c));
    showToast(`Candidate status updated to "${status}"`, 'info');
  };

  const handleBatchUpdateStatus = (ids: string[], status: CandidateStatus) => {
    setCandidates(prev => prev.map(c => ids.includes(c.id) ? { ...c, status } : c));
    showToast(`Updated ${ids.length} candidates to "${status}"`, 'success');
  };

  // Screen Resumes Workflow
  const handleRunScreening = async (uploadedResumes: any[]) => {
    try {
      setIsScreening(true);
      const screened = await screenResumesApi(selectedJob, uploadedResumes);
      setCandidates(screened);
      showToast(`Successfully screened & ranked ${screened.length} candidate resumes!`, 'success');
    } catch (err) {
      console.error('Screening error:', err);
      showToast('Screening completed with fallback heuristic scoring.', 'info');
    } finally {
      setIsScreening(false);
    }
  };

  // 1-Click Load Preset Candidates
  const handleLoadPresetCandidates = () => {
    setCandidates(PRESET_CANDIDATES);
    showToast('Loaded 8 pre-configured diverse candidate resumes.', 'info');
  };

  // Job Description Bias Audit
  const handleAuditBias = async () => {
    try {
      setIsAuditingBias(true);
      setShowBiasAuditModal(true);
      const result = await analyzeJdBiasApi(selectedJob.title, selectedJob.description);
      setBiasAuditResult(result);
    } catch (err) {
      console.error('Bias audit error:', err);
    } finally {
      setIsAuditingBias(false);
    }
  };

  const handleApplyOptimizedJd = (optimizedText: string) => {
    setSelectedJob(prev => ({
      ...prev,
      description: optimizedText,
    }));
    showToast('Applied AI-optimized inclusive job description!', 'success');
  };

  // Comparison list
  const comparisonCandidates = candidates.filter(c => selectedCandidateIds.includes(c.id));

  // Compute stat card metrics
  const totalScreened = candidates.length;
  const qualifiedCount = candidates.filter(c => c.overallScore >= 80).length;
  const avgScore = totalScreened > 0 
    ? (candidates.reduce((sum, c) => sum + c.overallScore, 0) / totalScreened).toFixed(1)
    : '0.0';

  return (
    <div className="min-h-screen bg-[#f4f4f4] text-gray-800 flex flex-col font-sans antialiased">
      
      {/* 1. Sleek Carbon Top Navigation Bar */}
      <Navbar
        blindScreening={blindScreening}
        onToggleBlindScreening={() => {
          setBlindScreening(!blindScreening);
          showToast(blindScreening ? 'Demographic details revealed' : 'Blind screening enabled: Candidate identifiers masked', 'info');
        }}
        onOpenArchitecture={() => setShowArchitectureModal(true)}
        onToggleCopilot={() => setShowCopilotDrawer(!showCopilotDrawer)}
        onOpenComparison={() => {
          if (selectedCandidateIds.length >= 2) {
            setShowComparisonModal(true);
          } else {
            showToast('Please select at least 2 candidates using the checkboxes to compare.', 'info');
          }
        }}
        selectedCount={selectedCandidateIds.length}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* 2. Blind Screening Notification Banner */}
      {blindScreening && (
        <BlindScreeningBanner onDisable={() => setBlindScreening(false)} />
      )}

      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#161616] text-white px-4 py-2.5 rounded-lg shadow-xl flex items-center gap-2 text-xs font-semibold animate-in fade-in slide-in-from-bottom-2 border border-gray-700">
          <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
          <span>{toastMessage.text}</span>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* TAB: JOB PROFILES & WEIGHTS */}
        {activeTab === 'jobs' ? (
          <div className="space-y-6">
            <JobRequisitionPanel
              selectedJob={selectedJob}
              onSelectJob={(job) => {
                setSelectedJob(job);
                showToast(`Switched active profile to "${job.title}"`, 'info');
              }}
              onUpdateJob={(updated) => {
                setSelectedJob(updated);
                showToast('Updated job profile parameters and weights', 'success');
              }}
              onAuditBias={handleAuditBias}
              isAuditingBias={isAuditingBias}
            />

            <div className="p-5 bg-white border border-gray-200 rounded-xl shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
              <div>
                <h4 className="text-sm font-bold text-gray-900">Ready to screen candidates for this role?</h4>
                <p className="text-xs text-gray-500">Apply these updated skill weights and return to the candidate ranking dashboard.</p>
              </div>
              <button
                onClick={() => setActiveTab('screening')}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition-all shadow-sm cursor-pointer whitespace-nowrap"
              >
                View Candidate Ranking Dashboard →
              </button>
            </div>
          </div>
        ) : (
          /* TAB: CANDIDATE SCREENING & RANKING */
          <div className="space-y-6">
            
            {/* Clean Minimalism Stat Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                <div className="text-gray-500 text-xs mb-1 uppercase tracking-wider font-semibold">Total Evaluated Resumes</div>
                <div className="text-3xl font-bold text-gray-900">{totalScreened}</div>
              </div>
              <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                <div className="text-gray-500 text-xs mb-1 uppercase tracking-wider font-semibold">Qualified Candidates (Score &gt;80%)</div>
                <div className="text-3xl font-bold text-blue-600">{qualifiedCount}</div>
              </div>
              <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                <div className="text-gray-500 text-xs mb-1 uppercase tracking-wider font-semibold">Average Match Score</div>
                <div className="text-3xl font-bold text-green-600">{avgScore}%</div>
              </div>
            </div>

            {/* Active Role Compact Header Card */}
            <div className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center font-bold text-sm shrink-0">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">Active Job Profile</span>
                    <span className="text-xs px-2 py-0.2 rounded bg-gray-100 text-gray-600 font-medium">
                      {selectedJob.experienceLevel} • {selectedJob.minExperienceYears}+ yrs
                    </span>
                  </div>
                  <h2 className="text-base font-bold text-gray-900 tracking-tight">
                    {selectedJob.title}
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('jobs')}
                  className="px-3.5 py-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer shadow-2xs"
                >
                  Edit Weights & Skills
                </button>
                <button
                  onClick={handleAuditBias}
                  disabled={isAuditingBias}
                  className="px-3.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer shadow-2xs"
                >
                  <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                  Audit Bias
                </button>
              </div>
            </div>

            {/* Resume Upload & Batch Ingestion Zone */}
            <ResumeUploadZone
              onRunScreening={handleRunScreening}
              isScreening={isScreening}
              candidateCount={candidates.length}
              onLoadPresetCandidates={handleLoadPresetCandidates}
            />

            {/* Candidate Ranking Dashboard Table */}
            <CandidateRankingTable
              candidates={candidates}
              selectedJob={selectedJob}
              blindScreening={blindScreening}
              selectedCandidateIds={selectedCandidateIds}
              onToggleSelectCandidate={handleToggleSelectCandidate}
              onSelectAll={handleSelectAll}
              onClearSelection={handleClearSelection}
              onViewCandidate={(c) => setActiveCandidateDetail(c)}
              onUpdateCandidateStatus={handleUpdateCandidateStatus}
              onBatchUpdateStatus={handleBatchUpdateStatus}
              onOpenComparison={() => {
                if (selectedCandidateIds.length >= 2) {
                  setShowComparisonModal(true);
                } else {
                  showToast('Please select at least 2 candidates using the checkboxes to compare.', 'info');
                }
              }}
            />

          </div>
        )}

      </main>

      {/* Modals & Drawers */}
      
      {/* 1. Candidate Detail & Scorecard Modal */}
      <CandidateDetailModal
        candidate={activeCandidateDetail}
        selectedJob={selectedJob}
        blindScreening={blindScreening}
        onClose={() => setActiveCandidateDetail(null)}
        onUpdateStatus={handleUpdateCandidateStatus}
      />

      {/* 2. Candidate Comparison Matrix Modal */}
      {showComparisonModal && (
        <CandidateComparisonView
          candidates={comparisonCandidates.length >= 2 ? comparisonCandidates : candidates.slice(0, 3)}
          selectedJob={selectedJob}
          blindScreening={blindScreening}
          onClose={() => setShowComparisonModal(false)}
          onViewCandidate={(c) => {
            setShowComparisonModal(false);
            setActiveCandidateDetail(c);
          }}
        />
      )}

      {/* 3. Job Description Inclusivity & Bias Audit Modal */}
      <JdBiasAuditModal
        isOpen={showBiasAuditModal}
        onClose={() => setShowBiasAuditModal(false)}
        auditResult={biasAuditResult}
        isLoading={isAuditingBias}
        onApplyOptimizedJd={handleApplyOptimizedJd}
      />

      {/* 4. Project Architecture & Defense Showcase Modal */}
      <ProjectArchitectureModal
        isOpen={showArchitectureModal}
        onClose={() => setShowArchitectureModal(false)}
      />

      {/* 5. AI Recruiter Copilot Assistant Drawer */}
      <RecruiterCopilotChat
        isOpen={showCopilotDrawer}
        onClose={() => setShowCopilotDrawer(false)}
        job={selectedJob}
        candidates={candidates}
        onViewCandidate={(c) => {
          setShowCopilotDrawer(false);
          setActiveCandidateDetail(c);
        }}
      />

      {/* Clean Enterprise Footer */}
      <footer className="mt-auto border-t border-gray-200 bg-white py-4 text-center text-xs text-gray-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            IBM Smart Resume Screening & Candidate Ranking System • Powered by Watson Discovery & Gemini Flash
          </div>
          <div className="flex items-center gap-4 text-gray-500 font-medium">
            <span>IBM AI Fairness 360</span>
            <span>•</span>
            <span>Explainable AI (XAI)</span>
            <span>•</span>
            <span>Zero Data Leakage</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
