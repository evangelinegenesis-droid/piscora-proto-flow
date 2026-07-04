import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mic, Image as ImageIcon, Send, ChevronLeft, Bot, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const SmartAssistant = () => {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Hello! I'm your Piscora Smart Assistant. How can I help with your fish farm today?" }
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput("");

    // Simulate AI response
    setTimeout(() => {
      let aiResponse = "I'm analyzing that for you. Based on standard aquaculture practices, it seems you should check the water pH levels first.";
      
      if (input.toLowerCase().includes("mortality") || input.toLowerCase().includes("dying")) {
        aiResponse = "I'm sorry to hear about the mortality. Please check if there are white spots on their scales or if they are gasping for air at the surface. This could indicate Ich or low oxygen.";
      } else if (input.toLowerCase().includes("feed") || input.toLowerCase().includes("calculate")) {
        aiResponse = "I can help you with feeding! You can also use our Feed Calculator tool for precise measurements based on your stock's average weight.";
      }

      setMessages(prev => [...prev, { role: 'assistant', text: aiResponse }]);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Header */}
      <div className="p-4 pt-10 border-b border-slate-100 flex items-center bg-white sticky top-0 z-10">
        <Link to="/dashboard" className="p-2 mr-2 text-slate-600">
          <ChevronLeft size={24} />
        </Link>
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
            <Bot size={24} />
          </div>
          <div>
            <h2 className="font-bold text-slate-900 leading-tight">Smart Assistant</h2>
            <div className="flex items-center space-x-1">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Online</span>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/30"
      >
        {messages.map((msg, i) => (
          <div 
            key={i} 
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex items-start max-w-[85%] space-x-2 ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-1 ${
                msg.role === 'user' ? 'bg-primary text-white' : 'bg-slate-200 text-slate-600'
              }`}>
                {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
              </div>
              <div className={`p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${
                msg.role === 'user' 
                ? 'bg-primary text-white rounded-tr-none' 
                : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'
              }`}>
                {msg.text}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="p-4 pb-10 border-t border-slate-100 bg-white">
        <div className="flex items-center space-x-2 bg-slate-50 rounded-2xl p-2 pl-4 border border-slate-200">
          <input 
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2"
            placeholder="Ask anything about your farm..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <div className="flex items-center space-x-1">
            <button className="p-2 text-slate-400 hover:text-primary transition-colors">
              <Mic size={20} />
            </button>
            <button className="p-2 text-slate-400 hover:text-primary transition-colors">
              <ImageIcon size={20} />
            </button>
            <button 
              onClick={handleSend}
              className="p-2 bg-primary text-white rounded-xl shadow-md hover:bg-primary/90 transition-transform active:scale-95"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmartAssistant;
