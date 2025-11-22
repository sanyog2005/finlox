import React, { useState } from 'react';
import { 
  CheckCircle, 
  XCircle, 
  Send, 
  Loader2, 
  Server, 
  HelpCircle, 
  AlertTriangle,
  Shield,
  Activity,
  Globe,
  Megaphone,
  Clock,
  FileText,
  Check
} from 'lucide-react';

// --- MOCK DATA ---
const mockApprovalQueue = [
  { id: 's101', name: 'SuperTrend Scalper', author: 'user@example.com', submitted: '2025-11-10', type: 'Scalping' },
  { id: 's102', name: 'BankNifty Straddle', author: 'trader@demo.com', submitted: '2025-11-09', type: 'Options' },
  { id: 's103', name: 'Momentum v3', author: 'pro.user@finlox.com', submitted: '2025-11-08', type: 'Swing' },
];

const mockServiceStatus = [
  { id: 'broker1', name: 'Zerodha API', status: 'Operational', latency: '45ms', type: 'Broker' },
  { id: 'broker2', name: 'AngelOne API', status: 'Operational', latency: '52ms', type: 'Broker' },
  { id: 'broker3', name: 'Fyers API', status: 'Degraded Performance', latency: '850ms', type: 'Broker' },
  { id: 'asset1', name: 'NSE Equity Feed', status: 'Operational', latency: '12ms', type: 'Data' },
  { id: 'asset2', name: 'NSE F&O Feed', status: 'Operational', latency: '15ms', type: 'Data' },
  { id: 'asset3', name: 'MCX Feed', status: 'Offline', latency: '-', type: 'Data' },
];

// --- SUB-COMPONENTS ---

const ServiceNode = ({ service }) => {
  const isOperational = service.status === 'Operational';
  const isOffline = service.status === 'Offline';
  
  let statusColor = 'text-green-400 bg-green-400/10 border-green-400/20';
  let Icon = CheckCircle;
  
  if (isOffline) {
    statusColor = 'text-red-400 bg-red-400/10 border-red-400/20';
    Icon = XCircle;
  } else if (!isOperational) {
    statusColor = 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
    Icon = AlertTriangle;
  }

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-4 flex items-center justify-between hover:border-gray-600 transition-all">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg border ${statusColor}`}>
          <Icon size={18} />
        </div>
        <div>
          <h4 className="text-sm font-bold text-white">{service.name}</h4>
          <span className="text-xs text-gray-500 uppercase tracking-wider font-medium">{service.type}</span>
        </div>
      </div>
      <div className="text-right">
        <div className={`flex items-center justify-end gap-1.5 text-xs font-bold ${
          isOperational ? 'text-green-400' : isOffline ? 'text-red-400' : 'text-yellow-400'
        }`}>
          {isOperational && <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>}
          {service.status}
        </div>
        <span className="text-xs text-gray-500 font-mono">{service.latency}</span>
      </div>
    </div>
  );
};

