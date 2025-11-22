import React, { useState } from 'react';
import { 
  Trash2, 
  Users, 
  Plug, 
  Server, 
  TrendingUp, 
  ShieldAlert,
  Activity,
  Search,
  MoreVertical,
  RefreshCw,
  Plus,
  FileText,
  CheckCircle2,
  XCircle
} from 'lucide-react';

// --- MOCK DATA (Fallbacks) ---
const mockUsers = [
  { id: 1, username: 'DemoUser', email: 'demo@finlox.com', role: 'Trader', strategies: 3, status: 'Active', joined: '2023-10-15' },
  { id: 2, username: 'ProTraderX', email: 'pro@finlox.com', role: 'Pro', strategies: 12, status: 'Active', joined: '2023-09-01' },
  { id: 3, username: 'Newbie01', email: 'new@finlox.com', role: 'Trader', strategies: 0, status: 'Pending', joined: '2023-11-20' },
  { id: 4, username: 'AdminSys', email: 'admin@finlox.com', role: 'Admin', strategies: 5, status: 'Active', joined: '2023-01-01' },
  { id: 5, username: 'InactiveUser', email: 'inactive@finlox.com', role: 'Trader', strategies: 1, status: 'Suspended', joined: '2023-05-10' },
];

const mockSystemStatus = {
  userApi: 'Online',
  brokerApi: 'Online',
  database: 'Online',
  liveDataFeed: 'Degraded',
};

// --- COMPONENTS ---

