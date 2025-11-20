import React, { useState } from 'react';
import { Plus, Plug, Unplug, Edit } from 'lucide-react';

function BrokerSettings({ brokers, onSave, onConnect, onDisconnect }) {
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
            id: editBroker ? editBroker.id : null,
            name: formData.get('name'),
            apiKey: formData.get('apiKey'),
            apiSecret: formData.get('apiSecret'),
        };
        onSave(brokerData);
        handleHideForm();
    };

    return (
        
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-900">Broker Settings</h1>
                {!showForm && (
                    <button
                        onClick={() => handleShowForm()}
                        className="flex items-center px-4 py-2 font-medium text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700"
                    >
                        <Plus size={20} className="mr-2" />
                        Add Broker
                    </button>
                )}
            </div>
      

            {showForm ? (
                <form onSubmit={handleSubmit} className="bg-gray-800 p-8 rounded-lg shadow-lg space-y-6">
                    <h2 className="text-2xl font-semibold text-gray-50">{editBroker ? 'Edit Broker' : 'Add New Broker'}</h2>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-100">Broker Name</label>
                            <select
                                id="name"
                                name="name"
                                required
                                defaultValue={editBroker ? editBroker.name : 'Zerodha'}
                                className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-50"
                            >
                                <option>Zerodha</option>
                                <option>AngelOne</option>
                                <option>Fyers</option>
                                <option>Upstox</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="apiKey" className="block text-sm font-medium text-gray-200">API Key</label>
                            <input
                                type="text"
                                id="apiKey"
                                name="apiKey"
                                defaultValue={editBroker ? editBroker.apiKey : ''}
                                required
                                placeholder="Enter your API Key"
                                className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-50"
                            />
                        </div>
                        <div>
                            <label htmlFor="apiSecret" className="block text-sm font-medium text-gray-200">API Secret</label>
                            <input
                                type="password"
                                id="apiSecret"
                                name="apiSecret"
                                defaultValue={editBroker ? '********' : ''}
                                required
                                placeholder="Enter your API Secret"
                                className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-50"
                            />
                        </div>
                    </div>
                    <div className="pt-4 flex justify-end space-x-3">
                        <button
                            type="button"
                            onClick={handleHideForm}
                            className="px-6 py-2 font-medium text-gray-800 bg-gray-100 rounded-lg hover:bg-gray-200"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-6 py-2 font-medium text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700"
                        >
                            Save
                        </button>
                    </div>
                </form>
            ) : (
                <div className="bg-white rounded-lg shadow-lg">
                    <div className="divide-y divide-gray-200">
                        {brokers.length === 0 && (
                            <p className="p-6 text-gray-100">You haven't added any brokers yet.</p>
                        )}
                        {brokers.map(broker => (
                            <div key={broker.id} className="flex items-center justify-between p-6 hover:bg-gray-50">
                                <div>
                                    <h3 className="text-lg font-semibold text-blue-700">{broker.name}</h3>
                                    <p className="text-sm text-gray-100">API Key: {broker.apiKey.substring(0, 3)}...{broker.apiKey.slice(-3)}</p>
                                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                                        broker.status === 'Connected' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-100'
                                    }`}>{broker.status}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    {broker.status === 'Connected' ? (
                                        <button 
                                            onClick={() => onDisconnect(broker.id)}
                                            className="flex items-center px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg shadow-md hover:bg-red-700"
                                            title="Disconnect"
                                        >
                                            <Unplug size={18} className="mr-2" />
                                            Disconnect
                                        </button>
                                    ) : (
                                        <button 
                                            onClick={() => onConnect(broker.id)}
                                            className="flex items-center px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg shadow-md hover:bg-green-700"
                                            title="Connect"
                                        >
                                            <Plug size={18} className="mr-2" />
                                            Connect
                                        </button>
                                    )}
                                    <button 
                                        onClick={() => handleShowForm(broker)}
                                        className="p-2 text-blue-600 bg-blue-100 rounded-full hover:bg-blue-200"
                                        title="Edit"
                                    >
                                        <Edit size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default BrokerSettings;