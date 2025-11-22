import React, { useState, useEffect, useRef } from 'react';
import { 
  SendHorizontal, 
  User, 
  Headset, 
  MessageSquare, 
  Search, 
  MoreVertical, 
  Paperclip, 
  Phone, 
  Video, 
  Check, 
  CheckCheck, 
  Clock,
  Circle
} from 'lucide-react';

// --- MOCK DATA FOR ADMIN CHAT ---
const mockConversations = {
  'user-101': {
    id: 'user-101',
    name: 'Demo User',
    email: 'demo@finlox.com',
    status: 'online',
    lastMessage: 'Okay, which broker are you...',
    unread: 0,
    messages: [
      { id: 1, sender: 'user', text: 'My broker connection keeps failing!', time: '3:25 PM' },
      { id: 2, sender: 'support', text: 'I see you have a question about broker connections. Can you please specify which broker you are using?', time: '3:30 PM' },
    ],
  },
  'user-103': {
    id: 'user-103',
    name: 'Sanyog Sharma',
    email: 'sanyog.sharma@gmail.com',
    status: 'offline',
    lastMessage: 'How do I reset my password?',
    unread: 2,
    messages: [
      { id: 3, sender: 'user', text: 'Hello, I forgot my password.', time: '4:01 PM' },
      { id: 4, sender: 'user', text: 'How do I reset my password?', time: '4:02 PM' },
    ],
  },
  'user-104': {
    id: 'user-104',
    name: 'New Trader',
    email: 'new.trader@example.com',
    status: 'online',
    lastMessage: 'Thanks!',
    unread: 0,
    messages: [
      { id: 5, sender: 'user', text: 'What is paper trading?', time: '1:15 PM' },
      { id: 6, sender: 'support', text: 'Paper trading allows you to test your strategies in a live market without using real money.', time: '1:17 PM' },
      { id: 7, sender: 'user', text: 'Thanks!', time: '1:18 PM' },
    ],
  },
};

// --- SUB-COMPONENTS ---

const MessageBubble = ({ msg }) => {
  const isSupport = msg.sender === 'support';
  
  return (
    <div className={`flex w-full ${isSupport ? 'justify-end' : 'justify-start'} mb-4 group`}>
      <div className={`flex max-w-[75%] ${isSupport ? 'flex-row-reverse' : 'flex-row'} gap-3`}>
        
        {/* Avatar */}
        <div className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center shadow-md ${
          isSupport ? 'bg-cyan-600 text-white' : 'bg-gray-700 text-gray-300'
        }`}>
          {isSupport ? <Headset size={14} /> : <User size={14} />}
        </div>

        {/* Bubble */}
        <div className={`flex flex-col ${isSupport ? 'items-end' : 'items-start'}`}>
          <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
            isSupport 
              ? 'bg-cyan-600 text-white rounded-tr-none' 
              : 'bg-gray-800 border border-gray-700 text-gray-100 rounded-tl-none'
          }`}>
            {msg.text}
          </div>
          
          {/* Meta Info */}
          <div className="flex items-center gap-1 mt-1 px-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="text-[10px] text-gray-500 font-medium">{msg.time}</span>
            {isSupport && <CheckCheck size={12} className="text-cyan-500" />}
          </div>
        </div>
      </div>
    </div>
  );
};

