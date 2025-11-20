import React from 'react';
import { Plus, Trash2, Play, Edit, TrendingUp, StopCircle } from 'lucide-react';

function Dashboard({ 
    strategies, 
    paperStrategies, 
    liveData, 
    onCreateNew, 
    onEdit, 
    onDelete, 
    onRunBacktest, 
    onRunPaperTrade, 
    onStopPaperTrade 
}) {
    const isConnected = liveData.status === 'Connected';
    
    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                <button
                    onClick={onCreateNew}
                    className="flex items-center px-4 py-2 font-medium text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700"
                >
                    <Plus size={20} className="mr-2" />
                    Create Strategy
                </button>
            </div>
            
            {/* --- Phase 2: Live Status --- */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className={`p-6 rounded-lg shadow-lg ${isConnected ? 'bg-green-100' : 'bg-red-100'}`}>
                    <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Connection Status</h4>
                    <p className={`text-3xl font-bold mt-1 ${isConnected ? 'text-green-700' : 'text-red-700'}`}>{liveData.status}</p>
                </div>
                <div className="col-span-1 bg-white p-6 rounded-lg shadow-lg">
                    <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Today's Paper P&L</h4>
                    <p className={`text-3xl font-bold mt-1 ${liveData.pnl > 0 ? 'text-green-600' : liveData.pnl < 0 ? 'text-red-600' : 'text-gray-900'}`}>
                        ${liveData.pnl.toFixed(2)}
                    </p>
                </div>
                     <div className="col-span-1 bg-white p-6 rounded-lg shadow-lg">
                    <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Total Revenue</h4>
                    <p className={`text-3xl font-bold mt-1 ${liveData.pnl > 0 ? 'text-green-600' : liveData.pnl < 0 ? 'text-red-600' : 'text-gray-900'}`}>
                        ${liveData.pnl.toFixed(2)}
                    </p>
                </div>
            </div>

            {/* --- Phase 2: Paper Trading Strategies --- */}
            {paperStrategies.length > 0 && (
                <div className="bg-white rounded-lg shadow-lg mb-8">
                    <div className="px-6 py-4 border-b border-green-200 bg-green-50 rounded-t-lg">
                        <h2 className="text-xl font-semibold text-green-800">Live Paper Strategies</h2>
                    </div>
                    <div className="divide-y divide-gray-200">
                        {paperStrategies.map(strategy => (
                            <div key={strategy.id} className="flex items-center justify-between p-6">
                                <div>
                                    <h3 className="text-lg font-semibold text-green-700">{strategy.name}</h3>
                                    <p className="text-sm text-gray-600">Assets: {strategy.assets}</p>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <button 
                                        onClick={() => onStopPaperTrade(strategy.id)}
                                        className="flex items-center px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg shadow-md hover:bg-red-700"
                                        title="Stop Paper Trading"
                                    >
                                        <StopCircle size={18} className="mr-2" />
                                        Stop
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
            
            <div className="bg-white rounded-lg shadow-lg">
                <div className="px-6 py-4 border-b">
                    <h2 className="text-xl font-semibold">Your Strategies</h2>
                </div>
                <div className="divide-y divide-gray-200">
                    {strategies.length === 0 && (
                        <p className="p-6 text-gray-500">You haven't created any strategies yet.</p>
                    )}
                    {strategies.map(strategy => (
                        <div key={strategy.id} className="flex items-center justify-between p-6 hover:bg-gray-50">
                            <div>
                                <h3 className="text-lg font-semibold text-blue-700">{strategy.name}</h3>
                                <p className="text-sm text-gray-600">Assets: {strategy.assets}</p>
                            </div>
                            <div className="flex items-center space-x-2">
                                <button 
                                    onClick={() => onRunPaperTrade(strategy)}
                                    className={`p-2 rounded-full ${isConnected ? 'text-green-600 bg-green-100 hover:bg-green-200' : 'text-gray-400 bg-gray-100 cursor-not-allowed'}`}
                                    title={isConnected ? "Run Paper Trade" : "Connect to broker to run paper trade"}
                                    disabled={!isConnected}
                                >
                                    <TrendingUp size={18} />
                                </button>
                                <button 
                                    onClick={() => onRunBacktest(strategy)}
                                    className="p-2 text-green-600 bg-green-100 rounded-full hover:bg-green-200"
                                    title="Run Backtest"
                                >
                                    <Play size={18} />
                                </button>
                                <button 
                                    onClick={() => onEdit(strategy)}
                                    className="p-2 text-blue-600 bg-blue-100 rounded-full hover:bg-blue-200"
                                    title="Edit"
                                >
                                    <Edit size={18} />
                                </button>
                                <button 
                                    onClick={() => onDelete(strategy.id)}
                                    className="p-2 text-red-600 bg-red-100 rounded-full hover:bg-red-200"
                                    title="Delete"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Dashboard;