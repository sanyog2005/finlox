import React, { useState } from 'react';
import { 
  Trash2, 
  Plus, 
  ArrowLeft, 
  Save, 
  TrendingUp, 
  TrendingDown, 
  Zap, 
  Activity, 
  Layers,
  Settings
} from 'lucide-react';

function StrategyBuilder({ strategy, onSave, onBack }) {
    const [name, setName] = useState(strategy ? strategy.name : '');
    const [assets, setAssets] = useState(strategy ? strategy.assets : '');
    const [rules, setRules] = useState(strategy ? strategy.rules : []);

    const addRule = (type) => {
        const newRule = { 
            id: `r${Date.now()}`, 
            indicator: 'RSI', 
            operator: '<', 
            value: '', 
            type 
        };
        setRules([...rules, newRule]);
    };

    const updateRule = (id, field, value) => {
        setRules(rules.map(rule => rule.id === id ? { ...rule, [field]: value } : rule));
    };
    
    const removeRule = (id) => {
        setRules(rules.filter(rule => rule.id !== id));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({ id: strategy ? strategy.id : null, name, assets, rules });
    };

    // Helper to render a single rule row
    const renderRule = (rule) => (
        <div key={rule.id} className="group flex flex-col sm:flex-row items-start sm:items-center gap-3 p-4 bg-gray-900/50 border border-gray-700 rounded-xl hover:border-gray-600 transition-all duration-200">
            <div className="flex items-center gap-2 w-full sm:w-auto">
                <div className={`p-1.5 rounded-lg ${rule.type === 'entry' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                    <Activity size={14} />
                </div>
                <span className="text-xs font-bold text-gray-500 uppercase w-12">If</span>
            </div>

            <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
                <div className="relative">
                    <select
                        value={rule.indicator}
                        onChange={(e) => updateRule(rule.id, 'indicator', e.target.value)}
                        className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white text-sm focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 outline-none appearance-none"
                    >
                        <option>RSI</option>
                        <option>SMA(20)</option>
                        <option>SMA(50)</option>
                        <option>MACD</option>
                        <option>Bollinger Bands</option>
                    </select>
                </div>
                
                <div className="relative">
                    <select
                        value={rule.operator}
                        onChange={(e) => updateRule(rule.id, 'operator', e.target.value)}
                        className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white text-sm focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 outline-none appearance-none font-mono text-center"
                    >
                        <option>&lt;</option>
                        <option>&gt;</option>
                        <option>=</option>
                        <option>crosses_above</option>
                        <option>crosses_below</option>
                    </select>
                </div>

                <div className="relative">
                    <input
                        type="text"
                        placeholder="Value (e.g. 30)"
                        value={rule.value}
                        onChange={(e) => updateRule(rule.id, 'value', e.target.value)}
                        className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white text-sm focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 outline-none placeholder-gray-500"
                    />
                </div>
            </div>

            <button 
                type="button"
                onClick={() => removeRule(rule.id)}
                className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors sm:ml-auto"
                title="Remove Rule"
            >
                <Trash2 size={16} />
            </button>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 p-6 md:p-8 font-sans">
            <div className="max-w-5xl mx-auto">
                
                {/* Navigation Header */}
                <div className="flex items-center justify-between mb-8">
                    <button 
                        onClick={onBack} 
                        className="group flex items-center text-sm font-medium text-gray-400 hover:text-white transition-colors"
                    >
                        <div className="p-2 rounded-full bg-gray-800 border border-gray-700 mr-3 group-hover:border-gray-500 transition-colors">
                            <ArrowLeft size={16} />
                        </div>
                        Back to Dashboard
                    </button>
                    
                    {/* Header Status/Meta */}
                    <div className="hidden md:flex items-center space-x-4">
                        <div className="flex items-center gap-2 text-xs font-medium text-gray-500 bg-gray-800/50 px-3 py-1.5 rounded-full border border-gray-700">
                            <div className="w-1.5 h-1.5 rounded-full bg-cyan-500"></div>
                            Draft Mode
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3 mb-8">
                    <div className="p-3 bg-cyan-500/10 rounded-xl border border-cyan-500/20">
                        <Layers className="w-8 h-8 text-cyan-400" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-white">
                            {strategy ? 'Edit Strategy' : 'Strategy Builder'}
                        </h1>
                        <p className="text-gray-400 mt-1">Define algorithmic rules for automated trading.</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    
                    {/* Section 1: General Configuration */}
                    <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6 shadow-lg relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full -mr-16 -mt-16 blur-2xl pointer-events-none"></div>
                        
                        <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                            <Settings className="w-5 h-5 text-gray-400" />
                            General Configuration
                        </h2>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-xs font-bold text-gray-400 uppercase tracking-wider">Strategy Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                    placeholder="e.g., MACD Crossover Aggressive"
                                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 outline-none transition-all placeholder-gray-600"
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="assets" className="text-xs font-bold text-gray-400 uppercase tracking-wider">Target Assets</label>
                                <input
                                    type="text"
                                    id="assets"
                                    value={assets}
                                    onChange={(e) => setAssets(e.target.value)}
                                    required
                                    placeholder="e.g., AAPL, TSLA, BTC-USD"
                                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 outline-none transition-all placeholder-gray-600"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Section 2: Rules Engine */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        
                        {/* Entry Rules Column */}
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                    <div className="p-1.5 bg-green-500/10 rounded-lg">
                                        <TrendingUp className="w-4 h-4 text-green-400" />
                                    </div>
                                    Entry Conditions
                                </h3>
                                <button
                                    type="button"
                                    onClick={() => addRule('entry')}
                                    className="text-xs font-medium flex items-center gap-1 px-3 py-1.5 bg-green-500/10 text-green-400 border border-green-500/20 rounded-lg hover:bg-green-500/20 transition-colors"
                                >
                                    <Plus size={14} /> Add Condition
                                </button>
                            </div>
                            
                            <div className="bg-gray-800 border border-gray-700 rounded-2xl p-4 min-h-[200px] space-y-3">
                                {rules.filter(r => r.type === 'entry').length === 0 ? (
                                    <div className="h-full flex flex-col items-center justify-center text-gray-500 py-8 border-2 border-dashed border-gray-700/50 rounded-xl">
                                        <Zap className="w-8 h-8 mb-2 opacity-20" />
                                        <span className="text-sm">No entry rules defined</span>
                                    </div>
                                ) : (
                                    rules.filter(r => r.type === 'entry').map(renderRule)
                                )}
                            </div>
                        </div>

                        {/* Exit Rules Column */}
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                    <div className="p-1.5 bg-red-500/10 rounded-lg">
                                        <TrendingDown className="w-4 h-4 text-red-400" />
                                    </div>
                                    Exit Conditions
                                </h3>
                                <button
                                    type="button"
                                    onClick={() => addRule('exit')}
                                    className="text-xs font-medium flex items-center gap-1 px-3 py-1.5 bg-red-500/10 text-red-400 border border-red-500/20 rounded-lg hover:bg-red-500/20 transition-colors"
                                >
                                    <Plus size={14} /> Add Condition
                                </button>
                            </div>
                            
                            <div className="bg-gray-800 border border-gray-700 rounded-2xl p-4 min-h-[200px] space-y-3">
                                {rules.filter(r => r.type === 'exit').length === 0 ? (
                                    <div className="h-full flex flex-col items-center justify-center text-gray-500 py-8 border-2 border-dashed border-gray-700/50 rounded-xl">
                                        <Activity className="w-8 h-8 mb-2 opacity-20" />
                                        <span className="text-sm">No exit rules defined</span>
                                    </div>
                                ) : (
                                    rules.filter(r => r.type === 'exit').map(renderRule)
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="flex items-center justify-end pt-8 border-t border-gray-800">
                        <div className="flex gap-4">
                            <button
                                type="button"
                                onClick={onBack}
                                className="px-6 py-3 font-medium text-gray-400 hover:text-white transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="flex items-center px-8 py-3 font-bold text-white bg-cyan-600 rounded-xl shadow-lg shadow-cyan-900/20 hover:bg-cyan-500 transition-all active:scale-95 border border-cyan-500/20"
                            >
                                <Save size={18} className="mr-2" />
                                Save Strategy
                            </button>
                        </div>
                    </div>

                </form>
            </div>
        </div>
    );
}

export default StrategyBuilder;