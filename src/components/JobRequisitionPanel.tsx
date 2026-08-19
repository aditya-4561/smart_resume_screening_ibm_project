import React, { useState } from 'react';
import { 
  Briefcase, 
  Sliders, 
  ShieldAlert, 
  Plus, 
  X, 
  Building2, 
  MapPin, 
  Clock,
  RotateCcw
} from 'lucide-react';
import { JobRequisition, WeightingMatrix } from '../types';
import { PRESET_JOBS } from '../data/mockDatasets';

interface JobRequisitionPanelProps {
  selectedJob: JobRequisition;
  onSelectJob: (job: JobRequisition) => void;
  onUpdateJob: (updatedJob: JobRequisition) => void;
  onAuditBias: () => void;
  isAuditingBias: boolean;
}

export const JobRequisitionPanel: React.FC<JobRequisitionPanelProps> = ({
  selectedJob,
  onSelectJob,
  onUpdateJob,
  onAuditBias,
  isAuditingBias,
}) => {
  const [newMustSkill, setNewMustSkill] = useState('');
  const [newGoodSkill, setNewGoodSkill] = useState('');
  const [showCustomEditor, setShowCustomEditor] = useState(false);

  const currentWeights = selectedJob.weightingMatrix;
  const totalWeight = Object.values(currentWeights).reduce((a: number, b: number) => a + b, 0);

  const handleWeightChange = (key: keyof WeightingMatrix, value: number) => {
    const updated = {
      ...selectedJob,
      weightingMatrix: {
        ...selectedJob.weightingMatrix,
        [key]: value,
      },
    };
    onUpdateJob(updated);
  };

  const handleAddMustSkill = () => {
    if (!newMustSkill.trim()) return;
    if (selectedJob.mustHaveSkills.includes(newMustSkill.trim())) return;
    onUpdateJob({
      ...selectedJob,
      mustHaveSkills: [...selectedJob.mustHaveSkills, newMustSkill.trim()],
    });
    setNewMustSkill('');
  };

  const handleRemoveMustSkill = (skillToRemove: string) => {
    onUpdateJob({
      ...selectedJob,
      mustHaveSkills: selectedJob.mustHaveSkills.filter(s => s !== skillToRemove),
    });
  };

  const handleAddGoodSkill = () => {
    if (!newGoodSkill.trim()) return;
    if (selectedJob.goodToHaveSkills.includes(newGoodSkill.trim())) return;
    onUpdateJob({
      ...selectedJob,
      goodToHaveSkills: [...selectedJob.goodToHaveSkills, newGoodSkill.trim()],
    });
    setNewGoodSkill('');
  };

  const handleRemoveGoodSkill = (skillToRemove: string) => {
    onUpdateJob({
      ...selectedJob,
      goodToHaveSkills: selectedJob.goodToHaveSkills.filter(s => s !== skillToRemove),
    });
  };

  const handleResetWeights = () => {
    onUpdateJob({
      ...selectedJob,
      weightingMatrix: {
        skills: 40,
        experience: 25,
        education: 15,
        projects: 10,
        softSkills: 10,
      }
    });
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-6 text-gray-800">
      
      {/* Top Header & Role Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-blue-600" />
            <h2 className="text-base font-bold text-gray-900 tracking-tight">
              Active Job Profile & Matching Criteria
            </h2>
          </div>
          <p className="text-xs text-gray-500 mt-0.5">
            Configure matching taxonomy, seniority requirements, and mathematical dimension weights
          </p>
        </div>

        {/* Role Presets Dropdown */}
        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-gray-500 whitespace-nowrap">Preset Role:</label>
          <select
            value={selectedJob.id}
            onChange={(e) => {
              const found = PRESET_JOBS.find(j => j.id === e.target.value);
              if (found) onSelectJob(found);
            }}
            className="bg-white border border-gray-200 text-gray-800 text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-blue-600 max-w-[240px] truncate shadow-2xs cursor-pointer"
          >
            {PRESET_JOBS.map((j) => (
              <option key={j.id} value={j.id}>
                {j.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Role Details Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-bold text-gray-900 tracking-tight">
              {selectedJob.title}
            </h3>
            <span className="text-xs px-2.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 font-semibold">
              {selectedJob.employmentType}
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded bg-gray-100 text-gray-700 border border-gray-200 font-semibold">
              {selectedJob.experienceLevel}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5 text-gray-400" />
              {selectedJob.department}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-gray-400" />
              {selectedJob.location}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-gray-400" />
              Min Experience: {selectedJob.minExperienceYears}+ Years
            </span>
          </div>

          <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed bg-gray-50 p-3 rounded-lg border border-gray-200">
            {selectedJob.description}
          </p>

          <div className="flex items-center gap-3 pt-1">
            <button
              onClick={onAuditBias}
              disabled={isAuditingBias}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200 transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-blue-600" />
              {isAuditingBias ? 'Auditing Inclusivity...' : 'Audit JD Inclusivity (IBM Fairness 360)'}
            </button>
            <button
              onClick={() => setShowCustomEditor(!showCustomEditor)}
              className="text-xs font-medium text-gray-500 hover:text-gray-900 underline cursor-pointer"
            >
              {showCustomEditor ? 'Hide JD Editor' : 'Edit Full Job Description'}
            </button>
          </div>
        </div>

        {/* Weighting Matrix Slider Box */}
        <div className="bg-gray-50 border border-gray-200 p-4 rounded-xl space-y-3.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-blue-600" />
              <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                Scoring Weight Matrix
              </h4>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                totalWeight === 100 
                  ? 'bg-green-50 text-green-700 border border-green-200'
                  : 'bg-rose-50 text-rose-700 border border-rose-200'
              }`}>
                Sum: {totalWeight}%
              </span>
              <button
                onClick={handleResetWeights}
                title="Reset to standard weights"
                className="p-1 text-gray-400 hover:text-gray-700 rounded hover:bg-gray-200 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="space-y-2.5 text-xs">
            <div>
              <div className="flex justify-between text-gray-600 mb-1">
                <span>Technical Skills Match</span>
                <span className="font-bold text-gray-900">{currentWeights.skills}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="70"
                value={currentWeights.skills}
                onChange={(e) => handleWeightChange('skills', Number(e.target.value))}
                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-gray-600 mb-1">
                <span>Experience & Seniority</span>
                <span className="font-bold text-gray-900">{currentWeights.experience}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="60"
                value={currentWeights.experience}
                onChange={(e) => handleWeightChange('experience', Number(e.target.value))}
                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-gray-600 mb-1">
                <span>Education & Credentials</span>
                <span className="font-bold text-gray-900">{currentWeights.education}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="40"
                value={currentWeights.education}
                onChange={(e) => handleWeightChange('education', Number(e.target.value))}
                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-gray-600 mb-1">
                <span>Project Impact & Scale</span>
                <span className="font-bold text-gray-900">{currentWeights.projects}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="40"
                value={currentWeights.projects}
                onChange={(e) => handleWeightChange('projects', Number(e.target.value))}
                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-gray-600 mb-1">
                <span>Soft Skills & Culture</span>
                <span className="font-bold text-gray-900">{currentWeights.softSkills}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="30"
                value={currentWeights.softSkills}
                onChange={(e) => handleWeightChange('softSkills', Number(e.target.value))}
                className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Expanded Custom Editor (Collapsible) */}
      {showCustomEditor && (
        <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-4 animate-in fade-in">
          <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700">
            Edit Requisition Details
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="block text-gray-600 mb-1">Job Title</label>
              <input
                type="text"
                value={selectedJob.title}
                onChange={(e) => onUpdateJob({ ...selectedJob, title: e.target.value })}
                className="w-full bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-gray-900 shadow-2xs focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-600 mb-1">Department</label>
              <input
                type="text"
                value={selectedJob.department}
                onChange={(e) => onUpdateJob({ ...selectedJob, department: e.target.value })}
                className="w-full bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-gray-900 shadow-2xs focus:border-blue-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-gray-600 mb-1">Min Experience (Years)</label>
              <input
                type="number"
                min="0"
                max="20"
                value={selectedJob.minExperienceYears}
                onChange={(e) => onUpdateJob({ ...selectedJob, minExperienceYears: Number(e.target.value) })}
                className="w-full bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-gray-900 shadow-2xs focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs text-gray-600 mb-1">Job Description & Responsibilities</label>
            <textarea
              rows={3}
              value={selectedJob.description}
              onChange={(e) => onUpdateJob({ ...selectedJob, description: e.target.value })}
              className="w-full bg-white border border-gray-200 rounded-lg p-3 text-xs text-gray-900 leading-relaxed focus:outline-none focus:border-blue-600 shadow-2xs"
            />
          </div>
        </div>
      )}

      {/* Skills Manager (Must-Have vs Good-to-Have) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-gray-100">
        
        {/* Must-Have Skills */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              Must-Have Critical Skills ({selectedJob.mustHaveSkills.length})
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 min-h-[42px] p-2 rounded-lg bg-gray-50 border border-gray-200">
            {selectedJob.mustHaveSkills.map((skill, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium bg-white text-gray-800 border border-gray-200 shadow-2xs"
              >
                {skill}
                <button
                  onClick={() => handleRemoveMustSkill(skill)}
                  className="hover:text-rose-600 ml-1 cursor-pointer text-gray-400"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>

          {/* Add Must-Have Skill Input */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Add must-have skill (e.g. PyTorch, Docker)..."
              value={newMustSkill}
              onChange={(e) => setNewMustSkill(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddMustSkill())}
              className="flex-1 bg-white border border-gray-200 text-xs rounded-lg px-3 py-1.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-600 shadow-2xs"
            />
            <button
              onClick={handleAddMustSkill}
              className="px-3 py-1.5 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 text-xs font-semibold flex items-center gap-1 border border-gray-200 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add
            </button>
          </div>
        </div>

        {/* Good-To-Have Skills */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              Good-To-Have Skills ({selectedJob.goodToHaveSkills.length})
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5 min-h-[42px] p-2 rounded-lg bg-gray-50 border border-gray-200">
            {selectedJob.goodToHaveSkills.map((skill, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium bg-white text-gray-800 border border-gray-200 shadow-2xs"
              >
                {skill}
                <button
                  onClick={() => handleRemoveGoodSkill(skill)}
                  className="hover:text-blue-600 ml-1 cursor-pointer text-gray-400"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>

          {/* Add Good-to-Have Skill Input */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Add secondary skill (e.g. Redis, Kafka)..."
              value={newGoodSkill}
              onChange={(e) => setNewGoodSkill(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddGoodSkill())}
              className="flex-1 bg-white border border-gray-200 text-xs rounded-lg px-3 py-1.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-600 shadow-2xs"
            />
            <button
              onClick={handleAddGoodSkill}
              className="px-3 py-1.5 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 text-xs font-semibold flex items-center gap-1 border border-gray-200 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
