import React, { useState } from 'react';
import { Check, Edit, Save, X, Loader2, Plus, Trash2 } from 'lucide-react';

// ADDED the mock data directly into this file
const mockPlansData = [
  {
    id: 1,
    name: 'Basic',
    price: 'Free',
    description: 'Get started with basic backtesting and paper trading.',
    features: [
      '10 Backtests per day',
      '1 Live Paper Strategy',
      'Community Support',
    ],
  },
  {
    id: 2,
    name: 'Pro',
    price: '₹1,499',
    description: 'For active traders who need faster, more powerful tools.',
    features: [
      'Unlimited Backtests',
      '10 Live Paper Strategies',
      '5 Live Real Strategies',
      'Email & Chat Support',
      'Tick-by-Tick Backtesting',
    ],
  },
  {
    id: 3,
    name: 'Enterprise',
    price: 'Custom',
    description: 'For institutions and high-frequency trading firms.',
    features: [
      'Unlimited Real Strategies',
      'Co-location Server Options',
      'Dedicated Account Manager',
      '24/7 Phone Support',
      'API Access',
    ],
  },
];

// This component renders a single plan card
function PlanCard({ plan, userRole, onEdit }) {
  const isPro = plan.name === 'Pro';

  return (
    <div
      className={`relative flex flex-col rounded-2xl border-2 ${
        isPro ? 'border-indigo-600' : 'border-gray-700'
      } bg-gray-800 p-6 shadow-lg`}
    >
      {isPro && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 transform rounded-full bg-indigo-600 px-4 py-1 text-sm font-semibold uppercase tracking-wide text-white">
          Most Popular
        </span>
      )}

      {userRole === 'Admin' && (
        <button
          onClick={() => onEdit(plan)}
          className="absolute right-4 top-4 text-gray-400 transition-colors hover:text-white"
        >
          <Edit size={18} />
        </button>
      )}

      <h3 className="text-2xl font-semibold text-white">{plan.name}</h3>
      <p className="mt-2 text-4xl font-bold text-white">
        {plan.price}
        {plan.price !== 'Free' && plan.price !== 'Custom' && (
          <span className="text-base font-normal text-gray-400">/mo</span>
        )}
      </p>
      <p className="mt-2 min-h-[40px] text-gray-400">{plan.description}</p>

      <ul className="mt-6 flex-1 space-y-3">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-center space-x-2">
            <Check size={18} className="text-green-500" />
            <span className="text-gray-300">{feature}</span>
          </li>
        ))}
      </ul>

      <button
        className={`mt-8 w-full rounded-lg px-4 py-2.5 font-semibold text-white transition-colors ${
          isPro
            ? 'bg-indigo-600 hover:bg-indigo-700'
            : 'bg-gray-700 hover:bg-gray-600'
        }`}
      >
        Get Started
      </button>
    </div>
  );
}

// This component renders the edit form for a plan
function EditPlanForm({ plan, onSave, onCancel, setIsSaving, isSaving }) {
  const [formData, setFormData] = useState({ ...plan });
  const [newFeature, setNewFeature] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFeatureChange = (index, value) => {
    const updatedFeatures = [...formData.features];
    updatedFeatures[index] = value;
    setFormData((prev) => ({ ...prev, features: updatedFeatures }));
  };

  const addFeature = () => {
    if (newFeature.trim()) {
      setFormData((prev) => ({
        ...prev,
        features: [...prev.features, newFeature.trim()],
      }));
      setNewFeature('');
    }
  };

  const removeFeature = (index) => {
    const updatedFeatures = formData.features.filter((_, i) => i !== index);
    setFormData((prev) => ({ ...prev, features: updatedFeatures }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      onSave(formData);
      setIsSaving(false);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 p-4">
      <div className="w-full max-w-lg rounded-2xl border border-gray-700 bg-gray-900 p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-white">Edit Plan</h2>
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-white"
          >
            <X size={24} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-300">
              Plan Name
            </label>
            <input
              type="text"
              name="name"
              id="name"
              value={formData.name}
              onChange={handleInputChange}
              className="mt-1 block w-full rounded-md border-gray-600 bg-gray-800 text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label htmlFor="price" className="block text-sm font-medium text-gray-300">
              Price
            </label>
            <input
              type="text"
              name="price"
              id="price"
              value={formData.price}
              onChange={handleInputChange}
              className="mt-1 block w-full rounded-md border-gray-600 bg-gray-800 text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-300">
              Description
            </label>
            <textarea
              name="description"
              id="description"
              rows={2}
              value={formData.description}
              onChange={handleInputChange}
              className="mt-1 block w-full rounded-md border-gray-600 bg-gray-800 text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300">Features</label>
            <div className="mt-2 space-y-2">
              {formData.features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={feature}
                    onChange={(e) => handleFeatureChange(index, e.target.value)}
                    className="block w-full rounded-md border-gray-600 bg-gray-800 text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                  />
                  <button
                    type="button"
                    onClick={() => removeFeature(index)}
                    className="rounded-md p-1.5 text-red-500 hover:bg-gray-700"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={newFeature}
                  onChange={(e) => setNewFeature(e.target.value)}
                  placeholder="New feature"
                  className="block w-full rounded-md border-gray-600 bg-gray-800 text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                />
                <button
                  type="button"
                  onClick={addFeature}
                  className="rounded-md p-1.5 text-green-500 hover:bg-gray-700"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="rounded-lg border border-gray-600 px-4 py-2 text-sm font-medium text-gray-300 hover:bg-gray-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="flex w-24 justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              {isSaving ? <Loader2 size={20} className="animate-spin" /> : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Main component for the Plans page
function Plans({ userRole }) {
  const [plans, setPlans] = useState(mockPlansData);
  const [editingPlan, setEditingPlan] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleEdit = (plan) => {
    setEditingPlan(plan);
  };

  const handleCancel = () => {
    setEditingPlan(null);
  };

  const handleSave = (updatedPlan) => {
    setPlans((prevPlans) =>
      prevPlans.map((p) => (p.id === updatedPlan.id ? updatedPlan : p))
    );
    setEditingPlan(null);
  };

  return (
    <div className="p-6">
      <h1 className="mb-6 text-3xl font-semibold text-Black">
        Pricing Plans
      </h1>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            userRole={userRole}
            onEdit={handleEdit}
          />
        ))}
      </div>

      {editingPlan && (
        <EditPlanForm
          plan={editingPlan}
          onSave={handleSave}
          onCancel={handleCancel}
          isSaving={isSaving}
          setIsSaving={setIsSaving}
        />
      )}
    </div>
  );
}

export default Plans;