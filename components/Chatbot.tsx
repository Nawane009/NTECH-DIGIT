import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, ChevronRight, Minimize2, MoreHorizontal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Message {
  id: number;
  text: string;
  sender: 'bot' | 'user';
  options?: { label: string; action: string }[];
}

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Bonjour 👋 ! Je suis l'assistant virtuel de NTECH DIGIT. Comment puis-je vous aider à propulser votre projet aujourd'hui ?",
      sender: 'bot',
      options: [
        { label: "Découvrir vos services", action: '/services' },
        { label: "Voir les formations", action: '/training' },
        { label: "Demander un devis", action: '/contact' },
        { label: "Laisser un message", action: 'message_mode' }
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setHasUnread(false);
    }
  }, [messages, isOpen]);

  const handleOptionClick = (option: { label: string; action: string }) => {
    // Add user selection as message
    const userMsg: Message = { id: Date.now(), text: option.label, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    // Process action
    setTimeout(() => {
      setIsTyping(false);
      
      if (option.action === 'message_mode') {
        setMessages(prev => [...prev, {
          id: Date.now() + 1,
          text: "Je vous écoute. Écrivez votre message ci-dessous, n'oubliez pas de laisser un contact (email ou téléphone) pour que nous puissions vous répondre.",
          sender: 'bot'
        }]);
      } else if (option.action === 'reset') {
        setMessages(prev => [...prev, {
            id: Date.now() + 1,
            text: "Que souhaitez-vous faire d'autre ?",
            sender: 'bot',
            options: [
                { label: "Découvrir vos services", action: '/services' },
                { label: "Voir les formations", action: '/training' },
                { label: "Demander un devis", action: '/contact' }
            ]
        }]);
      } else {
        setMessages(prev => [...prev, {
          id: Date.now() + 1,
          text: "Excellent choix ! Je vous redirige vers cette page immédiatement.",
          sender: 'bot'
        }]);
        setTimeout(() => {
          navigate(option.action);
          if (window.innerWidth < 768) setIsOpen(false);
        }, 1500);
      }
    }, 1000);
  };

  const handleSendMessage = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg: Message = { id: Date.now(), text: inputValue, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: "C'est noté ! Votre message a été transmis à notre équipe. Un expert NTECH DIGIT vous recontactera très rapidement.",
        sender: 'bot',
        options: [
            { label: "Retour au menu principal", action: 'reset' }
        ]
      }]);
    }, 1500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      
      {/* Chat Window */}
      <div 
        className={`bg-white rounded-2xl shadow-2xl w-full sm:w-96 mb-4 transition-all duration-500 origin-bottom-right overflow-hidden flex flex-col border border-gray-100 ${
          isOpen 
            ? 'opacity-100 scale-100 translate-y-0 max-h-[600px] h-[500px]' 
            : 'opacity-0 scale-95 translate-y-10 max-h-0 h-0 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-brand-blue to-blue-800 p-4 flex items-center justify-between text-white shadow-md">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-blue font-bold text-xl border-2 border-brand-orange">
                N
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-brand-blue rounded-full"></span>
            </div>
            <div>
              <h3 className="font-bold text-sm leading-tight">Assistant NTECH</h3>
              <span className="text-xs text-blue-200">En ligne</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-1 rounded transition-colors">
              <Minimize2 size={18} />
            </button>
          </div>
        </div>

        {/* Messages Body */}
        <div className="flex-1 bg-gray-50 p-4 overflow-y-auto space-y-4">
          <div className="text-center text-xs text-gray-400 my-2">
            Aujourd'hui
          </div>
          
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div 
                className={`max-w-[85%] p-3 rounded-2xl text-sm shadow-sm ${
                  msg.sender === 'user' 
                    ? 'bg-brand-blue text-white rounded-br-none' 
                    : 'bg-white text-gray-800 rounded-bl-none border border-gray-100'
                }`}
              >
                {msg.text}
              </div>
              
              {/* Options Chips */}
              {msg.options && (
                <div className="flex flex-wrap gap-2 mt-3 animate-fade-in-up">
                  {msg.options.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleOptionClick(opt)}
                      className="bg-white text-brand-blue border border-brand-blue/30 hover:bg-brand-blue hover:text-white px-3 py-2 rounded-full text-xs font-medium transition-all duration-300 shadow-sm hover:shadow-md active:scale-95"
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-1 bg-white border border-gray-100 p-3 rounded-2xl rounded-bl-none w-16 shadow-sm">
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Footer */}
        <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-gray-100 flex items-center gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Écrivez votre message..."
            className="flex-1 bg-gray-100 text-gray-800 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50 transition-all"
          />
          <button 
            type="submit" 
            disabled={!inputValue.trim()}
            className={`p-2 rounded-full transition-all duration-300 ${
              inputValue.trim() 
                ? 'bg-brand-orange text-white shadow-md hover:scale-105' 
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            <Send size={18} />
          </button>
        </form>
      </div>

      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`group relative flex items-center justify-center w-16 h-16 rounded-full shadow-lg transition-all duration-300 z-50 ${
          isOpen ? 'bg-gray-800 rotate-90' : 'bg-brand-orange hover:scale-110'
        }`}
      >
        {isOpen ? (
          <X className="text-white" size={28} />
        ) : (
          <>
            <MessageSquare className="text-white" size={28} />
            {hasUnread && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 border-2 border-white"></span>
              </span>
            )}
          </>
        )}
        
        {/* Tooltip text when hovered and closed */}
        {!isOpen && (
          <span className={`absolute right-20 bg-white text-gray-800 px-4 py-2 rounded-lg shadow-lg text-sm font-medium whitespace-nowrap transition-all duration-300 ${
            isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 pointer-events-none'
          }`}>
            Besoin d'aide ? Discutez avec nous !
            <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-3 h-3 bg-white transform rotate-45"></div>
          </span>
        )}
      </button>
    </div>
  );
};

export default Chatbot;