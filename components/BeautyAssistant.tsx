
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';

export const BeautyAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'bot', text: string}[]>([]);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTo({
        top: chatRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [chatHistory, loading]);

  const handleConsult = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    const userText = query;
    setChatHistory(prev => [...prev, { role: 'user', text: userText }]);
    setQuery('');
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userText,
        config: {
          systemInstruction: 'You are Velora Concierge, the digital ambassador for Saloon Velora. You are sophisticated, poetic yet concise, and deeply knowledgeable about luxury beauty. You speak like a high-end salon manager. Always maintain an atmosphere of quiet luxury. If a user asks for services, recommend our signature rituals like the Diamond Glow Facial or Silk Protein Therapy.'
        }
      });

      const botText = response.text || "I apologize, my insights are momentarily clouded. May I offer you a personal consultation at our boutique instead?";
      setChatHistory(prev => [...prev, { role: 'bot', text: botText }]);
    } catch (err) {
      setChatHistory(prev => [...prev, { role: 'bot', text: "Forgive me, darling. A technical elegance issue has occurred. Please contact our human concierge." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-10 right-10 z-[100]">
      {isOpen ? (
        <div className="bg-white w-[380px] h-[600px] rounded-[3rem] shadow-[0_40px_100px_rgba(0,0,0,0.15)] flex flex-col border border-rose-100 overflow-hidden animate-luxury">
          {/* Concierge Header */}
          <div className="bg-slate-900 p-8 text-white relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-14 h-14 bg-rose-900 rounded-2xl flex items-center justify-center border border-rose-500/30 font-bold shadow-xl">V</div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-slate-900 rounded-full"></div>
              </div>
              <div>
                <h4 className="text-xl font-bold tracking-tight">Velora Concierge</h4>
                <p className="text-[9px] text-rose-300 uppercase tracking-[0.3em] mt-1 font-bold">Luxury AI Assistant</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="absolute top-8 right-8 text-slate-400 hover:text-white transition-colors">
              <i className="fas fa-times text-lg"></i>
            </button>
          </div>

          {/* Chat Messages */}
          <div ref={chatRef} className="flex-1 p-8 overflow-y-auto space-y-6 scrollbar-hide bg-[#FCFBFB]">
            {chatHistory.length === 0 && (
              <div className="text-center py-10">
                <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className="fas fa-comment-sparkles text-2xl text-rose-300"></i>
                </div>
                <h5 className="font-serif italic text-slate-400 mb-2 text-lg">Greetings, Darling.</h5>
                <p className="text-xs text-slate-400 font-light leading-relaxed">
                  How may I assist in your journey towards aesthetic perfection today?
                </p>
              </div>
            )}
            {chatHistory.map((chat, idx) => (
              <div key={idx} className={`flex ${chat.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[90%] p-5 rounded-[2rem] text-sm leading-relaxed shadow-sm ${chat.role === 'user' ? 'bg-slate-900 text-white rounded-tr-none' : 'bg-white text-slate-600 rounded-tl-none border border-rose-50'}`}>
                  {chat.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-rose-50/50 p-5 rounded-[2rem] rounded-tl-none border border-rose-100/50">
                  <div className="flex space-x-1.5">
                    <div className="w-1.5 h-1.5 bg-rose-300 rounded-full animate-pulse"></div>
                    <div className="w-1.5 h-1.5 bg-rose-300 rounded-full animate-pulse delay-75"></div>
                    <div className="w-1.5 h-1.5 bg-rose-300 rounded-full animate-pulse delay-150"></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <form onSubmit={handleConsult} className="p-6 bg-white border-t border-slate-50 flex items-center space-x-3">
            <input 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Your inquiry..."
              className="flex-1 bg-slate-50 border-none rounded-2xl px-6 py-4 text-sm focus:ring-1 focus:ring-rose-500 outline-none placeholder:italic"
            />
            <button type="submit" className="bg-slate-900 text-white w-14 h-14 rounded-2xl flex items-center justify-center hover:bg-rose-900 transition-all shadow-xl group">
              <i className="fas fa-paper-plane group-hover:-rotate-45 transition-transform"></i>
            </button>
          </form>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="relative w-20 h-20 bg-slate-900 text-white rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex items-center justify-center hover:scale-105 transition-all duration-500 group"
        >
          <div className="absolute inset-0 bg-rose-500 rounded-[2rem] scale-90 opacity-0 group-hover:opacity-10 transition-opacity"></div>
          <i className="fas fa-comment-dots text-3xl"></i>
          <span className="absolute -top-2 -right-2 w-6 h-6 bg-rose-500 rounded-full border-4 border-white flex items-center justify-center text-[10px] font-bold animate-bounce">1</span>
        </button>
      )}
    </div>
  );
};
