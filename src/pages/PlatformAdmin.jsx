import React, { useState } from 'react';
import { CheckCircle, XCircle, Send, Loader2, Server, HelpCircle, AlertTriangle } from 'lucide-react';

// --- MOCK DATA ---
// We are inlining this data to avoid any import errors
const mockApprovalQueue = [
  { id: 's101', name: 'SuperTrend Scalper', author: 'user@example.com', submitted: '2025-11-10' },
  { id: 's102', name: 'BankNifty Straddle', author: 'trader@demo.com', submitted: '2025-11-09' },
  { id: 's103', name: 'Momentum v3', author: 'pro.user@finlox.com', submitted: '2025-11-08' },
];

const mockServiceStatus = [
  { id: 'broker1', name: 'Zerodha API', status: 'Operational' },
  { id: 'broker2', name: 'AngelOne API', status: 'Operational' },
  { id: 'broker3', name: 'Fyers API', status: 'Degraded Performance' },
  { id: 'asset1', name: 'NSE Equity Feed', status: 'Operational' },
  { id: 'asset2', name: 'NSE F&O Feed', status: 'Operational' },
  { id: 'asset3', name: 'MCX Feed', status: 'Offline' },
];
// --- END MOCK DATA ---

function PlatformAdmin() {
  const [queue, setQueue] = useState(mockApprovalQueue);
  const [services, setServices] = useState(mockServiceStatus);
  const [announcement, setAnnouncement] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleApproval = (id, isApproved) => {
    // Simulate API call
    setQueue(queue.filter(item => item.id !== id));
  };
  
  const handleSendAnnouncement = (e) => {
    e.preventDefault();
    if (!announcement) return;
    
    setIsSending(true);
    // Simulate API call to send notification
    setTimeout(() => {
      setIsSending(false);
      setAnnouncement('');
      // In a real app, you'd show a success toast/message
    }, 1500);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Operational':
        return <CheckCircle className="text-green-500" />;
      case 'Degraded Performance':
        return <AlertTriangle className="text-yellow-500" />;
      case 'Offline':
        return <XCircle className="text-red-500" />;
      default:
        return <HelpCircle className="text-gray-500" />;
    }
  };

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-bold text-black">Platform Management</h1>

      {/* 1. Strategy Marketplace Approval Queue */}
      <div className="rounded-lg border border-gray-700 bg-gray-800 shadow-lg">
        <h2 className="text-xl font-semibold text-white p-4 border-b border-gray-700">
          Strategy Marketplace Approval Queue ({queue.length})
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-700">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Strategy</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Author</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Submitted</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-gray-800 divide-y divide-gray-700">
              {queue.map((item) => (
                <tr key={item.id} className="hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{item.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{item.author}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">{item.submitted}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium flex space-x-2">
                    <button 
                      onClick={() => handleApproval(item.id, true)}
                      className="flex items-center justify-center rounded-md bg-green-600 px-3 py-1.5 text-white hover:bg-green-700"
                    >
                      <CheckCircle size={16} className="mr-1.5" />
                      Approve
                    </button>
                    <button 
                      onClick={() => handleApproval(item.id, false)}
                      className="flex items-center justify-center rounded-md bg-red-600 px-3 py-1.5 text-white hover:bg-red-700"
                    >
                      <XCircle size={16} className="mr-1.5" />
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {queue.length === 0 && (
            <p className="p-6 text-center text-gray-400">The approval queue is empty.</p>
          )}
        </div>
      </div>

      {/* 2. Broker & Asset Status */}
      <div className="rounded-lg border border-gray-700 bg-gray-800 shadow-lg">
        <h2 className="text-xl font-semibold text-white p-4 border-b border-gray-700">
          Broker & Asset Status
        </h2>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service) => (
            <div key={service.id} className="flex items-center justify-between rounded-md bg-gray-700 p-4">
              <span className="text-white font-medium">{service.name}</span>
              <div className="flex items-center space-x-2">
                {getStatusIcon(service.status)}
                <span className="text-gray-300 text-sm">{service.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Send Announcements */}
      <div className="rounded-lg border border-gray-700 bg-gray-800 shadow-lg">
        <h2 className="text-xl font-semibold text-white p-4 border-b border-gray-700">
          Send Mass Notification
        </h2>
        <form onSubmit={handleSendAnnouncement} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Message</label>
            <textarea
              rows="4"
              value={announcement}
              onChange={(e) => setAnnouncement(e.target.value)}
              className="block w-full rounded-md border-gray-600 bg-gray-700 text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              placeholder="E.g., NSE F&O feed is experiencing delays. We are investigating..."
            ></textarea>
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSending || !announcement}
              className="flex w-40 items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              {isSending ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <Send size={18} className="mr-2" />
              )}
              {isSending ? 'Sending...' : 'Send to All Users'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PlatformAdmin;