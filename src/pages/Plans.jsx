import React, { useState } from 'react';
import { 
  Check, 
  Edit, 
  Save, 
  X, 
  Loader2, 
  Plus, 
  Trash2, 
  Shield, 
  Zap, 
  Globe,
  CheckCircle2
} from 'lucide-react';

// --- MOCK DATA ---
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
      'Standard Data Feed',
    ],
    icon: Shield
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
      'Advanced Analytics'
    ],
    icon: Zap,
    popular: true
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
      'Custom Algorithms'
    ],
    icon: Globe
  },
];

// --- COMPONENTS ---

function PlanCard({ plan, userRole, onEdit }) {
  const isPopular = plan.popular;
  const Icon = plan.icon || Shield;

  return (
    <div
      className={`relative flex flex-col rounded-2xl border transition-all duration-300 ${
        isPopular 
          ? 'border-cyan-500 bg-gray-800 shadow-lg shadow-cyan-900/20 scale-105 z-10' 
          : 'border-gray-700 bg-gray-800/50 hover:border-gray-600 hover:bg-gray-800'
      } p-6`}
    >
      {isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 transform">
          <span className="bg-cyan-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
            Most Popular
          </span>
        </div>
      )}

      {userRole === 'Admin' && (
        <button
          onClick={() => onEdit(plan)}
          className="absolute right-4 top-4 p-2 text-gray-500 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
          title="Edit Plan"
        >
          <Edit size={16} />
        </button>
      )}

      <div className="mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
          isPopular ? 'bg-cyan-500/10 text-cyan-400' : 'bg-gray-700/50 text-gray-400'
        }`}>
          <Icon size={24} />
        </div>
        <h3 className="text-xl font-bold text-white">{plan.name}</h3>
        <div className="mt-2 flex items-baseline gap-1">
          <span className="text-3xl font-bold text-white">{plan.price}</span>
          {plan.price !== 'Free' && plan.price !== 'Custom' && (
            <span className="text-gray-400 text-sm font-medium">/month</span>
          )}
        </div>
        <p className="mt-2 text-sm text-gray-400 leading-relaxed h-10">{plan.description}</p>
      </div>

      <div className="flex-1 border-t border-gray-700/50 pt-6 mt-2">
        <ul className="space-y-3">
          {plan.features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm text-gray-300">
              <CheckCircle2 size={16} className={`mt-0.5 flex-shrink-0 ${isPopular ? 'text-cyan-400' : 'text-gray-500'}`} />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <button
        className={`mt-8 w-full py-3 px-4 rounded-xl font-bold text-sm transition-all active:scale-95 ${
          isPopular
            ? 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg shadow-cyan-900/20'
            : 'bg-gray-700 hover:bg-gray-600 text-white'
        }`}
      >
        {plan.price === 'Custom' ? 'Contact Sales' : 'Get Started'}
      </button>
    </div>
  );
}

function EditPlanForm({ plan, onSave, onCancel, isSaving }) {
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
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-lg rounded-2xl border border-gray-700 bg-gray-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between p-6 border-b border-gray-700 bg-gray-800">
          <h2 className="text-xl font-bold text-white">Edit {plan.name} Plan</h2>
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase">Plan Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase">Price</label>
              <input
                type="text"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase">Description</label>
            <textarea
              name="description"
              rows={2}
              value={formData.description}
              onChange={handleInputChange}
              className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="space-y-3">
            <label className="text-xs font-bold text-gray-400 uppercase flex justify-between items-center">
              Features
              <span className="text-[10px] bg-gray-700 px-2 py-0.5 rounded text-gray-300">{formData.features.length} items</span>
            </label>
            
            <div className="space-y-2">
              {formData.features.map((feature, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={feature}
                    onChange={(e) => handleFeatureChange(index, e.target.value)}
                    className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500"
                  />
                  <button
                    type="button"
                    onClick={() => removeFeature(index)}
                    className="p-2 text-gray-500 hover:text-red-400 hover:bg-gray-700 rounded-lg transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2 pt-2">
              <input
                type="text"
                value={newFeature}
                onChange={(e) => setNewFeature(e.target.value)}
                placeholder="Add a new feature..."
                className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500 placeholder-gray-600"
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addFeature())}
              />
              <button
                type="button"
                onClick={addFeature}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
              >
                <Plus size={18} />
              </button>
            </div>
          </div>
        </form>

        <div className="p-6 border-t border-gray-700 bg-gray-800 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={isSaving}
            className="flex items-center gap-2 px-6 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg font-medium transition-all shadow-lg shadow-cyan-900/20 disabled:opacity-50"
          >
            {isSaving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

// --- MAIN PAGE ---

function Plans({ userRole = 'Admin' }) { // Defaulting to Admin for demo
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
    setIsSaving(true);
    // Simulate network request
    setTimeout(() => {
      setPlans((prevPlans) =>
        prevPlans.map((p) => (p.id === updatedPlan.id ? updatedPlan : p))
      );
      setEditingPlan(null);
      setIsSaving(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Simple, Transparent Pricing</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Choose the plan that fits your trading style. No hidden fees, cancel anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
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
          />
        )}
      </div>
    </div>
  );
}

export default Plans;