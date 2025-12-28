
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

const ChatAssistant: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([
    { role: 'assistant', content: "Benvenuti! Je suis l'assistant Casa Italia Consultancy. Comment puis-je vous aider dans votre projet d'études en Italie ou en Chine ?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
            { role: 'user', parts: [{ text: userMessage }] }
        ],
        config: {
          systemInstruction: `Vous êtes l'assistant IA dévoué de Casa Italia Consultancy. Vous devez TOUJOURS répondre.
          Agence située à Dschang, Immeuble Dongo. Spécialiste des bourses en Italie et Chine.
          Vos réponses doivent être utiles, précises et encourager l'utilisateur à contacter l'agence au +237 671 345 646.
          Utilisez un ton amical et pro.`
        }
      });

      const aiText = response.text || "Grazie pour votre message. Je vous suggère de nous contacter directement sur WhatsApp au 671 345 646 pour une réponse instantanée de nos conseillers.";
      setMessages(prev => [...prev, { role: 'assistant', content: aiText }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: "Je m'excuse, je rencontre un petit délai. Veuillez nous appeler au +237 671 345 646 pour une assistance immédiate." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-24 right-8 w-80 md:w-96 h-[500px] bg-white rounded-2xl shadow-2xl z-[60] flex flex-col border border-gray-100 overflow-hidden animate-in slide-in-from-bottom-5">
      <div className="bg-[#003B71] p-4 text-white flex justify-between items-center shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center font-black text-xs">CI</div>
          <div>
            <h3 className="font-bold text-sm tracking-tighter uppercase leading-none">Assistant Casa Italia</h3>
            <span className="text-[10px] opacity-80 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span> Disponible 24/7
            </span>
          </div>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-white/10 rounded transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l18 18" /></svg>
        </button>
      </div>

      <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-gray-50/50">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-2xl text-sm font-medium leading-relaxed ${m.role === 'user' ? 'bg-[#CE2B37] text-white rounded-tr-none shadow-md' : 'bg-white text-[#003B71] shadow-sm rounded-tl-none border border-gray-100'}`}>
              {m.content}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white p-3 rounded-2xl shadow-sm rounded-tl-none border border-gray-100 flex gap-1">
              <div className="w-1.5 h-1.5 bg-red-600 rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-[#003B71] rounded-full animate-bounce delay-75"></div>
              <div className="w-1.5 h-1.5 bg-green-600 rounded-full animate-bounce delay-150"></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-white border-t flex gap-2 shadow-2xl">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Écrivez ici..."
          className="flex-grow bg-gray-50 border-2 border-transparent rounded-xl px-4 py-3 text-sm focus:border-[#CE2B37] outline-none transition-all"
        />
        <button 
          onClick={handleSend}
          disabled={isLoading}
          className="w-12 h-12 bg-[#003B71] text-white rounded-xl flex items-center justify-center hover:bg-[#CE2B37] disabled:opacity-50 transition-all shadow-lg active:scale-95"
        >
          <svg className="w-5 h-5 rotate-90" fill="currentColor" viewBox="0 0 20 20"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" /></svg>
        </button>
      </div>
    </div>
  );
};

export default ChatAssistant;
