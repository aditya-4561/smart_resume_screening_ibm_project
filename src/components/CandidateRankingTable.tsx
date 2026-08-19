import React, { useState, useMemo } from 'react';
import { 
  Search, 
  CheckSquare, 
  Square, 
  ChevronRight, 
  Scale, 
  AlertCircle, 
  ArrowUpDown,
  UserCheck,
  UserX,
  FileSpreadsheet
} from 'lucide-react';
import { Candidate, CandidateStatus, JobRequisition } from '../types';
import { exportBatchRankingCSV } from '../utils/pdfExport';

interface CandidateRankingTableProps {
  candidates: Candidate[];
  selectedJob: JobRequisition;
  blindScreening: boolean;
  selectedCandidateIds: string[];
  onToggleSelectCandidate: (id: string) => void;
  onSelectAll: () => void;
  onClearSelection: () => void;
  onViewCandidate: (candidate: Candidate) => void;
  onUpdateCandidateStatus: (id: string, status: CandidateStatus) => void;
  onBatchUpdateStatus: (ids: string[], status: CandidateStatus) => void;
  onOpenComparison: () => void;
}

export const CandidateRankingTable: React.FC<CandidateRankingTableProps> = ({
  candidates,
  selectedJob,
  blindScreening,
  selectedCandidateIds,
  onToggleSelectCandidate,
  onSelectAll,
  onClearSelection,
  onViewCandidate,
  onUpdateCandidateStatus,
  onBatchUpdateStatus,
  onOpenComparison,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [scoreFilter, setScoreFilter] = useState<'all' | 'high' | 'mid' | 'low'>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'overall' | 'experience' | 'skills'>('overall');
  const [sortAsc, setSortAsc] = useState(false);

  // Filter & Sort Logic
  const filteredCandidates = useMemo(() => {
    return candidates
      .filter((c) => {
        // Search
        const query = searchQuery.toLowerCase();
        const matchesQuery = 
          c.name.toLowerCase().includes(query) ||
          c.currentTitle.toLowerCase().includes(query) ||
          c.matchedSkills.some(s => s.toLowerCase().includes(query)) ||
          (c.location && c.location.toLowerCase().includes(query));

        if (!matchesQuery) return false;

        // Score filter
        if (scoreFilter === 'high' && c.overallScore < 85) return false;
        if (scoreFilter === 'mid' && (c.overallScore < 70 || c.overallScore >= 85)) return false;
        if (scoreFilter === 'low' && c.overallScore >= 70) return false;

        // Status filter
        if (statusFilter !== 'all' && (c.status || 'Screened') !== statusFilter) return false;

        return true;
      })
      .sort((a, b) => {
        let diff = 0;
        if (sortBy === 'overall') diff = b.overallScore - a.overallScore;
        else if (sortBy === 'experience') diff = b.yearsOfExperience - a.yearsOfExperience;
        else if (sortBy === 'skills') diff = b.scores.skillsScore - a.scores.skillsScore;

        return sortAsc ? -diff : diff;
      });
  }, [candidates, searchQuery, scoreFilter, statusFilter, sortBy, sortAsc]);

  const allSelected = filteredCandidates.length > 0 && filteredCandidates.every(c => selectedCandidateIds.includes(c.id));

  const handleExportCsv = () => {
    const listToExport = selectedCandidateIds.length > 0
      ? candidates.filter(c => selectedCandidateIds.includes(c.id))
      : filteredCandidates;
    exportBatchRankingCSV(listToExport, selectedJob);
  };

  const getScoreBadge = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 70) return 'text-gray-800';
    return 'text-rose-600';
  };

  const getRecommendationStyle = (rec: string) => {
    if (rec.includes('Strongly')) {
      return 'bg-green-50 text-green-700 border border-green-200';
    }
    if (rec.includes('Recommend') || rec.includes('Screening')) {
      return 'bg-blue-50 text-blue-700 border border-blue-200';
    }
    if (rec.includes('Conditional') || rec.includes('Hold')) {
      return 'bg-amber-50 text-amber-700 border border-amber-200';
    }
    return 'bg-rose-50 text-rose-700 border border-rose-200';
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden space-y-0 text-gray-800">
      
      {/* Top Filter & Action Bar */}
      <div className="p-4 border-b border-gray-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-gray-50/50">
        
        {/* Search & Filters */}
        <div className="flex flex-wrap items-center gap-2.5 flex-1">
          {/* Search Box */}
          <div className="relative min-w-[220px] max-w-xs flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search candidate, skill, title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-lg pl-9 pr-3 py-1.5 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-600 shadow-xs"
            />
          </div>

          {/* Score Range Filter */}
          <select
            value={scoreFilter}
            onChange={(e: any) => setScoreFilter(e.target.value)}
            className="bg-white border border-gray-200 text-gray-700 text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-blue-600 shadow-xs cursor-pointer"
          >
            <option value="all">All Match Scores</option>
            <option value="high">Score &gt; 85% (High Fit)</option>
            <option value="mid">Score 70% - 84%</option>
            <option value="low">Score &lt; 70%</option>
          </select>

          {/* Pipeline Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-white border border-gray-200 text-gray-700 text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-blue-600 shadow-xs cursor-pointer"
          >
            <option value="all">All Pipeline Stages</option>
            <option value="Screened">Screened</option>
            <option value="Shortlisted">Shortlisted</option>
            <option value="Technical Round">Technical Round</option>
            <option value="Manager Round">Manager Round</option>
            <option value="Offer Extended">Offer Extended</option>
            <option value="Rejected">Rejected</option>
          </select>

          {/* Sort Selector */}
          <button
            onClick={() => {
              if (sortBy === 'overall') setSortBy('experience');
              else if (sortBy === 'experience') setSortBy('skills');
              else setSortBy('overall');
            }}
            className="px-2.5 py-1.5 rounded-lg bg-white border border-gray-200 text-xs text-gray-700 hover:text-gray-900 flex items-center gap-1 shadow-xs cursor-pointer"
          >
            <ArrowUpDown className="w-3 h-3 text-gray-400" />
            Sort: <span className="font-semibold text-gray-900 capitalize">{sortBy}</span>
          </button>
        </div>

        {/* Batch Actions & CSV Export */}
        <div className="flex items-center gap-2">
          {selectedCandidateIds.length > 0 ? (
            <>
              <span className="text-xs font-semibold text-blue-600">
                {selectedCandidateIds.length} Selected
              </span>

              {/* Compare Trigger */}
              {selectedCandidateIds.length >= 2 && selectedCandidateIds.length <= 4 && (
                <button
                  onClick={onOpenComparison}
                  className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                >
                  <Scale className="w-3.5 h-3.5" />
                  Compare ({selectedCandidateIds.length})
                </button>
              )}

              {/* Batch Shortlist */}
              <button
                onClick={() => onBatchUpdateStatus(selectedCandidateIds, 'Shortlisted')}
                className="px-2.5 py-1.5 rounded-lg bg-green-50 hover:bg-green-100 text-green-700 border border-green-200 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
              >
                <UserCheck className="w-3.5 h-3.5" />
                Shortlist
              </button>

              {/* Batch Reject */}
              <button
                onClick={() => onBatchUpdateStatus(selectedCandidateIds, 'Rejected')}
                className="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
              >
                <UserX className="w-3.5 h-3.5" />
                Reject
              </button>

              <button
                onClick={onClearSelection}
                className="text-xs text-gray-500 hover:text-gray-900 px-1 cursor-pointer"
              >
                Deselect
              </button>
            </>
          ) : (
            <span className="text-xs text-gray-500">
              Showing {filteredCandidates.length} of {candidates.length} candidates
            </span>
          )}

          {/* Export CSV */}
          <button
            onClick={handleExportCsv}
            className="px-3 py-1.5 rounded-lg bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-gray-500" />
            Export CSV
          </button>
        </div>

      </div>

      {/* Table Container */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          
          {/* Table Header */}
          <thead>
            <tr className="bg-white border-b border-gray-200 text-xs text-gray-500 uppercase font-bold tracking-wider">
              <th className="px-6 py-3.5 w-10 text-center">
                <button
                  onClick={allSelected ? onClearSelection : onSelectAll}
                  className="text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  {allSelected ? (
                    <CheckSquare className="w-4 h-4 text-blue-600" />
                  ) : (
                    <Square className="w-4 h-4" />
                  )}
                </button>
              </th>
              <th className="px-6 py-3.5 w-16 text-center">Rank</th>
              <th className="px-6 py-3.5">Candidate Name & Title</th>
              <th className="px-6 py-3.5">Core Skills Match</th>
              <th className="px-6 py-3.5">AI Recommendation</th>
              <th className="px-6 py-3.5">Pipeline Status</th>
              <th className="px-6 py-3.5 text-right">Match Score</th>
              <th className="px-6 py-3.5 text-right">Action</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-gray-100 bg-white">
            {filteredCandidates.length === 0 ? (
              <tr>
                <td colSpan={8} className="text-center py-12 text-gray-400">
                  <AlertCircle className="w-8 h-8 mx-auto mb-2 opacity-40 text-gray-400" />
                  No candidates match your current filter criteria.
                </td>
              </tr>
            ) : (
              filteredCandidates.map((candidate, index) => {
                const isSelected = selectedCandidateIds.includes(candidate.id);
                const displayCandidateName = blindScreening 
                  ? `Candidate #${index + 1}`
                  : candidate.name;
                const isTopRow = index === 0;

                return (
                  <tr
                    key={candidate.id}
                    className={`transition-colors ${
                      isSelected ? 'bg-blue-50/40' : isTopRow ? 'bg-blue-50/20 hover:bg-blue-50/40' : 'hover:bg-gray-50/80'
                    }`}
                  >
                    {/* Checkbox */}
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => onToggleSelectCandidate(candidate.id)}
                        className="text-gray-400 hover:text-gray-600 cursor-pointer"
                      >
                        {isSelected ? (
                          <CheckSquare className="w-4 h-4 text-blue-600" />
                        ) : (
                          <Square className="w-4 h-4" />
                        )}
                      </button>
                    </td>

                    {/* Rank Badge */}
                    <td className="px-6 py-4 text-center font-mono font-bold">
                      <span className={index === 0 ? 'text-blue-600 font-extrabold' : 'text-gray-400'}>
                        #{String(index + 1).padStart(2, '0')}
                      </span>
                    </td>

                    {/* Candidate Name & Info */}
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-bold text-gray-900 text-sm flex items-center gap-1.5">
                          {displayCandidateName}
                          {blindScreening && (
                            <span className="text-[9px] px-1.5 py-0.2 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 uppercase font-semibold">
                              Blind
                            </span>
                          )}
                        </div>
                        <div className="text-gray-500 text-xs mt-0.5">
                          {candidate.yearsOfExperience}+ Years Exp • {candidate.currentTitle}
                        </div>
                      </div>
                    </td>

                    {/* Key Matched Skills (Pills) */}
                    <td className="px-6 py-4 max-w-xs">
                      <div className="flex flex-wrap gap-1">
                        {candidate.matchedSkills.slice(0, 3).map((skill, i) => (
                          <span
                            key={i}
                            className="bg-gray-100 text-gray-700 text-[10px] px-2 py-0.5 rounded font-medium truncate max-w-[110px]"
                          >
                            {skill}
                          </span>
                        ))}
                        {candidate.matchedSkills.length > 3 && (
                          <span className="bg-gray-50 text-gray-500 text-[10px] px-1.5 py-0.5 rounded border border-gray-200">
                            +{candidate.matchedSkills.length - 3}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* AI Recommendation */}
                    <td className="px-6 py-4">
                      <span className={`inline-block px-2.5 py-0.5 rounded text-[11px] font-semibold ${getRecommendationStyle(candidate.recommendation)}`}>
                        {candidate.recommendation}
                      </span>
                    </td>

                    {/* Pipeline Status Selector */}
                    <td className="px-6 py-4">
                      <select
                        value={candidate.status || 'Screened'}
                        onChange={(e) => onUpdateCandidateStatus(candidate.id, e.target.value as CandidateStatus)}
                        className="bg-white border border-gray-200 text-xs rounded-lg px-2.5 py-1 text-gray-700 focus:outline-none focus:border-blue-600 font-medium shadow-2xs cursor-pointer"
                      >
                        <option value="Screened">Screened</option>
                        <option value="Shortlisted">Shortlisted</option>
                        <option value="Technical Round">Technical Round</option>
                        <option value="Manager Round">Manager Round</option>
                        <option value="Offer Extended">Offer Extended</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>

                    {/* Overall Match Score */}
                    <td className={`px-6 py-4 text-right font-bold text-lg ${getScoreBadge(candidate.overallScore)}`}>
                      {candidate.overallScore}%
                    </td>

                    {/* Action */}
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => onViewCandidate(candidate)}
                        className="px-3 py-1 rounded bg-white hover:bg-gray-100 text-gray-700 border border-gray-200 text-xs font-semibold flex items-center gap-1 ml-auto transition-colors cursor-pointer shadow-2xs"
                      >
                        Scorecard
                        <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                      </button>
                    </td>

                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
};
