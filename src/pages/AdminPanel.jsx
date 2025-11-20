import React from 'react';
import { Trash2, Users, Plug, Server, TrendingUp } from 'lucide-react';
import StatCard from '../components/common/StatCard';

function AdminPanel({ users, systemStatus, onDeleteUser }) {
    const totalUsers = users.length;
    const totalStrategies = users.reduce((acc, user) => acc + user.strategies, 0);

    const getStatusColor = (status) => {
        return status === 'Online' || status === 'Connected' ? 'text-green-600' : 'text-red-600';
    };

    return (
        <div>
            <h1 className="text-3xl font-bold text-red-900 mb-6">Admin Panel</h1>

            {/* System Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="Total Users" value={totalUsers} />
                <StatCard title="Total Strategies" value={totalStrategies} />
                <StatCard title="Total Stratsdfsdfegies" value={totalStrategies} />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* User Management */}
                <div className="lg:col-span-2 bg-white rounded-lg shadow-lg">
                    <div className="px-6 py-4 border-b">
                        <h2 className="text-xl font-semibold">User Management</h2>
                    </div>
                    <div className="divide-y divide-gray-200">
                        {users.map(user => (
                            <div key={user.id} className="flex items-center justify-between p-6 hover:bg-gray-50">
                                <div>
                                    <h3 className="text-lg font-semibold text-blue-700">{user.username}</h3>
                                    <p className="text-sm text-gray-600">Role: {user.role} | Strategies: {user.strategies}</p>
                                    <p className="text-xs text-gray-400">Joined: {user.createdAt}</p>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <button 
                                        onClick={() => onDeleteUser(user.id)}
                                        className="p-2 text-red-600 bg-red-100 rounded-full hover:bg-red-200"
                                        title="Delete User"
                                        disabled={user.role === 'Admin'}
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* System Status */}
                <div className="bg-white rounded-lg shadow-lg h-fit">
                    <div className="px-6 py-4 border-b">
                        <h2 className="text-xl font-semibold">System Status</h2>
                    </div>
                    <div className="p-6 space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="flex items-center text-gray-700"><Users size={18} className="mr-2" /> User API</span>
                            <span className={`font-bold ${getStatusColor(systemStatus.userApi)}`}>{systemStatus.userApi}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="flex items-center text-gray-700"><Plug size={18} className="mr-2" /> Broker API</span>
                            <span className={`font-bold ${getStatusColor(systemStatus.brokerApi)}`}>{systemStatus.brokerApi}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="flex items-center text-gray-700"><Server size={18} className="mr-2" /> Database</span>
                            <span className={`font-bold ${getStatusColor(systemStatus.database)}`}>{systemStatus.database}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="flex items-center text-gray-700"><TrendingUp size={18} className="mr-2" /> Live Data Feed</span>
                            <span className={`font-bold ${getStatusColor(systemStatus.liveDataFeed)}`}>{systemStatus.liveDataFeed}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AdminPanel;