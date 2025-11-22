import React, { useState, useEffect, useRef } from 'react';
import { 
  SendHorizontal, 
  User, 
  Headset, 
  MessageSquare, 
  HelpCircle, 
  Phone, 
  Mail, 
  ChevronRight, 
  Clock,
  Paperclip,
  Smile,
  MoreVertical,
  Trash2,
  Download,
  Power,
  FileText
} from 'lucide-react';

// --- MOCK INITIAL DATA ---
const initialMessages = [
  {
    id: 1,
    sender: 'support',
    text: 'Hello! Welcome to FinLox Support. How can we help you today?',
    time: new Date(Date.now() - 1000 * 60 * 5).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  },
];

const faqs = [
  { q: "How do I verify my account?", a: "Go to Settings > Profile > Verification and upload your ID." },
  { q: "What are the trading hours?", a: "Market is open Mon-Fri, 9:15 AM to 3:30 PM IST." },
  { q: "How to withdraw funds?", a: "Navigate to Wallet > Withdraw, select your bank, and enter amount." },
];

// --- SUB-COMPONENTS ---

const MessageBubble = ({ msg }) => {
  const isUser = msg.sender === 'user';
  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'} mb-4 animate-in fade-in slide-in-from-bottom-2 duration-300`}>
      <div className={`flex max-w-[80%] ${isUser ? 'flex-row-reverse' : 'flex-row'} gap-3`}>
        
        <div className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center shadow-lg ${
          isUser ? 'bg-cyan-600 text-white' : 'bg-gray-700 text-cyan-400 border border-gray-600'
        }`}>
          {isUser ? <User size={16} /> : <Headset size={16} />}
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

const QuickChip = ({ text, onClick }) => (
  <button 
    onClick={onClick}
    className="px-3 py-1.5 bg-gray-800 border border-gray-700 text-cyan-400 text-xs rounded-full hover:bg-gray-700 hover:border-cyan-500/50 transition-all whitespace-nowrap"
  >
    {text}
  </button>
);

function SupportStaff() {
  const [messages, setMessages] = useState(initialMessages);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showOptions, setShowOptions] = useState(false); // State for options menu
  const messagesEndRef = useRef(null);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = () => setShowOptions(false);
    if(showOptions) document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [showOptions]);

  // Simulate AI/Agent Reply
  const simulateSupportReply = (userMessage) => {
    setIsTyping(true);
    setTimeout(() => {
      let replyText = "Thanks for your message. A support agent will be with you shortly.";
      const lowerMsg = userMessage.toLowerCase();
      
      if (lowerMsg.includes('password') || lowerMsg.includes('reset')) {
        replyText = "To reset your password, please visit the Settings page or click 'Forgot Password' on the login screen.";
      } else if (lowerMsg.includes('broker') || lowerMsg.includes('connect')) {
        replyText = "You can manage your broker connections in the 'Broker Settings' tab. We support Zerodha, AngelOne, and more.";
      } else if (lowerMsg.includes('money') || lowerMsg.includes('fund')) {
        replyText = "Deposits usually take 10-15 minutes to reflect. Withdrawals are processed within 24 hours.";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          sender: 'support',
          text: replyText,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      setIsTyping(false);
    }, 1500);
  };

  const sendMessage = (text) => {
    if (!text.trim()) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, userMessage]);
    setNewMessage('');
    simulateSupportReply(text);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    sendMessage(newMessage);
  };

  // --- Action Handlers ---
  const handleClearChat = () => {
    if(window.confirm("Are you sure you want to clear the chat history?")) {
      setMessages([]);
    }
  };

  const handleExportChat = () => {
    alert("Chat transcript has been emailed to your registered address.");
  };

  const handleEndSession = () => {
    alert("Session ended. Thank you for contacting support.");
    setMessages(initialMessages);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto h-[calc(100vh-6rem)] flex flex-col lg:flex-row gap-6">
        
        {/* --- LEFT: Chat Interface --- */}
        <div className="flex-1 flex flex-col bg-gray-800 border border-gray-700 rounded-2xl shadow-2xl overflow-hidden relative">
          
          {/* Chat Header */}
          <div className="p-4 border-b border-gray-700 bg-gray-800/50 backdrop-blur-sm flex justify-between items-center z-10">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                  <Headset size={20} className="text-white" />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-gray-800 rounded-full"></span>
              </div>
              <div>
                <h2 className="font-bold text-white">FinLox Support</h2>
                <p className="text-xs text-cyan-400 font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse"></span>
                  Online • Typically replies in 2m
                </p>
              </div>
            </div>
            
            {/* Options Menu Trigger */}
            <div className="relative" onClick={(e) => e.stopPropagation()}>
              <button 
                onClick={() => setShowOptions(!showOptions)}
                className={`p-2 rounded-lg transition-colors ${showOptions ? 'bg-gray-700 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-700'}`}
              >
                <MoreVertical size={20} />
              </button>

              {/* Dropdown Menu */}
              {showOptions && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-gray-900 border border-gray-700 rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 origin-top-right">
                  <div className="py-1">
                    <button 
                      onClick={() => { handleExportChat(); setShowOptions(false); }}
                      className="w-full px-4 py-2.5 text-left text-sm text-gray-300 hover:bg-gray-800 hover:text-white flex items-center gap-2 transition-colors"
                    >
                      <FileText size={16} className="text-blue-400" /> Email Transcript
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
            
            <div className="flex justify-center mb-6">
              <span className="text-[10px] font-bold text-gray-500 bg-gray-900/50 px-3 py-1 rounded-full border border-gray-700/50">
                Session Started: Today
              </span>
            </div>

            {messages.map((msg) => (
              <MessageBubble key={msg.id} msg={msg} />
            ))}
            
            {isTyping && (
              <div className="flex items-center gap-2 mb-4 text-gray-500 text-xs ml-11 animate-pulse">
                <span>Agent is typing</span>
                <span className="flex gap-0.5">
                  <span className="w-1 h-1 bg-gray-500 rounded-full animate-bounce"></span>
                  <span className="w-1 h-1 bg-gray-500 rounded-full animate-bounce delay-100"></span>
                  <span className="w-1 h-1 bg-gray-500 rounded-full animate-bounce delay-200"></span>
                </span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-gray-800 border-t border-gray-700">
            {/* Quick Chips */}
            <div className="flex gap-2 mb-3 overflow-x-auto pb-2 scrollbar-hide">
              <QuickChip text="Reset Password" onClick={() => sendMessage("How do I reset my password?")} />
              <QuickChip text="Broker Issue" onClick={() => sendMessage("I'm having trouble connecting my broker.")} />
              <QuickChip text="Withdrawal Status" onClick={() => sendMessage("Where is my withdrawal?")} />
            </div>

            <form onSubmit={handleFormSubmit} className="flex items-end gap-2">
              <button type="button" className="p-3 text-gray-400 hover:text-white hover:bg-gray-700 rounded-xl transition-colors">
                <Paperclip size={20} />
              </button>
              
              <div className="flex-1 bg-gray-900 border border-gray-600 rounded-xl flex items-center px-4 py-2 focus-within:border-cyan-500 focus-within:ring-1 focus-within:ring-cyan-500/50 transition-all">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 bg-transparent border-none text-white placeholder-gray-500 focus:ring-0 text-sm py-2"
                />
                <button type="button" className="text-gray-500 hover:text-cyan-400 transition-colors">
                  <Smile size={20} />
                </button>
              </div>

              <button 
                type="submit" 
                disabled={!newMessage.trim()}
                className="p-3 bg-cyan-600 text-white rounded-xl hover:bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-cyan-900/20 transition-all active:scale-95"
              >
                <SendHorizontal size={20} />
              </button>
            </form>
          </div>
        </div>

        {/* --- RIGHT: Info Sidebar --- */}
        <div className="lg:w-80 space-y-6">
          
          {/* Contact Card */}
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-5 shadow-lg">
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
              <Phone size={18} className="text-cyan-400" /> Contact Us
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-700/30 border border-gray-700">
                <div className="p-2 bg-blue-500/10 rounded-lg"><Mail size={16} className="text-blue-400"/></div>
                <div>
                  <p className="text-xs text-gray-400">Email Support</p>
                  <p className="text-sm text-white font-medium">support@finlox.com</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-700/30 border border-gray-700">
                <div className="p-2 bg-green-500/10 rounded-lg"><Clock size={16} className="text-green-400"/></div>
                <div>
                  <p className="text-xs text-gray-400">Business Hours</p>
                  <p className="text-sm text-white font-medium">Mon-Fri, 9am - 6pm</p>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-5 shadow-lg flex-1">
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
              <HelpCircle size={18} className="text-purple-400" /> FAQs
            </h3>
            <div className="space-y-2">
              {faqs.map((item, idx) => (
                <details key={idx} className="group bg-gray-900/50 border border-gray-700 rounded-lg open:bg-gray-900 transition-colors">
                  <summary className="flex items-center justify-between p-3 cursor-pointer text-sm font-medium text-gray-300 hover:text-white">
                    {item.q}
                    <ChevronRight size={16} className="text-gray-500 group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="px-3 pb-3 text-xs text-gray-400 leading-relaxed border-t border-gray-700/50 pt-2 mt-1">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
            <button className="w-full mt-4 py-2 text-xs font-medium text-cyan-400 hover:text-cyan-300 hover:underline flex items-center justify-center gap-1">
              Visit Knowledge Base <ChevronRight size={12} />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}

export default SupportStaff;