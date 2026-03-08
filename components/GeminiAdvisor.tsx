
import React, { useState, useRef, useEffect } from 'react';
import { getExportAdvice } from '../services/gemini';

const GeminiAdvisor: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<{role: 'user' | 'ai', text: string}[]>([
    {role: 'ai', text: 'Welcome to AfricSource. I can assist with export specifications, logistics inquiries, and quality standards. How can I help?'}
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || isLoading) return;

    const userMsg = query;
    setMessages(prev => [...prev, {role: 'user', text: userMsg}]);
    setQuery('');
    setIsLoading(true);

    const aiResponse = await getExportAdvice(userMsg);
    setMessages(prev => [...prev, {role: 'ai', text: aiResponse || 'Connection issue. Please try again.'}]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[60]">
      {isOpen ? (
        <div className="w-80 md:w-96 bg-white rounded-3xl shadow-hover border border-zinc-100 flex flex-col h-[550px] overflow-hidden animate-in slide-in-from-bottom duration-300">
          <div className="bg-primary p-6 flex justify-between items-center text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <span className="material-icons-round text-white">psychology</span>
              </div>
              <div>
                <div className="font-bold text-sm tracking-tight">AfricSource AI</div>
                <div className="text-[10px] uppercase tracking-widest text-white/60">Export Advisor</div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:rotate-90 transition-transform">
              <span className="material-icons-round text-white/60 hover:text-white">close</span>
            </button>
          </div>

          <div className="flex-grow overflow-y-auto p-6 space-y-6 bg-canvas">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 text-sm leading-relaxed ${
                  m.role === 'user' 
                    ? 'bg-secondary text-white rounded-2xl rounded-tr-none shadow-sm' 
                    : 'bg-white text-zinc-800 rounded-2xl rounded-tl-none border border-zinc-100 shadow-sm'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-zinc-100 flex gap-1">
                  <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full animate-bounce delay-75"></div>
                  <div className="w-1.5 h-1.5 bg-zinc-300 rounded-full animate-bounce delay-150"></div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <form onSubmit={handleSubmit} className="p-4 bg-white border-t border-zinc-100 flex gap-2">
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type your export inquiry..."
              className="flex-grow border-zinc-200 rounded-full py-2.5 px-5 text-sm focus:ring-secondary focus:border-secondary"
            />
            <button type="submit" className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center transition-transform active:scale-90">
              <span className="material-icons-round text-sm">send</span>
            </button>
          </form>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 bg-primary text-white rounded-full shadow-hover flex items-center justify-center hover:scale-110 transition-transform group"
        >
          <span className="material-icons-round text-3xl group-hover:rotate-12 transition-transform">auto_awesome</span>
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-secondary rounded-full animate-ping"></div>
        </button>
      )}
    </div>
  );
};

export default GeminiAdvisor;
