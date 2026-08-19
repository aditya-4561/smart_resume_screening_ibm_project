import React from 'react';
import { ShieldCheck } from 'lucide-react';

interface BlindScreeningBannerProps {
  onDisable: () => void;
}

export const BlindScreeningBanner: React.FC<BlindScreeningBannerProps> = ({ onDisable }) => {
  return (
    <div className="bg-emerald-50 border-b border-emerald-200 px-4 py-2 text-emerald-900 text-xs flex items-center justify-between">
      <div className="flex items-center gap-2 max-w-5xl">
        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
        <div>
          <span className="font-bold text-emerald-800">IBM AI Fairness & Blind Screening Active:</span> Candidate names, gender signals, photos, and personal addresses are anonymized to eliminate cognitive and demographic bias.
        </div>
      </div>
      <button
        onClick={onDisable}
        className="ml-4 text-emerald-700 hover:text-emerald-900 underline font-semibold whitespace-nowrap cursor-pointer text-xs"
      >
        Reveal Demographics
      </button>
    </div>
  );
};
