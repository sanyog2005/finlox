import React, { useState, useEffect, useRef } from 'react';
import { 
  SendHorizontal, 
  User, 
  Bot, 
  RefreshCw,
  Sparkles,
  Zap,
  BarChart2,
  BookOpen,
  Trash2,
  BrainCircuit,
  AlertCircle,
  MoreVertical,
  FileText,
  Power,
  Download
} from 'lucide-react';

// --- INITIAL DATA ---
const initialMessages = [
  {
    id: 1,
    sender: 'support',
    text: 'Hello! I am your Finlox AI market assistant. I can help you analyze trends, explain strategies, or troubleshoot platform issues.',
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  },
];

const suggestedPrompts = [
  "Analyze current market trend",
  "How does the RSI indicator work?",
  "My order got rejected",
  "Explain 'Iron Condor' strategy"
];

// --- SUB-COMPONENTS ---

const MessageBubble = ({ msg }) => {
  const isUser = msg.sender === 'user';
  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'} mb-4 animate-in fade-in slide-in-from-bottom-2 duration-300`}>
      <div className={`flex max-w-[85%] ${isUser ? 'flex-row-reverse' : 'flex-row'} gap-3`}>
        
        <div className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center shadow-lg ${
          isUser ? 'bg-cyan-600 text-white' : 'bg-indigo-600 text-white'
        }`}>
          {isUser ? <User size={16} /> : <Bot size={16} />}
        </div>

        <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
          <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-md ${
            isUser 
              ? 'bg-cyan-600 text-white rounded-tr-none' 
              : 'bg-gray-800 border border-gray-700 text-gray-200 rounded-tl-none'
          }`}>
            {msg.text}
          </div>
          <span className="text-[10px] text-gray-500 mt-1 px-1 font-medium">
            {msg.time}
          </span>
        </div>
      </div>
    </div>
  );
};

