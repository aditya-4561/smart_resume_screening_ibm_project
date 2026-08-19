import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  X, 
  ArrowRight
} from 'lucide-react';
import { Candidate, JobRequisition, RecruiterChatMessage } from '../types';
import { queryRecruiterCopilotApi } from '../services/api';

interface RecruiterCopilotChatProps {
  isOpen: boolean;
  onClose: () => void;
  job: JobRequisition;
  candidates: Candidate[];
  onViewCandidate: (c: Candidate) => void;
}

export const RecruiterCopilotChat: React.FC<RecruiterCopilotChatProps> = ({
  isOpen,
  onClose,
  job,
  candidates,
  onViewCandidate,
}) => {
  const [messages, setMessages] = useState<RecruiterChatMessage[]>([
    {
      id: 'init-msg',
      sender: 'assistant',
      text: `Hello! I am your **IBM Talent Copilot**. I have analyzed **${candidates.length} candidate profiles** against the **${job.title}** profile.\n\nHow can I assist your screening decisions today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      suggestedActions: [
        'Who is the top candidate and why?',
        'Show candidates with 4+ years of experience',
        'Draft an interview invitation email for the highest scorer',
        'Compare top candidates for key skill gaps'
      ]
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim() || isLoading) return;

    const userMsg: RecruiterChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsLoading(true);

    try {
      const reply = await queryRecruiterCopilotApi(text, job, candidates, messages);
      const assistantMsg: RecruiterChatMessage = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: reply.answer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        highlightedCandidateIds: reply.highlightedCandidateIds,
        suggestedActions: reply.suggestedActions,
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      const errorMsg: RecruiterChatMessage = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: 'I apologize, but I encountered an issue analyzing your query. Please try again.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-96 bg-white border-l border-gray-200 shadow-2xl flex flex-col animate-in slide-in-from-right duration-200 text-gray-800">
      
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-white">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded bg-blue-600 text-white flex items-center justify-center font-bold">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900 tracking-tight">
              IBM Talent Copilot
            </h3>
            <p className="text-[10px] text-gray-500">
              Query candidate pool with natural language
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 text-gray-400 hover:text-gray-700 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs bg-gray-50/50">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[88%] rounded-xl p-3 space-y-2 ${
                msg.sender === 'user'
                  ? 'bg-blue-600 text-white rounded-tr-none shadow-xs'
                  : 'bg-white text-gray-800 rounded-tl-none border border-gray-200 shadow-xs'
              }`}
            >
              <div className="leading-relaxed whitespace-pre-wrap">
                {msg.text}
              </div>

              {/* Suggested Actions if any */}
              {msg.suggestedActions && msg.suggestedActions.length > 0 && (
                <div className="pt-2 border-t border-gray-100 space-y-1.5">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                    Suggested Inquiries:
                  </span>
                  <div className="flex flex-col gap-1">
                    {msg.suggestedActions.map((action, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSendMessage(action)}
                        className="text-left text-[11px] px-2 py-1 rounded bg-gray-50 hover:bg-gray-100 text-blue-600 border border-gray-200 transition-all flex items-center justify-between group cursor-pointer"
                      >
                        <span>{action}</span>
                        <ArrowRight className="w-3 h-3 text-gray-400 group-hover:text-blue-600 shrink-0 ml-1" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <span className="text-[9px] text-gray-400 mt-1 px-1">
              {msg.timestamp}
            </span>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-2 text-gray-500 text-xs py-2 bg-white p-3 rounded-lg border border-gray-200 shadow-xs">
            <div className="w-3.5 h-3.5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
            <span>Talent Copilot is analyzing candidate data...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Inquiries Footer */}
      <div className="p-3 border-t border-gray-200 bg-white space-y-2">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            placeholder="Ask anything about candidate pool..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-600 shadow-2xs"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isLoading}
            className="p-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50 transition-colors cursor-pointer shadow-xs"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

    </div>
  );
};