function AdminChat() {
  const [conversations, setConversations] = useState(mockConversations);
  const [selectedConvoId, setSelectedConvoId] = useState('user-103'); 
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  
  const messagesEndRef = useRef(null);
  const selectedConvo = conversations[selectedConvoId];

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [selectedConvo?.messages]);

  const handleSelectConvo = (convoId) => {
    setSelectedConvoId(convoId);
    // Mark as read logic
    setConversations(prev => ({
      ...prev,
      [convoId]: { ...prev[convoId], unread: 0 }
    }));
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedConvo) return;

    const adminMessage = {
      id: Date.now(),
      sender: 'support',
      text: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    
    const updatedConvo = {
      ...selectedConvo,
      messages: [...selectedConvo.messages, adminMessage],
      lastMessage: `You: ${newMessage.substring(0, 20)}...`
    };
    
    setConversations(prev => ({
      ...prev,
      [selectedConvoId]: updatedConvo,
    }));
    
    setNewMessage('');
  };

  // Filter contacts
  const filteredConversations = Object.values(conversations).filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6 md:p-8 font-sans h-screen flex flex-col">
      
      {/* Page Title */}
      <div className="flex items-center gap-3 mb-6 flex-shrink-0">
        <div className="p-2 bg-cyan-500/10 rounded-lg">
          <MessageSquare size={24} className="text-cyan-400" />
        </div>
        <h1 className="text-2xl font-bold text-white">Support Center</h1>
      </div>

      {/* Main Layout */}
      <div className="flex-1 flex overflow-hidden bg-gray-800 border border-gray-700 rounded-2xl shadow-2xl">
        
        {/* LEFT SIDEBAR: Contact List */}
        <div className="w-80 border-r border-gray-700 flex flex-col bg-gray-800/50 backdrop-blur-sm">
          
          {/* Search Header */}
          <div className="p-4 border-b border-gray-700">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-900 border border-gray-600 rounded-lg text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>
          </div>

          {/* Contacts List */}
          <div className="flex-1 overflow-y-auto">
            {filteredConversations.map((convo) => (
              <button
                key={convo.id}
                onClick={() => handleSelectConvo(convo.id)}
                className={`w-full p-4 flex items-start gap-3 transition-all border-l-2 ${
                  selectedConvoId === convo.id 
                    ? 'bg-gray-700/50 border-cyan-500' 
                    : 'bg-transparent border-transparent hover:bg-gray-700/30'
                }`}
              >
                <div className="relative">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center text-white font-semibold border border-gray-500">
                    {convo.name.charAt(0)}
                  </div>
                  {convo.status === 'online' && (
                    <span className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 border-2 border-gray-800 rounded-full"></span>
                  )}
                </div>
                
                <div className="flex-1 text-left min-w-0">
                  <div className="flex justify-between items-baseline mb-0.5">
                    <h3 className={`text-sm font-semibold truncate ${selectedConvoId === convo.id ? 'text-white' : 'text-gray-300'}`}>
                      {convo.name}
                    </h3>
                    <span className="text-[10px] text-gray-500">
                      {convo.messages[convo.messages.length - 1]?.time}
                    </span>
                  </div>
                  <p className={`text-xs truncate ${convo.unread > 0 ? 'text-white font-medium' : 'text-gray-500'}`}>
                    {convo.lastMessage}
                  </p>
                </div>

                {convo.unread > 0 && (
                  <div className="h-5 w-5 rounded-full bg-cyan-500 flex items-center justify-center text-[10px] font-bold text-white shadow-lg shadow-cyan-500/30">
                    {convo.unread}
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT AREA: Chat Window */}
        <div className="flex-1 flex flex-col bg-gray-900/50 relative">
          
          {selectedConvo ? (
            <>
              {/* Active Chat Header */}
              <div className="h-16 px-6 border-b border-gray-700 flex items-center justify-between bg-gray-800/80 backdrop-blur-md z-10">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-gradient-to-br from-cyan-600 to-blue-600 flex items-center justify-center text-white font-bold shadow-md">
                    {selectedConvo.name.charAt(0)}
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-white">{selectedConvo.name}</h2>
                    <div className="flex items-center gap-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${selectedConvo.status === 'online' ? 'bg-green-500' : 'bg-gray-500'}`}></span>
                      <p className="text-xs text-gray-400">{selectedConvo.email}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-1 text-gray-400">
                  <button className="p-2 hover:bg-gray-700 rounded-full transition-colors" title="Voice Call"><Phone size={18} /></button>
                  <button className="p-2 hover:bg-gray-700 rounded-full transition-colors" title="Video Call"><Video size={18} /></button>
                  <div className="h-6 w-px bg-gray-700 mx-1"></div>
                  <button className="p-2 hover:bg-gray-700 rounded-full transition-colors" title="More Options"><MoreVertical size={18} /></button>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-6 space-y-2 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
                {/* Date Separator Example */}
                <div className="flex justify-center my-4">
                  <span className="text-[10px] font-bold text-gray-500 bg-gray-800 px-3 py-1 rounded-full border border-gray-700">
                    Today
                  </span>
                </div>

                {selectedConvo.messages.map((msg) => (
                  <MessageBubble key={msg.id} msg={msg} />
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-4 bg-gray-800 border-t border-gray-700">
                <form onSubmit={handleSendMessage} className="flex items-end gap-3 max-w-4xl mx-auto">
                  <button type="button" className="p-3 text-gray-400 hover:text-white hover:bg-gray-700 rounded-xl transition-colors" title="Attach File">
                    <Paperclip size={20} />
                  </button>
                  
                  <div className="flex-1 bg-gray-900 border border-gray-600 rounded-xl flex items-center px-4 py-2 focus-within:border-cyan-500 focus-within:ring-1 focus-within:ring-cyan-500/50 transition-all">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Type your reply..."
                      className="flex-1 bg-transparent border-none text-white placeholder-gray-500 focus:ring-0 text-sm py-2"
                    />
                  </div>

                  <button 
                    type="submit" 
                    disabled={!newMessage.trim()}
                    className="p-3 bg-cyan-600 text-white rounded-xl hover:bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-cyan-900/20 transition-all active:scale-95"
                  >
                    <SendHorizontal size={20} />
                  </button>
                </form>
                <p className="text-center text-[10px] text-gray-500 mt-2">
                  Press <span className="font-mono bg-gray-700 px-1 rounded">Enter</span> to send
                </p>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-500">
              <div className="p-4 bg-gray-800 rounded-full mb-4 shadow-lg">
                <MessageSquare size={48} className="text-gray-600" />
              </div>
              <p className="text-lg font-medium">Select a conversation</p>
              <p className="text-sm mt-1">Choose a user from the left to start chatting</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminChat;