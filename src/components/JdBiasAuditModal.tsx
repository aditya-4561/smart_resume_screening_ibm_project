import React from 'react';
import { 
  ShieldAlert, 
  X, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { BiasAuditResult } from '../types';

interface JdBiasAuditModalProps {
  isOpen: boolean;
  onClose: () => void;
  auditResult: BiasAuditResult | null;
  isLoading: boolean;
  onApplyOptimizedJd: (optimizedText: string) => void;
}

export const JdBiasAuditModal: React.FC<JdBiasAuditModalProps> = ({
  isOpen,
  onClose,
  auditResult,
  isLoading,
  onApplyOptimizedJd,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white border border-gray-200 rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col text-gray-800">
        
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-white">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-50 text-blue-600 border border-blue-200">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900 tracking-tight flex items-center gap-2">
                IBM AI Fairness 360 Job Description Inclusivity Audit
              </h2>
              <p className="text-xs text-gray-500">
                Detects exclusionary language, gendered terminology, and qualification barriers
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

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-gray-800">
          {isLoading ? (
            <div className="py-16 text-center space-y-4">
              <div className="w-10 h-10 border-3 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
              <div className="space-y-1">
                <h3 className="font-bold text-gray-900 text-sm">Auditing Requisition with IBM Fairness 360 Rules...</h3>
                <p className="text-xs text-gray-500">Evaluating tone, gendered bias vectors, and demographic inclusivity</p>
              </div>
            </div>
          ) : auditResult ? (
            <div className="space-y-6">
              
              {/* Score Gauge & Status Banner */}
              <div className="p-4 rounded-xl border border-gray-200 bg-gray-50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-gray-500">
                    Inclusivity & Bias Audit Score
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-3xl font-extrabold ${
                      auditResult.inclusivityScore >= 85 
                        ? 'text-green-600' 
                        : auditResult.inclusivityScore >= 70 
                        ? 'text-blue-600' 
                        : 'text-amber-600'
                    }`}>
                      {auditResult.inclusivityScore} / 100
                    </span>
                    <span className="text-xs px-2.5 py-1 rounded font-semibold bg-white border border-gray-200 text-gray-800 shadow-2xs">
                      {auditResult.biasLevel} Risk
                    </span>
                  </div>
                </div>

                <div className="sm:max-w-xs text-xs text-gray-600 border-t sm:border-t-0 sm:border-l border-gray-200 pt-2 sm:pt-0 sm:pl-4">
                  {auditResult.inclusivityScore >= 85 ? (
                    <span className="text-green-700 font-medium flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                      Job description meets IBM Equal Opportunity benchmark standards.
                    </span>
                  ) : (
                    <span className="text-amber-700 font-medium flex items-center gap-1">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                      Detected exclusionary wording that may discourage diverse talent pools.
                    </span>
                  )}
                </div>
              </div>

              {/* Detected Biases Table */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700">
                  Detected Bias Indicators & Neutral Replacements
                </h3>

                {auditResult.detectedBiases && auditResult.detectedBiases.length > 0 ? (
                  <div className="space-y-2">
                    {auditResult.detectedBiases.map((item, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-lg bg-white border border-gray-200 text-xs space-y-2 shadow-2xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                            Flagged phrase: "{item.phrase}"
                          </span>
                          <span className="text-gray-500 font-medium capitalize">
                            Type: {item.biasType} Bias
                          </span>
                        </div>
                        <p className="text-gray-600">{item.reason}</p>
                        <div className="flex items-center gap-1.5 text-green-700 font-semibold pt-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
                          <span>Recommended Neutral Alternative: "{item.recommendedReplacement}"</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 rounded-lg bg-green-50 border border-green-200 text-xs text-green-800 flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-green-600" />
                    No harmful or gendered bias signals detected in this requisition.
                  </div>
                )}
              </div>

              {/* Actionable Inclusive Recommendations */}
              {auditResult.actionableImprovements && auditResult.actionableImprovements.length > 0 && (
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-2 text-xs">
                  <h4 className="font-bold text-gray-800 uppercase tracking-wider">
                    Diversity & Inclusion Enhancement Recommendations
                  </h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-600">
                    {auditResult.actionableImprovements.map((rec, idx) => (
                      <li key={idx}>{rec}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* AI-Optimized Job Description Preview */}
              {auditResult.optimizedJobDescription && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-blue-600 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      AI-Optimized Inclusive Requisition
                    </h4>
                    <button
                      onClick={() => {
                        onApplyOptimizedJd(auditResult.optimizedJobDescription!);
                        onClose();
                      }}
                      className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs flex items-center gap-1 shadow-sm transition-all cursor-pointer"
                    >
                      <span>Apply to Requisition</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="p-4 rounded-xl bg-white border border-gray-200 text-xs text-gray-800 leading-relaxed font-sans max-h-48 overflow-y-auto whitespace-pre-wrap shadow-2xs">
                    {auditResult.optimizedJobDescription}
                  </div>
                </div>
              )}

            </div>
          ) : (
            <div className="text-center py-10 text-xs text-gray-400">
              No audit report available. Please click "Audit JD Inclusivity" on the requisition.
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-gray-200 bg-gray-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg text-xs font-medium text-gray-700 hover:text-gray-900 bg-white border border-gray-200 transition-colors cursor-pointer shadow-2xs"
          >
            Close Audit
          </button>
        </div>

      </div>
    </div>
  );
};
