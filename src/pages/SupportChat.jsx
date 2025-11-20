import React, { useState, useEffect, useRef } from 'react';
import { SendHorizontal, User, Headset } from 'lucide-react';

// --- MOCK INITIAL MESSAGES ---
const initialMessages = [
  {
    id: 1,
    sender: 'support',
    text: 'Hello! How can we help you today?',
    time: '3:30 PM',
  },
];
// -----------------------------

function SupportChat() {
  const [messages, setMessages] = useState(initialMessages);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Scroll to bottom when new messages are added
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  useEffect(scrollToBottom, [messages]);

  // Simulate support reply
  const simulateSupportReply = (userMessage) => {
    setIsTyping(true);
    setTimeout(() => {
      let replyText = "Thanks for your message. We're connecting you to an agent.";
      if (userMessage.toLowerCase().includes('password')) {
        replyText = "For password issues, please try the 'Forgot Password' link. If that doesn't work, let me know your email.";
      } else if (userMessage.toLowerCase().includes('broker')) {
        replyText = "I see you have a question about broker connections. Can you please specify which broker you are using?";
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

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim() === '') return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: newMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, userMessage]);
    setNewMessage('');
    simulateSupportReply(newMessage);
  };

  const Message = ({ msg }) => {
    const isUser = msg.sender === 'user';
    return (
      <div className={`flex items-start gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
        {!isUser && (
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white">
            <Headset size={20} />
          </div>
        )}
        <div className={`max-w-xs rounded-lg px-4 py-3 ${isUser ? 'rounded-br-none bg-indigo-600 text-white' : 'rounded-bl-none bg-gray-700 text-gray-200'}`}>
          <p>{msg.text}</p>
          <div className={`mt-1 text-xs ${isUser ? 'text-indigo-200' : 'text-gray-400'}`}>
            {msg.time}
          </div>
        </div>
        {isUser && (
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gray-600 text-white">
            <User size={20} />
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex h-full flex-col p-6">
      <h1 className="mb-6 text-3xl font-semibold text-black">Contact Support</h1>
      <div className="flex flex-1 flex-col overflow-hidden rounded-lg border border-gray-700 bg-gray-800 shadow-lg">
        {/* Chat Header */}
        <div className="border-b border-gray-700 p-4">
          <h2 className="text-xl font-semibold text-white">Support Chat</h2>
          <p className="text-sm text-green-400">We're online</p>
        </div>

        {/* Message List */}
        <div className="flex-1 space-y-4 overflow-y-auto p-6">
          {messages.map((msg) => (
            <Message key={msg.id} msg={msg} />
          ))}
          {isTyping && (
            <div className="flex items-start gap-3 justify-start">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white">
                <Headset size={20} />
              </div>
              <div className="max-w-xs rounded-lg rounded-bl-none bg-gray-700 px-4 py-3 text-gray-200">
                <p className="italic">Support is typing...</p>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div className="border-t border-gray-700 bg-gray-900 p-4">
          <form onSubmit={handleSendMessage} className="flex items-center gap-3">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type your message..."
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
      </div>
    </div>
  );
}

export default SupportChat;