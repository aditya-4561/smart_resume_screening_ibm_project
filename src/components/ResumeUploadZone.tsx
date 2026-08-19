import React, { useState, useRef } from 'react';
import { 
  UploadCloud, 
  FileText, 
  Sparkles, 
  CheckCircle2, 
  Trash2, 
  FileCode,
  Zap
} from 'lucide-react';

interface UploadedFileItem {
  id: string;
  name: string;
  size: number;
  type: string;
  rawText?: string;
  fileBase64?: string;
  status: 'ready' | 'processing' | 'error';
}

interface ResumeUploadZoneProps {
  onRunScreening: (resumes: any[]) => void;
  isScreening: boolean;
  candidateCount: number;
  onLoadPresetCandidates: () => void;
}

export const ResumeUploadZone: React.FC<ResumeUploadZoneProps> = ({
  onRunScreening,
  isScreening,
  candidateCount,
  onLoadPresetCandidates,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFileItem[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const processFile = async (file: File): Promise<UploadedFileItem> => {
    return new Promise((resolve) => {
      const reader = new FileReader();

      if (file.type.includes('text') || file.name.endsWith('.txt') || file.name.endsWith('.json') || file.name.endsWith('.md')) {
        reader.onload = () => {
          resolve({
            id: `file-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
            name: file.name,
            size: file.size,
            type: file.type || 'text/plain',
            rawText: reader.result as string,
            status: 'ready',
          });
        };
        reader.readAsText(file);
      } else {
        // PDF or binary documents
        reader.onload = () => {
          const base64 = reader.result as string;
          resolve({
            id: `file-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
            name: file.name,
            size: file.size,
            type: file.type || 'application/pdf',
            fileBase64: base64,
            rawText: `Resume filename: ${file.name}. Candidate profile document with skills and professional experience.`,
            status: 'ready',
          });
        };
        reader.readAsDataURL(file);
      }
    });
  };

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const newItems: UploadedFileItem[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const item = await processFile(file);
      newItems.push(item);
    }

    setUploadedFiles(prev => [...prev, ...newItems]);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    await handleFiles(e.dataTransfer.files);
  };

  const handleRemoveFile = (id: string) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== id));
  };

  const handleClearAll = () => {
    setUploadedFiles([]);
  };

  const handleTriggerScreening = () => {
    if (uploadedFiles.length === 0) return;
    const payload = uploadedFiles.map(f => ({
      id: f.id,
      name: f.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '),
      rawText: f.rawText,
      fileBase64: f.fileBase64,
      mimeType: f.type,
      uploadedAt: new Date().toISOString(),
    }));
    onRunScreening(payload);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-4 text-gray-800">
      
      {/* Header & Quick Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <UploadCloud className="w-5 h-5 text-blue-600" />
            <h2 className="text-base font-bold text-gray-900 tracking-tight">
              Multi-Resume Ingestion & Batch Screening
            </h2>
          </div>
          <p className="text-xs text-gray-500 mt-0.5">
            Ingest PDFs, Word documents, JSONs, or plaintext resumes for automated extraction & ranking
          </p>
        </div>

        {/* 1-Click Load IBM Demo Dataset */}
        <button
          onClick={onLoadPresetCandidates}
          className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-gray-50 text-gray-700 border border-gray-200 hover:bg-gray-100 hover:text-gray-900 transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer shadow-xs"
        >
          <Zap className="w-3.5 h-3.5 text-blue-600" />
          Load 8 Sample Resumes
        </button>
      </div>

      {/* Drag & Drop Box */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-2 ${
          isDragging
            ? 'border-blue-600 bg-blue-50/50 scale-[0.99]'
            : 'border-gray-300 bg-gray-50/50 hover:border-gray-400 hover:bg-gray-50'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".pdf,.docx,.doc,.txt,.json,.md"
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
        />
        <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-blue-600 mb-1 shadow-2xs">
          <UploadCloud className="w-5 h-5" />
        </div>
        <p className="text-sm font-semibold text-gray-900">
          Drag & Drop resumes here, or <span className="text-blue-600 underline">browse files</span>
        </p>
        <p className="text-xs text-gray-400">
          Supports PDF, DOCX, TXT, JSON (Batch upload up to 25 resumes simultaneously)
        </p>
      </div>

      {/* Uploaded Files Queue List */}
      {uploadedFiles.length > 0 && (
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-gray-700 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-blue-600" />
              Uploaded Queue ({uploadedFiles.length} files ready)
            </span>
            <button
              onClick={handleClearAll}
              className="text-gray-400 hover:text-rose-600 transition-colors cursor-pointer"
            >
              Clear Queue
            </button>
          </div>

          <div className="max-h-40 overflow-y-auto space-y-1.5 pr-1">
            {uploadedFiles.map((file) => (
              <div
                key={file.id}
                className="flex items-center justify-between p-2.5 rounded-lg bg-gray-50 border border-gray-200 text-xs"
              >
                <div className="flex items-center gap-2 truncate">
                  <FileCode className="w-4 h-4 text-gray-400 shrink-0" />
                  <span className="font-medium text-gray-800 truncate max-w-xs">{file.name}</span>
                  <span className="text-gray-400 text-[10px]">
                    ({(file.size / 1024).toFixed(1)} KB)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-600 font-semibold text-[11px] flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Ready
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveFile(file.id);
                    }}
                    className="p-1 text-gray-400 hover:text-rose-600 rounded cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Screening Trigger Button */}
          <div className="pt-2 flex justify-end">
            <button
              onClick={handleTriggerScreening}
              disabled={isScreening || uploadedFiles.length === 0}
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isScreening ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Processing Resumes with Watson NLP...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Screen & Rank {uploadedFiles.length} Resumes with Gemini AI
                </>
              )}
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