const StatusBadge = ({ status }) => {
  const styles = {
    Online: 'bg-green-500/10 text-green-400 border-green-500/20',
    Connected: 'bg-green-500/10 text-green-400 border-green-500/20',
    Offline: 'bg-red-500/10 text-red-400 border-red-500/20',
    Degraded: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    Unknown: 'bg-gray-700 text-gray-400 border-gray-600',
  };
  
  const config = styles[status] || styles.Unknown;
  const Icon = (status === 'Online' || status === 'Connected') ? CheckCircle2 : (status === 'Degraded' ? Activity : XCircle);

  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border ${config}`}>
      <Icon size={14} />
      <span className="text-xs font-bold uppercase tracking-wider">{status}</span>
    </div>
  );
};

const SystemCard = ({ title, status, icon: Icon, latency }) => {
  const isHealthy = status === 'Online' || status === 'Connected';
  
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-5 flex items-center justify-between group hover:border-cyan-500/30 transition-all">
      <div className="flex items-center gap-4">
        <div className={`p-3 rounded-lg ${isHealthy ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
          <Icon size={24} />
        </div>
        <div>
          <h3 className="text-sm font-medium text-gray-400">{title}</h3>
          <div className="flex items-center gap-2 mt-1">
            <span className={`w-2 h-2 rounded-full ${isHealthy ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></span>
            <span className="text-lg font-bold text-white">{status}</span>
          </div>
        </div>
      </div>
      <div className="text-right">
        <span className="text-xs text-gray-500 font-mono block">Latency</span>
        <span className={`text-sm font-bold ${latency < 100 ? 'text-green-400' : 'text-yellow-400'}`}>{latency}ms</span>
      </div>
    </div>
  );
};

function AdminPanel({ users = mockUsers, systemStatus = mockSystemStatus, onDeleteUser }) {
    const [searchTerm, setSearchTerm] = useState('');

    // Safe values so app never crashes
    const safeStatus = {
        userApi: systemStatus.userApi || "Unknown",
        brokerApi: systemStatus.brokerApi || "Unknown",
        database: systemStatus.database || "Unknown",
        liveDataFeed: systemStatus.liveDataFeed || "Unknown",
    };

    const filteredUsers = users.filter(user => 
        user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 p-6 md:p-8 font-sans">
            <div className="max-w-7xl mx-auto space-y-8">
                
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                            <ShieldAlert className="w-8 h-8 text-red-500" />
                            Admin Console
                        </h1>
                        <p className="text-gray-400 mt-1">System monitoring and user management.</p>
                    </div>
                    <div className="flex gap-3">
                        <button className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors border border-gray-700 text-sm font-medium">
                            <FileText size={16} /> System Logs
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg transition-colors shadow-lg shadow-cyan-900/20 text-sm font-bold">
                            <RefreshCw size={16} /> Refresh Status
                        </button>
                    </div>
                </div>

                {/* System Health Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <SystemCard 
                        title="User API Gateway" 
                        status={safeStatus.userApi} 
                        icon={Users} 
                        latency={45} 
                    />
                    <SystemCard 
                        title="Broker Connection" 
                        status={safeStatus.brokerApi} 
                        icon={Plug} 
                        latency={120} 
                    />
                    <SystemCard 
                        title="Main Database" 
                        status={safeStatus.database} 
                        icon={Server} 
                        latency={12} 
                    />
                    <SystemCard 
                        title="Live Data Feed" 
                        status={safeStatus.liveDataFeed} 
                        icon={TrendingUp} 
                        latency={350} 
                    />
                </div>

                {/* Main Content Area */}
                <div className="bg-gray-800 border border-gray-700 rounded-2xl shadow-xl overflow-hidden">
                    
                    {/* Toolbar */}
                    <div className="p-6 border-b border-gray-700 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gray-800">
                        <div className="flex items-center gap-2">
                            <h2 className="text-lg font-bold text-white">User Management</h2>
                            <span className="bg-gray-700 text-gray-300 text-xs px-2 py-1 rounded-full font-mono">{users.length} Users</span>
                        </div>
                        
                        <div className="flex items-center gap-3 w-full sm:w-auto">
                            <div className="relative flex-1 sm:flex-none">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                                <input 
                                    type="text" 
                                    placeholder="Search users..." 
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full sm:w-64 pl-10 pr-4 py-2 bg-gray-900 border border-gray-600 rounded-lg text-sm text-white focus:outline-none focus:border-cyan-500 transition-colors"
                                />
                            </div>
                            <button className="p-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg transition-colors">
                                <Plus size={20} />
                            </button>
                        </div>
                    </div>

                    {/* Users Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-900/50 text-gray-400 text-xs uppercase border-b border-gray-700">
                                    <th className="px-6 py-4 font-semibold">User Identity</th>
                                    <th className="px-6 py-4 font-semibold">Role</th>
                                    <th className="px-6 py-4 font-semibold">Status</th>
                                    <th className="px-6 py-4 font-semibold">Strategies</th>
                                    <th className="px-6 py-4 font-semibold">Joined</th>
                                    <th className="px-6 py-4 font-semibold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-700">
                                {filteredUsers.map((user) => (
                                    <tr key={user.id} className="group hover:bg-gray-700/30 transition-colors">
                                        <td className="px-6 py-4">
                                            <div>
                                                <p className="font-bold text-white">{user.username}</p>
                                                <p className="text-xs text-gray-500">{user.email}</p>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`text-xs font-bold px-2 py-1 rounded-md ${
                                                user.role === 'Admin' 
                                                ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' 
                                                : user.role === 'Pro'
                                                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                                                : 'bg-gray-700 text-gray-300'
                                            }`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <span className={`w-2 h-2 rounded-full ${
                                                    user.status === 'Active' ? 'bg-green-500' : user.status === 'Pending' ? 'bg-yellow-500' : 'bg-red-500'
                                                }`}></span>
                                                <span className="text-sm text-gray-300">{user.status}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-300 font-mono">
                                            {user.strategies || 0}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500">
                                            {user.joined || 'N/A'}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-colors">
                                                    <MoreVertical size={16} />
                                                </button>
                                                <button 
                                                    onClick={() => onDeleteUser && onDeleteUser(user.id)}
                                                    disabled={user.role === 'Admin'}
                                                    className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                                                    title="Delete User"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {filteredUsers.length === 0 && (
                            <div className="p-12 text-center text-gray-500">
                                <Search size={48} className="mx-auto mb-4 opacity-20" />
                                <p>No users found matching "{searchTerm}"</p>
                            </div>
                        )}
                    </div>
                    
                    {/* Footer */}
                    <div className="bg-gray-900/30 border-t border-gray-700 px-6 py-4 flex justify-between items-center text-xs text-gray-500">
                        <span>Last updated: Just now</span>
                        <div className="flex gap-4">
                            <span>Server Load: 12%</span>
                            <span>Memory: 4.2GB / 16GB</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default AdminPanel;