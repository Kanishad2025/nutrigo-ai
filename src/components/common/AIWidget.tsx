import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, RotateCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import { type ChatMessage, generateAIResponse, loadChatHistory, saveMessageToHistory } from '../../services/chatService';

const AIWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const hasInitialized = useRef(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    const fetchHistory = async () => {
      if (user && isOpen && !hasInitialized.current) {
        setLoadingHistory(true);
        const history = await loadChatHistory(user.uid);
        if (history.length > 0) {
          setMessages(history);
        } else {
          // Default welcome message
          const welcomeMsg: ChatMessage = {
            id: 'welcome',
            sender: 'ai',
            text: "Hi! I'm Nutri AI. How can I help you reach your health goals today?",
            timestamp: new Date()
          };
          setMessages([welcomeMsg]);
        }
        hasInitialized.current = true;
        setLoadingHistory(false);
      } else if (!user && isOpen && !hasInitialized.current) {
        setMessages([{
          id: 'welcome',
          sender: 'ai',
          text: "Hi! I'm Nutri AI. Log in to save our chat history and get personalized advice!",
          timestamp: new Date()
        }]);
        hasInitialized.current = true;
      }
    };
    fetchHistory();
  }, [user, isOpen]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userText = inputValue;
    setInputValue('');
    
    const userMsg: ChatMessage = { 
      id: Date.now().toString(), 
      sender: 'user', 
      text: userText,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    if (user) {
      await saveMessageToHistory(user.uid, { sender: 'user', text: userText });
    }

    try {
      const responseText = await generateAIResponse(messages, userText);
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: responseText,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, aiMsg]);
      
      if (user) {
        await saveMessageToHistory(user.uid, { sender: 'ai', text: responseText });
      }
    } catch (error: any) {
      const errorMsg: ChatMessage = {
        id: (Date.now() + 2).toString(),
        sender: 'ai',
        text: error.message || "I'm sorry, I encountered an error connecting to the AI.",
        timestamp: new Date(),
        error: true
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleRetry = async () => {
    // Remove the last error message and the last user message, then resend
    const newMessages = [...messages];
    const lastError = newMessages.pop();
    if (lastError?.error) {
      const lastUser = newMessages.pop();
      if (lastUser && lastUser.sender === 'user') {
        setMessages(newMessages);
        setInputValue(lastUser.text);
        // We set input value so user can just hit send again
      }
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="absolute bottom-20 right-0 w-80 md:w-96 glassmorphism rounded-2xl overflow-hidden flex flex-col border border-white/10 shadow-2xl shadow-primary/20"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary/20 to-secondary/20 p-4 border-b border-white/10 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-black/50 border border-primary/50 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-primary/20 animate-pulse"></div>
                  <Bot size={20} className="text-primary relative z-10" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Nutri AI</h3>
                  <p className="text-xs text-primary flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                    Online
                  </p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
                <X size={20} />
              </button>
            </div>
            
            {/* Body */}
            <div className="h-[28rem] p-4 overflow-y-auto flex flex-col gap-4 bg-black/40 custom-scrollbar">
              {loadingHistory ? (
                <div className="flex justify-center items-center h-full text-gray-400 text-sm">
                  Loading history...
                </div>
              ) : (
                <>
                  {messages.map((msg) => (
                    <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                      <div className={`p-3 rounded-2xl text-sm max-w-[90%] ${
                        msg.sender === 'user' 
                          ? 'bg-primary text-black rounded-tr-none font-medium' 
                          : msg.error 
                            ? 'bg-red-500/20 text-red-200 rounded-tl-none border border-red-500/50'
                            : 'bg-white/10 text-white rounded-tl-none border border-white/5'
                      }`}>
                        {msg.text}
                      </div>
                      <span className="text-[10px] text-gray-500 mt-1 px-1">{formatTime(msg.timestamp)}</span>
                      
                      {msg.error && (
                        <button 
                          onClick={handleRetry}
                          className="mt-2 text-xs flex items-center gap-1 bg-white/5 text-gray-300 border border-white/10 px-3 py-1.5 rounded-lg hover:bg-white/10 transition-colors"
                        >
                          <RotateCcw size={12} /> Retry
                        </button>
                      )}
                    </div>
                  ))}
                  
                  {isTyping && (
                    <div className="self-start bg-white/5 border border-white/5 p-4 rounded-2xl rounded-tl-none flex items-center gap-2">
                      <span className="w-2 h-2 bg-primary rounded-full animate-bounce"></span>
                      <span className="w-2 h-2 bg-primary rounded-full animate-bounce delay-100"></span>
                      <span className="w-2 h-2 bg-primary rounded-full animate-bounce delay-200"></span>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </>
              )}
            </div>
            
            {/* Input */}
            <div className="p-4 border-t border-white/10 bg-black/60 flex items-center gap-2">
              <input 
                type="text" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask anything..." 
                disabled={isTyping || loadingHistory}
                className="flex-grow bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-primary/50 text-white disabled:opacity-50"
              />
              <button 
                onClick={handleSend} 
                disabled={isTyping || loadingHistory || !inputValue.trim()}
                className="w-10 h-10 shrink-0 rounded-full bg-primary flex items-center justify-center text-black hover:bg-emerald-400 transition-colors disabled:opacity-50 disabled:hover:bg-primary"
              >
                <Send size={18} className="ml-1" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-black shadow-[0_0_20px_rgba(16,185,129,0.3)] relative"
      >
        <Bot size={28} />
        {!isOpen && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-accent"></span>
          </span>
        )}
      </motion.button>
    </div>
  );
};

export default AIWidget;
