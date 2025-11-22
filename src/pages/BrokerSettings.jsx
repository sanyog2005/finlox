import React, { useState } from 'react';
import { 
  Plus, 
  Plug, 
  Unplug, 
  Edit, 
  Trash2, 
  X, 
  Save, 
  Key, 
  Shield, 
  Server,
  AlertCircle
} from 'lucide-react';

function BrokerSettings({ brokers = [], onSave, onConnect, onDisconnect, onDelete }) {
    const [showForm, setShowForm] = useState(false);
    const [editBroker, setEditBroker] = useState(null);

    const handleShowForm = (broker = null) => {
        setEditBroker(broker);
        setShowForm(true);
    };

    const handleHideForm = () => {
        setShowForm(false);
        setEditBroker(null);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const brokerData = {
            id: editBroker ? editBroker.id : Date.now(),
            name: formData.get('name'),
            apiKey: formData.get('apiKey'),
            apiSecret: formData.get('apiSecret'),
            status: editBroker ? editBroker.status : 'Disconnected'
        };
        onSave(brokerData);
        handleHideForm();
    };

    // Branding colors adapted for Dark Mode
    const getBrokerColor = (name) => {
        switch(name) {
            case 'Zerodha': return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
            case 'AngelOne': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
            case 'Fyers': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
            case 'Upstox': return 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20';
            default: return 'bg-gray-700/50 text-gray-400 border-gray-600';
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 p-6 md:p-8 font-sans">
            <div className="max-w-7xl mx-auto">
                
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-white">Broker Connections</h1>
                        <p className="text-gray-400 mt-1">Manage your API connections to trading platforms.</p>
                    </div>
                    
                    {!showForm && (
                        <button
                            onClick={() => handleShowForm()}
                            className="flex items-center justify-center px-5 py-2.5 font-medium text-white bg-cyan-600 rounded-xl shadow-lg shadow-cyan-900/20 hover:bg-cyan-500 transition-all active:scale-95 border border-cyan-500/20"
                        >
                            <Plus size={20} className="mr-2" />
                            Add New Broker
                        </button>
                    )}
                </div>

                {/* Form Section */}
                {showForm && (
                    <div className="mb-8 animate-in fade-in slide-in-from-top-4 duration-300">
                        <form onSubmit={handleSubmit} className="bg-gray-800 border border-gray-700 p-6 md:p-8 rounded-2xl shadow-xl relative overflow-hidden">
                            {/* Decorative background glow */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full -mr-16 -mt-16 blur-3xl pointer-events-none"></div>
                            
                            <div className="flex justify-between items-center mb-6 relative z-10">
                                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                                    <Server className="w-5 h-5 text-cyan-400" />
                                    {editBroker ? 'Edit Broker Details' : 'Connect New Broker'}
                                </h2>
                                <button 
                                    type="button" 
                                    onClick={handleHideForm}
                                    className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-full transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-xs font-bold text-gray-400 uppercase tracking-wider">Broker Platform</label>
                                    <div className="relative">
                                        <select
                                            id="name"
                                            name="name"
                                            required
                                            defaultValue={editBroker ? editBroker.name : 'Zerodha'}
                                            className="w-full pl-4 pr-10 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 outline-none appearance-none transition-all"
                                        >
                                            <option>Zerodha</option>
                                            <option>AngelOne</option>
                                            <option>Fyers</option>
                                            <option>Upstox</option>
                                            <option>Interactive Brokers</option>
                                        </select>
                                        <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-gray-500">
                                            <Server size={18} />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="apiKey" className="text-xs font-bold text-gray-400 uppercase tracking-wider">API Key</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-500">
                                            <Key size={18} />
                                        </div>
                                        <input
                                            type="text"
                                            id="apiKey"
                                            name="apiKey"
                                            defaultValue={editBroker ? editBroker.apiKey : ''}
                                            required
                                            placeholder="Enter API Key"
                                            className="w-full pl-10 pr-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 outline-none transition-all placeholder-gray-600"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2 md:col-span-2">
                                    <label htmlFor="apiSecret" className="text-xs font-bold text-gray-400 uppercase tracking-wider">API Secret</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-500">
                                            <Shield size={18} />
                                        </div>
                                        <input
                                            type="password"
                                            id="apiSecret"
                                            name="apiSecret"
                                            defaultValue={editBroker ? '********' : ''}
                                            required
                                            placeholder="Enter API Secret"
                                            className="w-full pl-10 pr-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 outline-none transition-all font-mono placeholder-gray-600"
                                        />
                                    </div>
                                    <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                                        <Shield size={12} /> Credentials are encrypted locally.
                                    </p>
                                </div>
                            </div>

                            <div className="pt-6 mt-6 border-t border-gray-700 flex justify-end space-x-3">
                                <button
                                    type="button"
                                    onClick={handleHideForm}
                                    className="px-6 py-2.5 font-medium text-gray-300 bg-gray-900 border border-gray-700 rounded-xl hover:bg-gray-700 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex items-center px-6 py-2.5 font-medium text-white bg-cyan-600 rounded-xl shadow-lg shadow-cyan-900/20 hover:bg-cyan-500 transition-colors"
                                >
                                    <Save size={18} className="mr-2" />
                                    {editBroker ? 'Update Credentials' : 'Save Broker'}
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Grid Display */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {brokers.map(broker => {
                        const isConnected = broker.status === 'Connected';
                        return (
                            <div key={broker.id} className="group bg-gray-800 rounded-2xl border border-gray-700 shadow-lg hover:border-cyan-500/30 hover:shadow-cyan-500/10 transition-all duration-300 overflow-hidden">
                                {/* Card Header */}
                                <div className="p-6 pb-4 border-b border-gray-700">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold border ${getBrokerColor(broker.name)}`}>
                                            {broker.name.substring(0, 2).toUpperCase()}
                                        </div>
                                        <div className={`flex items-center px-3 py-1 rounded-full text-xs font-medium border ${
                                            isConnected 
                                                ? 'bg-green-500/10 text-green-400 border-green-500/20' 
                                                : 'bg-gray-700 text-gray-400 border-gray-600'
                                        }`}>
                                            {isConnected && <span className="w-2 h-2 mr-2 bg-green-400 rounded-full animate-pulse"></span>}
                                            {broker.status}
                                        </div>
                                    </div>
                                    <h3 className="text-lg font-bold text-white">{broker.name}</h3>
                                    <div className="flex items-center mt-1 space-x-2 text-sm text-gray-500 font-mono bg-gray-900/50 w-fit px-2 py-0.5 rounded border border-gray-700/50">
                                        <Key size={12} />
                                        <span>{broker.apiKey.substring(0, 6)}••••••</span>
                                    </div>
                                </div>

                                {/* Card Actions */}
                                <div className="p-4 bg-gray-900/30 flex items-center justify-between gap-2">
                                    {isConnected ? (
                                        <button 
                                            onClick={() => onDisconnect(broker.id)}
                                            className="flex-1 flex items-center justify-center px-3 py-2 text-sm font-medium text-red-400 bg-red-500/10 rounded-lg hover:bg-red-500/20 border border-red-500/20 transition-colors group/btn"
                                        >
                                            <Unplug size={16} className="mr-2 group-hover/btn:-translate-x-0.5 transition-transform" />
                                            Disconnect
                                        </button>
                                    ) : (
                                        <button 
                                            onClick={() => onConnect(broker.id)}
                                            className="flex-1 flex items-center justify-center px-3 py-2 text-sm font-medium text-green-400 bg-green-500/10 rounded-lg hover:bg-green-500/20 border border-green-500/20 transition-colors group/btn"
                                        >
                                            <Plug size={16} className="mr-2 group-hover/btn:-translate-x-0.5 transition-transform" />
                                            Connect
                                        </button>
                                    )}
                                    
                                    <div className="flex items-center border-l border-gray-700 pl-2 space-x-1">
                                        <button 
                                            onClick={() => handleShowForm(broker)}
                                            className="p-2 text-gray-400 hover:text-cyan-400 hover:bg-cyan-500/10 rounded-lg transition-colors"
                                            title="Edit Settings"
                                        >
                                            <Edit size={18} />
                                        </button>
                                        {onDelete && (
                                            <button 
                                                onClick={() => onDelete(broker.id)}
                                                className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                                                title="Remove Broker"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}

                    {/* Add New Card (Visible in Grid) */}
                    {brokers.length > 0 && !showForm && (
                        <button 
                            onClick={() => handleShowForm()}
                            className="flex flex-col items-center justify-center h-full min-h-[200px] rounded-2xl border-2 border-dashed border-gray-700 hover:border-cyan-500/50 hover:bg-cyan-500/5 transition-all duration-300 group"
                        >
                            <div className="w-12 h-12 rounded-full bg-gray-800 group-hover:bg-cyan-500/20 flex items-center justify-center mb-3 transition-colors border border-gray-700 group-hover:border-cyan-500/30">
                                <Plus size={24} className="text-gray-400 group-hover:text-cyan-400" />
                            </div>
                            <span className="text-sm font-medium text-gray-400 group-hover:text-cyan-400 transition-colors">Add Another Broker</span>
                        </button>
                    )}
                </div>

                {/* Empty State */}
                {brokers.length === 0 && !showForm && (
                    <div className="text-center py-20 bg-gray-800/50 rounded-2xl border border-dashed border-gray-700">
                        <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4 border border-gray-700 shadow-lg">
                            <Server size={32} className="text-cyan-400" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">No Brokers Configured</h3>
                        <p className="text-gray-400 mb-6 max-w-md mx-auto">
                            Connect your trading accounts to start managing your portfolio and executing trades directly from this dashboard.
                        </p>
                        <button
                            onClick={() => handleShowForm()}
                            className="inline-flex items-center px-6 py-3 font-medium text-white bg-cyan-600 rounded-xl shadow-lg shadow-cyan-900/20 hover:bg-cyan-500 transition-all"
                        >
                            <Plus size={20} className="mr-2" />
                            Add Your First Broker
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default BrokerSettings;