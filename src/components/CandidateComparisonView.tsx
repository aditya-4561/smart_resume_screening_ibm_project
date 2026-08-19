import React from 'react';
import { 
  Scale, 
  X, 
  Sparkles, 
  Trophy
} from 'lucide-react';
import { Candidate, JobRequisition } from '../types';

interface CandidateComparisonViewProps {
  candidates: Candidate[];
  selectedJob: JobRequisition;
  blindScreening: boolean;
  onClose: () => void;
  onViewCandidate: (c: Candidate) => void;
}

export const CandidateComparisonView: React.FC<CandidateComparisonViewProps> = ({
  candidates,
  selectedJob,
  blindScreening,
  onClose,
  onViewCandidate,
}) => {
  if (candidates.length < 2) return null;

  // Best overall candidate
  const sorted = [...candidates].sort((a, b) => b.overallScore - a.overallScore);
  const topCandidate = sorted[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white border border-gray-200 rounded-xl shadow-2xl w-full max-w-6xl max-h-[92vh] overflow-hidden flex flex-col text-gray-800">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-white">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-50 text-blue-600 border border-blue-200">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900 tracking-tight flex items-center gap-2">
                Candidate Comparison Matrix ({candidates.length} Profiles)
              </h2>
              <p className="text-xs text-gray-500">
                Target Role: <span className="text-gray-900 font-semibold">{selectedJob.title}</span>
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

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-gray-800">
          
          {/* AI Comparative Verdict Banner */}
          <div className="bg-[#161616] text-white p-5 rounded-xl shadow-sm space-y-2">
            <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-blue-400" />
              IBM Watson Comparative Hiring Verdict
            </div>
            <p className="text-xs text-gray-300 leading-relaxed italic">
              "Based on the {selectedJob.title} criteria, <strong className="text-white">{blindScreening ? 'Top Candidate' : topCandidate.name}</strong> leads with a <strong className="text-green-400">{topCandidate.overallScore}%</strong> composite match, demonstrating highest relevance in technical skills ({topCandidate.scores.skillsScore}%) and domain seniority."
            </p>
          </div>

          {/* Side-by-Side Comparison Grid */}
          <div className={`grid grid-cols-1 md:grid-cols-${Math.min(candidates.length, 4)} gap-4`}>
            {candidates.map((c, idx) => {
              const displayName = blindScreening ? `Candidate #${idx + 1}` : c.name;
              const isLeader = c.id === topCandidate.id;

              return (
                <div
                  key={c.id}
                  className={`rounded-xl border p-5 space-y-4 relative flex flex-col justify-between ${
                    isLeader 
                      ? 'bg-blue-50/20 border-blue-600 ring-1 ring-blue-600/30' 
                      : 'bg-white border-gray-200'
                  }`}
                >
                  {isLeader && (
                    <span className="absolute -top-2.5 right-4 text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-600 text-white flex items-center gap-1 shadow-xs">
                      <Trophy className="w-3 h-3 text-amber-300" /> Top Fit
                    </span>
                  )}

                  <div className="space-y-3">
                    {/* Header */}
                    <div className="space-y-0.5">
                      <h3 className="font-bold text-gray-900 text-base">{displayName}</h3>
                      <div className="text-xs text-gray-500">{c.currentTitle}</div>
                      <div className="text-xs text-gray-700 font-medium">{c.yearsOfExperience} Years Exp</div>
                    </div>

                    {/* Overall Score */}
                    <div className="p-3 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-between">
                      <span className="text-xs font-semibold text-gray-500">Match Score</span>
                      <span className={`text-xl font-extrabold ${
                        c.overallScore >= 90 ? 'text-green-600' : c.overallScore >= 80 ? 'text-blue-600' : 'text-gray-800'
                      }`}>
                        {c.overallScore}%
                      </span>
                    </div>

                    {/* Subscore Bars */}
                    <div className="space-y-2 text-xs">
                      <span className="font-bold uppercase text-[10px] text-gray-500 tracking-wider">Dimensions</span>
                      
                      <div className="space-y-1.5">
                        <div>
                          <div className="flex justify-between text-[11px] text-gray-700">
                            <span>Skills Match</span>
                            <span className="font-bold text-gray-900">{c.scores.skillsScore}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-600" style={{ width: `${c.scores.skillsScore}%` }} />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-[11px] text-gray-700">
                            <span>Experience</span>
                            <span className="font-bold text-gray-900">{c.scores.experienceScore}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-indigo-600" style={{ width: `${c.scores.experienceScore}%` }} />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-[11px] text-gray-700">
                            <span>Education</span>
                            <span className="font-bold text-gray-900">{c.scores.educationScore}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-teal-600" style={{ width: `${c.scores.educationScore}%` }} />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-[11px] text-gray-700">
                            <span>Projects</span>
                            <span className="font-bold text-gray-900">{c.scores.projectsScore}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-600" style={{ width: `${c.scores.projectsScore}%` }} />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Matched Skills */}
                    <div className="space-y-1.5 text-xs">
                      <span className="font-bold text-green-700 text-[11px]">
                        Matched ({c.matchedSkills.length})
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {c.matchedSkills.slice(0, 4).map((s, i) => (
                          <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-gray-100 text-gray-700 font-medium truncate max-w-[120px]">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Missing Gaps */}
                    <div className="space-y-1.5 text-xs">
                      <span className="font-bold text-rose-700 text-[11px]">
                        Gaps ({c.missingSkills?.length || 0})
                      </span>
                      {c.missingSkills && c.missingSkills.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {c.missingSkills.slice(0, 3).map((s, i) => (
                            <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 truncate max-w-[120px]">
                              {s}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="text-[11px] text-gray-400 italic">None</span>
                      )}
                    </div>
                  </div>

                  {/* View Details Action */}
                  <div className="pt-3 border-t border-gray-100">
                    <button
                      onClick={() => {
                        onClose();
                        onViewCandidate(c);
                      }}
                      className="w-full py-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-800 text-xs font-semibold border border-gray-200 transition-colors cursor-pointer"
                    >
                      View Full Scorecard
                    </button>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-gray-200 bg-gray-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg text-xs font-medium text-gray-700 hover:text-gray-900 bg-white border border-gray-200 transition-colors cursor-pointer shadow-2xs"
          >
            Close Comparison
          </button>
        </div>

      </div>
    </div>
  );
};
