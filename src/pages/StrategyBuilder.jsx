import React, { useState } from 'react';
import { Trash2, Plus, ArrowLeft } from 'lucide-react';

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

    const renderRule = (rule) => (
        <div key={rule.id} className="flex items-center space-x-2 p-4 bg-gray-50 rounded-lg">
            <select
                value={rule.indicator}
                onChange={(e) => updateRule(rule.id, 'indicator', e.target.value)}
                className="p-2 border border-gray-300 rounded-md"
            >
                <option>RSI</option>
                <option>SMA(20)</option>
                <option>SMA(50)</option>
                <option>MACD</option>
            </select>
            <select
                value={rule.operator}
                onChange={(e) => updateRule(rule.id, 'operator', e.target.value)}
                className="p-2 border border-gray-300 rounded-md"
            >
                <option>&lt;</option>
                <option>&gt;</option>
                <option>crosses_above</option>
                <option>crosses_below</option>
            </select>
            <input
                type="text"
                placeholder="Value or Indicator"
                value={rule.value}
                onChange={(e) => updateRule(rule.id, 'value', e.target.value)}
                className="flex-1 p-2 border border-gray-300 rounded-md"
            />
            <button 
                type="button"
                onClick={() => removeRule(rule.id)}
                className="p-2 text-red-600 hover:text-red-800"
            >
                <Trash2 size={18} />
            </button>
        </div>
    );

    return (
        <div>
            <button onClick={onBack} className="flex items-center mb-4 text-sm text-gray-600 hover:text-gray-900">
                <ArrowLeft size={16} className="mr-1" />
                Back to Dashboard
            </button>
            <h1 className="text-3xl font-bold text-gray-900 mb-6">
                {strategy ? 'Edit Strategy' : 'Create New Strategy'}
            </h1>
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-lg space-y-6">
                {/* Basic Info */}
                <div className="space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Strategy Name</label>
                        <input
                            type="text"
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                    <div>
                        <label htmlFor="assets" className="block text-sm font-medium text-gray-700">Assets (comma-separated)</label>
                        <input
                            type="text"
                            id="assets"
                            value={assets}
                            onChange={(e) => setAssets(e.target.value)}
                            required
                            placeholder="e.g., NIFTY 50, RELIANCE"
                            className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>
                </div>

                {/* Entry Rules */}
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <h3 className="text-lg font-semibold">Entry Rules</h3>
                        <button
                            type="button"
                            onClick={() => addRule('entry')}
                            className="flex items-center px-3 py-1 text-sm text-white bg-green-600 rounded-md hover:bg-green-700"
                        >
                            <Plus size={16} className="mr-1" /> Add Entry Rule
                        </button>
                    </div>
                    <div className="space-y-3">
                        {rules.filter(r => r.type === 'entry').map(renderRule)}
                    </div>
                </div>

                {/* Exit Rules */}
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <h3 className="text-lg font-semibold">Exit Rules</h3>
                        <button
                            type="button"
                            onClick={() => addRule('exit')}
                            className="flex items-center px-3 py-1 text-sm text-white bg-red-600 rounded-md hover:bg-red-700"
                        >
                            <Plus size={16} className="mr-1" /> Add Exit Rule
                        </button>
                    </div>
                    <div className="space-y-3">
                        {rules.filter(r => r.type === 'exit').map(renderRule)}
                    </div>
                </div>
                
                {/* Save Button */}
                <div className="pt-4 text-right">
                    <button
                        type="submit"
                        className="px-6 py-2 font-medium text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700"
                    >
                        Save Strategy
                    </button>
                </div>
            </form>
        </div>
    );
}

export default StrategyBuilder;