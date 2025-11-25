import React, { useState, useRef, useEffect } from 'react';
import { Send, User, ArrowLeft, MoreVertical, Phone } from 'lucide-react';
import { Doctor, ChatMessage } from '../types';

interface DoctorChatProps {
  doctor: Doctor;
  onBack: () => void;
}

export const DoctorChat: React.FC<DoctorChatProps> = ({ doctor, onBack }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'model', // Using 'model' to represent doctor for reuse of types
      text: `Hello! I am Dr. ${doctor.name}. How can I assist you today?`,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    // Simulate doctor reply
    setTimeout(() => {
        const replies = [
            "I see. Could you describe your symptoms in more detail?",
            "Have you been taking any medication for this?",
            "I recommend booking a video consultation so I can examine you properly.",
            "Please visit the clinic if the pain persists for more than 24 hours.",
            "Okay, noted."
        ];
        const randomReply = replies[Math.floor(Math.random() * replies.length)];
        
        const docMsg: ChatMessage = {
            id: (Date.now() + 1).toString(),
            role: 'model',
            text: randomReply,
            timestamp: new Date(),
        };
        setMessages((prev) => [...prev, docMsg]);
    }, 2000);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
      
      {/* Header */}
      <div className="bg-white p-4 border-b border-gray-100 flex items-center justify-between shadow-sm z-10">
        <div className="flex items-center space-x-3">
          <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full text-gray-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="relative">
             <img src={doctor.image} alt={doctor.name} className="w-10 h-10 rounded-full object-cover border border-gray-200" />
             <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
          </div>
          <div>
            <h2 className="font-bold text-gray-900 leading-none">Dr. {doctor.name}</h2>
            <p className="text-xs text-primary font-medium mt-1">{doctor.specialty}</p>
          </div>
        </div>
        <div className="flex space-x-2">
            <button className="p-2 hover:bg-gray-100 rounded-full text-gray-500">
                <Phone className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full text-gray-500">
                <MoreVertical className="w-5 h-5" />
            </button>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex items-end max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse space-x-2' : 'space-x-2'}`}>
                {msg.role === 'model' && (
                    <img src={doctor.image} className="w-6 h-6 rounded-full mb-1 object-cover" alt="Doc" />
                )}
                <div
                className={`rounded-2xl px-4 py-3 shadow-sm ${
                    msg.role === 'user'
                    ? 'bg-primary text-white rounded-br-none'
                    : 'bg-white text-gray-800 border border-gray-100 rounded-bl-none'
                }`}
                >
                <p className="text-sm leading-relaxed">{msg.text}</p>
                <p className={`text-[10px] mt-1 ${msg.role === 'user' ? 'text-blue-100 text-right' : 'text-gray-400'}`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
                </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-gray-100">
        <div className="flex items-center space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your message..."
            className="flex-1 px-4 py-3 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 bg-gray-50 focus:bg-white transition-all"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="p-3 bg-primary text-white rounded-full hover:bg-sky-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};