import React, { useState, useRef, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { Menu, Bot, User as UserIcon, Sparkles } from 'lucide-react';
import { GenerateContentResponse } from '@google/genai';

import { ChatInput } from './components/ChatInput';
import { MarkdownRenderer } from './components/MarkdownRenderer';
import { SuggestionCards } from './components/SuggestionCards';
import { Sidebar } from './components/Sidebar';
import { sendMessageStream, resetSession } from './services/geminiService';
import { Message, Sender, AppState } from './types';
import { APP_NAME } from './constants';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [appState, setAppState] = useState<AppState>(AppState.Idle);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom whenever messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, appState]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const newUserMessage: Message = {
      id: Date.now().toString(),
      text: text,
      sender: Sender.User,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setAppState(AppState.Loading);

    // Prepare bot message placeholder
    const botMessageId = (Date.now() + 1).toString();
    const initialBotMessage: Message = {
      id: botMessageId,
      text: '',
      sender: Sender.Bot,
      timestamp: new Date(),
    };
    
    setMessages((prev) => [...prev, initialBotMessage]);

    try {
      const stream = await sendMessageStream(text);
      setAppState(AppState.Streaming);

      let accumulatedText = '';
      
      for await (const chunk of stream) {
        const content = chunk as GenerateContentResponse;
        const chunkText = content.text || '';
        accumulatedText += chunkText;

        setMessages((prev) => 
          prev.map((msg) => 
            msg.id === botMessageId 
              ? { ...msg, text: accumulatedText } 
              : msg
          )
        );
      }
      
      setAppState(AppState.Idle);

    } catch (error) {
      console.error("Streaming error:", error);
      setMessages((prev) => 
        prev.map((msg) => 
          msg.id === botMessageId 
            ? { ...msg, text: "I encountered an error while processing your request. Please try again.", isError: true } 
            : msg
        )
      );
      setAppState(AppState.Error);
    }
  };

  const handleNewChat = () => {
    resetSession();
    setMessages([]);
    setAppState(AppState.Idle);
    setIsSidebarOpen(false);
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      <Sidebar 
        onNewChat={handleNewChat} 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
      />

      <main className="flex-1 flex flex-col h-full relative w-full">
        {/* Header */}
        <header className="flex items-center justify-between px-4 py-3 bg-white border-b border-slate-200 md:hidden z-10">
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              <Menu size={24} />
            </button>
            <span className="font-bold text-slate-800">{APP_NAME}</span>
          </div>
        </header>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 scroll-smooth">
          <div className="max-w-4xl mx-auto min-h-full flex flex-col">
            
            {messages.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6 py-10 animate-in fade-in duration-500">
                <div className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-xl shadow-indigo-200 mb-4">
                   <Sparkles className="text-white w-10 h-10" />
                </div>
                <h2 className="text-3xl font-bold text-slate-800">
                  Hello, I'm <span className="text-indigo-600">Mohan AI</span>
                </h2>
                <p className="text-slate-600 max-w-md leading-relaxed">
                  I'm here to help you master AI, Machine Learning, and Coding. 
                  Ask me anything or choose a topic below to get started!
                </p>
                <SuggestionCards onSelect={handleSendMessage} />
              </div>
            ) : (
              <div className="space-y-6 py-6 pb-32">
                {messages.map((msg) => (
                  <div 
                    key={msg.id} 
                    className={`flex gap-4 w-full ${msg.sender === Sender.User ? 'justify-end' : 'justify-start'}`}
                  >
                    {msg.sender === Sender.Bot && (
                      <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1 shadow-md">
                        <Bot size={16} className="text-white" />
                      </div>
                    )}

                    <div 
                      className={`relative max-w-[85%] md:max-w-[75%] rounded-2xl px-5 py-4 shadow-sm text-sm md:text-base leading-relaxed overflow-hidden ${
                        msg.sender === Sender.User 
                          ? 'bg-white border border-slate-200 text-slate-800 rounded-tr-sm' 
                          : msg.isError
                            ? 'bg-red-50 border border-red-100 text-red-800 rounded-tl-sm'
                            : 'bg-white/80 border border-slate-200/60 text-slate-800 rounded-tl-sm backdrop-blur-sm'
                      }`}
                    >
                      {msg.sender === Sender.User ? (
                        <div className="whitespace-pre-wrap">{msg.text}</div>
                      ) : (
                         <MarkdownRenderer content={msg.text} />
                      )}
                    </div>

                    {msg.sender === Sender.User && (
                       <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                         <UserIcon size={16} className="text-slate-500" />
                       </div>
                    )}
                  </div>
                ))}
                
                {appState === AppState.Loading && (
                  <div className="flex gap-4 w-full justify-start animate-pulse">
                    <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1 opacity-50">
                       <Bot size={16} className="text-white" />
                    </div>
                    <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-sm px-6 py-4 flex items-center gap-1 shadow-sm">
                      <div className="w-2 h-2 bg-slate-400 rounded-full typing-dot"></div>
                      <div className="w-2 h-2 bg-slate-400 rounded-full typing-dot"></div>
                      <div className="w-2 h-2 bg-slate-400 rounded-full typing-dot"></div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>
        </div>

        {/* Input Area */}
        <div className="sticky bottom-0 bg-gradient-to-t from-slate-50 via-slate-50 to-transparent pt-10 pb-6 px-4 z-20">
          <ChatInput 
            onSend={handleSendMessage} 
            isLoading={appState === AppState.Loading || appState === AppState.Streaming} 
          />
        </div>
      </main>
    </div>
  );
};

export default App;