import React from 'react';
import { APP_NAME, CREATOR_NAME } from '../constants';
import { PlusCircle, MessageSquare, Github, Linkedin, BrainCircuit } from 'lucide-react';

interface SidebarProps {
  onNewChat: () => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onNewChat, isOpen, onClose }) => {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside 
        className={`fixed md:static inset-y-0 left-0 z-50 w-72 bg-slate-900 text-slate-300 flex flex-col transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3 text-white mb-6">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-900/50">
              <BrainCircuit size={24} />
            </div>
            <div>
              <h1 className="font-bold text-lg tracking-tight">{APP_NAME}</h1>
              <p className="text-xs text-slate-400 font-medium">by {CREATOR_NAME}</p>
            </div>
          </div>

          <button
            onClick={() => {
              onNewChat();
              if (window.innerWidth < 768) onClose();
            }}
            className="w-full flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3 rounded-lg transition-colors duration-200 font-medium text-sm shadow-lg shadow-indigo-900/20"
          >
            <PlusCircle size={18} />
            <span>New Chat</span>
          </button>
        </div>

        {/* Navigation / Links */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          <div className="px-3 py-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
            About
          </div>
          <div className="p-3 rounded-lg bg-slate-800/50 border border-slate-800 text-sm leading-relaxed">
            Mohan AI is designed to simplify Artificial Intelligence and Programming. Ask me about ML algorithms, Python syntax, or Data Science careers!
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/30">
           <div className="flex items-center justify-between px-2">
              <span className="text-xs text-slate-500">© 2024 Mohan Domale</span>
              <div className="flex gap-3">
                <a href="#" className="text-slate-400 hover:text-white transition-colors"><Github size={16} /></a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin size={16} /></a>
              </div>
           </div>
        </div>
      </aside>
    </>
  );
};