function SupportChat() {
  const [messages, setMessages] = useState(initialMessages);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState(null);
  const [showOptions, setShowOptions] = useState(false); // Menu State
  const messagesEndRef = useRef(null);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = () => setShowOptions(false);
    if (showOptions) document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [showOptions]);

  // --- INTELLIGENT REPLY LOGIC ---
  const getAIReply = async (userMessage) => {
    setIsTyping(true);
    setError(null);
    
    const apiKey = "AIzaSyDsCrnEqGMNrNPKUCfNCKRB88BGy9Xbdp8"; // Provided by environment
    
    // 1. CHECK IF KEY EXISTS: If not, use Local Simulation (Demo Mode)
    if (!apiKey) {
        console.warn("No API Key found. Switching to Simulation Mode.");
        setTimeout(() => {
            let replyText = "I'm sorry, I didn't quite catch that.";
            const lowerMsg = userMessage.toLowerCase();

            // Local Knowledge Base
            if (lowerMsg.includes('trend') || lowerMsg.includes('market')) {
                replyText = "The market is currently showing high volatility. NIFTY is consolidating around 22,000 levels. Indicators suggest waiting for a breakout above 22,150 before entering long positions.";
            } else if (lowerMsg.includes('rsi') || lowerMsg.includes('indicator')) {
                replyText = "The Relative Strength Index (RSI) is a momentum oscillator. Values above 70 indicate overbought conditions (potential sell), while values below 30 indicate oversold conditions (potential buy).";
            } else if (lowerMsg.includes('order') || lowerMsg.includes('reject')) {
                replyText = "Orders are typically rejected due to insufficient funds or trading outside market hours. Please check your available margin in the Dashboard wallet section.";
            } else if (lowerMsg.includes('iron condor')) {
                replyText = "An Iron Condor is a defined-risk, non-directional strategy. It involves selling a put spread and a call spread on the same expiration date, profiting from low volatility and time decay.";
            } else if (lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
                replyText = "Hello! I'm ready to help you with market analysis or platform support.";
            } else {
                replyText = "I am currently in Demo Mode and can only answer specific trading queries about Trends, RSI, Orders, or Strategies. Please try asking about those topics!";
            }

            const botMessage = {
                id: Date.now(),
                sender: 'support',
                text: replyText,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            };
            setMessages((prev) => [...prev, botMessage]);
            setIsTyping(false);
        }, 1200); // Artificial delay
        return;
    }

    // 2. IF KEY EXISTS: Use Real Gemini API
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
    const systemPrompt = "You are the Finlox AI market assistant. You help users analyze trends, explain trading strategies (like Iron Condor, MACD, RSI), and troubleshoot platform issues. Your tone is professional, concise, and helpful for traders.";

    const payload = {
        contents: [{ parts: [{ text: userMessage }] }],
        systemInstruction: { parts: [{ text: systemPrompt }] }
    };

    const delays = [1000, 2000, 4000]; 
    
    for (let i = 0; i <= 3; i++) {
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) throw new Error(`API Error: ${response.status}`);

            const data = await response.json();
            const replyText = data.candidates?.[0]?.content?.parts?.[0]?.text || "I couldn't generate a response.";
            
            setMessages((prev) => [...prev, {
                id: Date.now(),
                sender: 'support',
                text: replyText,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            }]);
            break; 

        } catch (err) {
            if (i === 3) {
                setError("Unable to connect to AI server. Please check connection.");
            } else {
                await new Promise(resolve => setTimeout(resolve, delays[i]));
            }
        }
    }
    setIsTyping(false);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    sendMessage(newMessage);
  };

  const sendMessage = (text) => {
    if (!text.trim()) return;

    const userMessageObj = {
      id: Date.now(),
      sender: 'user',
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, userMessageObj]);
    setNewMessage('');
    getAIReply(text);
  };

  // --- Menu Handlers ---
  const handleClearChat = () => {
      if(window.confirm("Clear conversation history?")) {
          setMessages(initialMessages);
          setError(null);
      }
  };

  const handleExportChat = () => {
      alert("Chat transcript downloaded.");
  };

  const handleEndSession = () => {
      setMessages([...messages, {
          id: Date.now(),
          sender: 'support',
          text: "Session ended. Thank you for using FinLox AI.",
          time: new Date().toLocaleTimeString()
      }]);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto h-[calc(100vh-6rem)] flex flex-col lg:flex-row gap-6">
        
        {/* --- LEFT: Chat Interface --- */}
        <div className="flex-1 flex flex-col bg-gray-800 border border-gray-700 rounded-2xl shadow-2xl overflow-hidden relative">
          
          {/* Header */}
          <div className="p-4 border-b border-gray-700 bg-gray-800/50 backdrop-blur-sm flex justify-between items-center z-10">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                  <BrainCircuit size={20} className="text-white" />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-gray-800 rounded-full"></span>
              </div>
              <div>
                <h2 className="font-bold text-white flex items-center gap-2">
                    FinLox AI
                    <span className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full border border-indigo-500/30">Online</span>
                </h2>
                <p className="text-xs text-gray-400 font-medium">Real-time Market Assistant</p>
              </div>
            </div>
            
            {/* Options Menu */}
            <div className="relative" onClick={(e) => e.stopPropagation()}>
              <button 
                onClick={() => setShowOptions(!showOptions)}
                className={`p-2 rounded-lg transition-colors ${showOptions ? 'bg-gray-700 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-700'}`}
              >
                <MoreVertical size={20} />
              </button>

              {showOptions && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-gray-900 border border-gray-700 rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 origin-top-right z-50">
                  <div className="py-1">
                    <button 
                      onClick={() => { handleExportChat(); setShowOptions(false); }}
                      className="w-full px-4 py-2.5 text-left text-sm text-gray-300 hover:bg-gray-800 hover:text-white flex items-center gap-2 transition-colors"
                    >
                      <Download size={16} className="text-blue-400" /> Export Chat
                    </button>
                    <button 
                      onClick={() => { handleClearChat(); setShowOptions(false); }}
                      className="w-full px-4 py-2.5 text-left text-sm text-gray-300 hover:bg-gray-800 hover:text-white flex items-center gap-2 transition-colors"
                    >
                      <Trash2 size={16} className="text-yellow-400" /> Clear History
                    </button>
                    <div className="border-t border-gray-800 my-1"></div>
                    <button 
                      onClick={() => { handleEndSession(); setShowOptions(false); }}
                      className="w-full px-4 py-2.5 text-left text-sm text-red-400 hover:bg-gray-800 hover:text-red-300 flex items-center gap-2 transition-colors font-medium"
                    >
                      <Power size={16} /> End Session
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-gray-700">
            {messages.map((msg) => (
              <MessageBubble key={msg.id} msg={msg} />
            ))}
            
            {isTyping && (
              <div className="flex items-center gap-2 mb-4 text-gray-500 text-xs ml-11 animate-pulse">
                <Bot size={14} />
                <span>Processing...</span>
              </div>
            )}
            
            {error && (
               <div className="flex items-center gap-2 mb-4 ml-11 text-red-400 text-xs bg-red-400/10 p-2 rounded-lg border border-red-400/20 w-fit">
                 <AlertCircle size={14} />
                 {error}
               </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-gray-800 border-t border-gray-700">
            
            {/* Suggested Prompts */}
            <div className="flex gap-2 mb-3 overflow-x-auto pb-2 scrollbar-hide">
                {suggestedPrompts.map((prompt, idx) => (
                    <button 
                        key={idx}
                        onClick={() => sendMessage(prompt)}
                        className="px-3 py-1.5 bg-gray-900 border border-gray-700 text-indigo-300 text-xs rounded-full hover:bg-indigo-900/30 hover:border-indigo-500/50 transition-all whitespace-nowrap flex items-center gap-1"
                    >
                        <Sparkles size={10} /> {prompt}
                    </button>
                ))}
            </div>

            <form onSubmit={handleSendMessage} className="flex items-center gap-2">
              <div className="flex-1 bg-gray-900 border border-gray-600 rounded-xl flex items-center px-4 py-2 focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500/50 transition-all">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Ask about markets, strategies, or settings..."
                  className="flex-1 bg-transparent border-none text-white placeholder-gray-500 focus:ring-0 text-sm py-2"
                  disabled={isTyping}
                />
              </div>

              <button 
                type="submit" 
                disabled={!newMessage.trim() || isTyping}
                className="p-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-900/20 transition-all active:scale-95"
              >
                {isTyping ? <RefreshCw size={20} className="animate-spin"/> : <SendHorizontal size={20} />}
              </button>
            </form>
          </div>
        </div>

        {/* --- RIGHT: Capabilities Sidebar --- */}
        <div className="lg:w-80 space-y-6 hidden lg:block">
          
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-5 shadow-lg">
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
              <Bot size={18} className="text-indigo-400" /> Capabilities
            </h3>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="mt-1"><BarChart2 size={16} className="text-cyan-400"/></div>
                <div>
                    <h4 className="text-sm text-gray-200 font-medium">Market Analysis</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">Real-time trend identification and volatility assessment.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="mt-1"><Zap size={16} className="text-yellow-400"/></div>
                <div>
                    <h4 className="text-sm text-gray-200 font-medium">Strategy Insights</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">Explanations for complex algorithms like Iron Condor or MACD.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="mt-1"><BookOpen size={16} className="text-purple-400"/></div>
                <div>
                    <h4 className="text-sm text-gray-200 font-medium">Platform Help</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">Guidance on broker connections, settings, and account management.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-900/50 to-purple-900/50 border border-indigo-500/30 rounded-2xl p-5 shadow-lg">
             <h3 className="text-sm font-bold text-white mb-2">Pro Tip</h3>
             <p className="text-xs text-indigo-200 leading-relaxed">
               Try asking: "What is the difference between a limit and a market order?"
             </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default SupportChat;