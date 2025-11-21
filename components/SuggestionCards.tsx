import React from 'react';
import { INITIAL_SUGGESTIONS } from '../constants';
import { Suggestion } from '../types';

interface SuggestionCardsProps {
  onSelect: (prompt: string) => void;
}

export const SuggestionCards: React.FC<SuggestionCardsProps> = ({ onSelect }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-4xl mx-auto mt-8 px-4">
      {INITIAL_SUGGESTIONS.map((suggestion, index) => (
        <button
          key={index}
          onClick={() => onSelect(suggestion.prompt)}
          className="flex flex-col items-start p-4 text-left bg-white border border-slate-200 rounded-xl hover:border-indigo-300 hover:bg-indigo-50/30 hover:shadow-md transition-all duration-200 group"
        >
          <span className="text-2xl mb-2 transform group-hover:scale-110 transition-transform duration-200">
            {suggestion.icon}
          </span>
          <span className="font-semibold text-slate-800 text-sm group-hover:text-indigo-700">
            {suggestion.label}
          </span>
          <span className="text-xs text-slate-500 mt-1 line-clamp-2 group-hover:text-slate-600">
            {suggestion.prompt}
          </span>
        </button>
      ))}
    </div>
  );
};