function PlatformAdmin() {
  const [queue, setQueue] = useState(mockApprovalQueue);
  const [services, setServices] = useState(mockServiceStatus);
  const [announcement, setAnnouncement] = useState('');
  const [priority, setPriority] = useState('Normal');
  const [isSending, setIsSending] = useState(false);

  const handleApproval = (id, isApproved) => {
    // Simulate API call and remove from UI
    setQueue(queue.filter(item => item.id !== id));
  };
  
  const handleSendAnnouncement = (e) => {
    e.preventDefault();
    if (!announcement) return;
    
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setAnnouncement('');
      // Reset logic here
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 bg-cyan-600 rounded-xl shadow-lg shadow-cyan-900/20">
            <Server size={32} className="text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Platform Operations</h1>
            <p className="text-gray-400 mt-1">Monitor system health and manage marketplace content.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT COLUMN: Status & Announcements */}
          <div className="lg:col-span-1 space-y-8">
            
            {/* Service Health */}
            <div className="bg-gray-800 border border-gray-700 rounded-2xl shadow-lg overflow-hidden">
              <div className="p-5 border-b border-gray-700 flex justify-between items-center">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Activity size={18} className="text-cyan-400" />
                  System Health
                </h2>
                <span className="text-xs bg-green-500/10 text-green-400 border border-green-500/20 px-2 py-1 rounded-full font-bold">
                  98.2% Uptime
                </span>
              </div>
              <div className="p-5 space-y-3">
                {services.map(service => (
                  <ServiceNode key={service.id} service={service} />
                ))}
              </div>
            </div>

            {/* Announcement Console */}
            <div className="bg-gray-800 border border-gray-700 rounded-2xl shadow-lg overflow-hidden">
              <div className="p-5 border-b border-gray-700">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Megaphone size={18} className="text-yellow-400" />
                  Broadcast System Alert
                </h2>
              </div>
              <form onSubmit={handleSendAnnouncement} className="p-5 space-y-4">
                <div>
                  <div className="flex gap-2 mb-3">
                    {['Normal', 'Urgent', 'Critical'].map(p => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPriority(p)}
                        className={`flex-1 text-xs font-bold py-1.5 rounded-lg border transition-all ${
                          priority === p 
                          ? 'bg-gray-700 text-white border-gray-500' 
                          : 'bg-transparent text-gray-500 border-gray-700 hover:border-gray-600'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                  <textarea
                    rows="4"
                    value={announcement}
                    onChange={(e) => setAnnouncement(e.target.value)}
                    className="w-full bg-gray-900 border border-gray-600 rounded-xl p-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all text-sm"
                    placeholder="Type message to all active users..."
                  ></textarea>
                </div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isSending || !announcement}
                    className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-2 rounded-lg font-bold text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSending ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                    {isSending ? 'Broadcasting...' : 'Broadcast'}
                  </button>
                </div>
              </form>
            </div>

          </div>

          {/* RIGHT COLUMN: Approvals */}
          <div className="lg:col-span-2">
            <div className="bg-gray-800 border border-gray-700 rounded-2xl shadow-lg overflow-hidden h-full">
              <div className="p-6 border-b border-gray-700 flex justify-between items-center">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Globe size={18} className="text-purple-400" />
                  Strategy Approval Queue
                </h2>
                <span className="bg-gray-700 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                  {queue.length} Pending
                </span>
              </div>
              
              {queue.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                  <CheckCircle size={48} className="text-green-500/20 mb-4" />
                  <p className="text-lg font-medium text-gray-400">All caught up!</p>
                  <p className="text-sm">No strategies pending review.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-900/50 text-gray-400 text-xs uppercase border-b border-gray-700">
                        <th className="px-6 py-4 font-semibold">Strategy Name</th>
                        <th className="px-6 py-4 font-semibold">Author</th>
                        <th className="px-6 py-4 font-semibold">Type</th>
                        <th className="px-6 py-4 font-semibold">Submitted</th>
                        <th className="px-6 py-4 font-semibold text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700">
                      {queue.map((item) => (
                        <tr key={item.id} className="group hover:bg-gray-700/30 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-gray-700 rounded-lg">
                                <FileText size={16} className="text-gray-300" />
                              </div>
                              <span className="font-bold text-white">{item.name}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-300">
                            {item.author}
                          </td>
                          <td className="px-6 py-4">
                            <span className="text-xs font-medium bg-purple-500/10 text-purple-300 border border-purple-500/20 px-2 py-1 rounded-md">
                              {item.type}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-500 flex items-center gap-1">
                            <Clock size={14} /> {item.submitted}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex justify-end gap-2 opacity-90 group-hover:opacity-100 transition-opacity">
                              <button 
                                onClick={() => handleApproval(item.id, true)}
                                className="p-2 bg-green-500/10 text-green-400 hover:bg-green-500 hover:text-white border border-green-500/20 rounded-lg transition-colors"
                                title="Approve Strategy"
                              >
                                <Check size={18} />
                              </button>
                              <button 
                                onClick={() => handleApproval(item.id, false)}
                                className="p-2 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white border border-red-500/20 rounded-lg transition-colors"
                                title="Reject Strategy"
                              >
                                <XCircle size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default PlatformAdmin;