import React, { useState, useRef, useEffect } from 'react';
import { Send, StopCircle } from 'lucide-react';

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
  placeholder?: string;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSend, isLoading, placeholder = "Ask Mohan AI anything about coding..." }) => {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  }, [input]);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (input.trim() && !isLoading) {
      onSend(input.trim());
      setInput('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      <form 
        onSubmit={handleSubmit} 
        className={`relative flex items-end gap-2 p-2 bg-white border rounded-3xl shadow-lg transition-all duration-200 ${isLoading ? 'border-indigo-200 shadow-indigo-100' : 'border-slate-200 focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-50'}`}
      >
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          rows={1}
          disabled={isLoading}
          className="w-full py-3 pl-4 pr-12 bg-transparent border-none resize-none focus:ring-0 text-slate-700 placeholder-slate-400 max-h-[150px] overflow-y-auto"
          style={{ minHeight: '48px' }}
        />
        
        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className={`absolute right-3 bottom-2.5 p-2 rounded-full transition-all duration-200 flex items-center justify-center ${
            input.trim() && !isLoading
              ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md transform hover:scale-105'
              : 'bg-slate-100 text-slate-400 cursor-not-allowed'
          }`}
        >
          {isLoading ? (
             <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Send size={20} className={input.trim() ? "ml-0.5" : ""} />
          )}
        </button>
      </form>
      <div className="text-center mt-2">
        <p className="text-xs text-slate-400">
          Mohan AI can make mistakes. Check important info.
        </p>
      </div>
    </div>
  );
};