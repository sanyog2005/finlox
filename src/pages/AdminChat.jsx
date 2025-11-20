import React, { useState, useEffect, useRef } from 'react';
import { SendHorizontal, User, Headset, MessageSquare } from 'lucide-react';

// --- MOCK DATA FOR ADMIN CHAT ---
const mockConversations = {
  'user-101': {
    id: 'user-101',
    name: 'demo@finlox.com',
    lastMessage: 'Okay, which broker are you...',
    unread: 0,
    messages: [
      { id: 1, sender: 'user', text: 'My broker connection keeps failing!', time: '3:25 PM' },
      { id: 2, sender: 'support', text: 'I see you have a question about broker connections. Can you please specify which broker you are using?', time: '3:30 PM' },
    ],
  },
  'user-103': {
    id: 'user-103',
    name: 'sanyog.sharma',
    lastMessage: 'How do I reset my password?',
    unread: 2,
    messages: [
      { id: 3, sender: 'user', text: 'Hello, I forgot my password.', time: '4:01 PM' },
      { id: 4, sender: 'user', text: 'How do I reset my password?', time: '4:02 PM' },
    ],
  },
  'user-104': {
    id: 'user-104',
    name: 'new.trader@example.com',
    lastMessage: 'Thanks!',
    unread: 0,
    messages: [
      { id: 5, sender: 'user', text: 'What is paper trading?', time: '1:15 PM' },
      { id: 6, sender: 'support', text: 'Paper trading allows you to test your strategies in a live market without using real money.', time: '1:17 PM' },
      { id: 7, sender: 'user', text: 'Thanks!', time: '1:18 PM' },
    ],
  },
};
// ---------------------------------

function AdminChat() {
  const [conversations, setConversations] = useState(mockConversations);
  const [selectedConvo, setSelectedConvo] = useState(conversations['user-103']); // Default to the one with unread messages
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  // Scroll to bottom when new messages are added or convo changes
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  useEffect(scrollToBottom, [selectedConvo, conversations]);

  const handleSelectConvo = (convoId) => {
    const convo = conversations[convoId];
    setSelectedConvo(convo);
    // Mark as read
    setConversations(prev => ({
      ...prev,
      [convoId]: { ...convo, unread: 0 }
    }));
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim() === '' || !selectedConvo) return;

    const adminMessage = {
      id: Date.now(),
      sender: 'support', // Admin sends as 'support'
      text: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    
    // Update the state for this conversation
    const updatedConvo = {
      ...selectedConvo,
      messages: [...selectedConvo.messages, adminMessage],
      lastMessage: `You: ${newMessage.substring(0, 20)}...`
    };
    
    setConversations(prev => ({
      ...prev,
      [selectedConvo.id]: updatedConvo,
    }));
    
    setSelectedConvo(updatedConvo);
    setNewMessage('');
  };

  const Message = ({ msg }) => {
    const isSupport = msg.sender === 'support';
    return (
      <div className={`flex items-start gap-3 ${isSupport ? 'justify-end' : 'justify-start'}`}>
        {!isSupport && (
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gray-600 text-white">
            <User size={20} />
          </div>
        )}
        <div className={`max-w-xs rounded-lg px-4 py-3 ${isSupport ? 'rounded-br-none bg-indigo-600 text-white' : 'rounded-bl-none bg-gray-700 text-gray-200'}`}>
          <p>{msg.text}</p>
          <div className={`mt-1 text-xs ${isSupport ? 'text-indigo-200' : 'text-gray-400'}`}>
            {msg.time}
          </div>
        </div>
        {isSupport && (
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white">
            <Headset size={20} />
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex h-full flex-col p-6">
      <h1 className="mb-6 text-3xl font-bold text-black">Admin Support Center</h1>
      <div className="flex flex-1 overflow-hidden rounded-lg border border-gray-700 bg-gray-800 shadow-lg">
        {/* Conversation List */}
        <div className="w-1/3 border-r border-gray-700 bg-gray-900 flex flex-col">
          <div className="border-b border-gray-700 p-4">
            <h2 className="text-xl font-semibold text-white">Active Tickets</h2>
          </div>
          <div className="flex-1 overflow-y-auto">
            {Object.values(conversations).map((convo) => (
              <button
                key={convo.id}
                onClick={() => handleSelectConvo(convo.id)}
                className={`flex w-full items-center justify-between p-4 text-left hover:bg-gray-700 ${selectedConvo.id === convo.id ? 'bg-gray-700' : ''}`}
              >
                <div>
                  <h3 className="font-medium text-white">{convo.name}</h3>
                  <p className="truncate text-sm text-gray-400">{convo.lastMessage}</p>
                </div>
                {convo.unread > 0 && (
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                    {convo.unread}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Window */}
        <div className="flex w-2/3 flex-col">
          {selectedConvo ? (
            <>
              {/* Chat Header */}
              <div className="border-b border-gray-700 p-4">
                <h2 className="text-xl font-semibold text-white">{selectedConvo.name}</h2>
                <p className="text-sm text-gray-400">User ID: {selectedConvo.id}</p>
              </div>

              {/* Message List */}
              <div className="flex-1 space-y-4 overflow-y-auto p-6">
                {selectedConvo.messages.map((msg) => (
                  <Message key={msg.id} msg={msg} />
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <div className="border-t border-gray-700 bg-gray-900 p-4">
                <form onSubmit={handleSendMessage} className="flex items-center gap-3">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your reply as Admin..."
                    className="flex-1 rounded-full border-gray-600 bg-gray-700 px-4 py-2 text-white placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500"
                  />
                  <button
                    type="submit"
                    className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white hover:bg-indigo-700"
                  >
                    <SendHorizontal size={20} />
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <p className="text-gray-400">Select a conversation to start chatting.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminChat;