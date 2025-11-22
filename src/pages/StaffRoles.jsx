import React, { useState } from 'react';
import { 
  Save, 
  Loader2, 
  UserPlus, 
  Trash2, 
  Shield, 
  Mail, 
  Users, 
  CheckCircle2,
  Code,
  Headphones
} from 'lucide-react';

// --- MOCK DATA ---
const mockStaffData = [
  { id: 'staff-1', email: 'admin@finlox.com', role: 'Admin', name: 'System Admin' },
  { id: 'staff-2', email: 'support@finlox.com', role: 'Support', name: 'Sarah Jenkins' },
  { id: 'staff-3', email: 'dev@finlox.com', role: 'Developer', name: 'Alex Code' },
  { id: 'staff-4', email: 'support-2@finlox.com', role: 'Support', name: 'Mike Ross' },
];

// --- Helper Components ---
const RoleBadge = ({ role }) => {
  const styles = {
    Admin: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    Developer: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    Support: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  };
  
  const icons = {
    Admin: Shield,
    Developer: Code,
    Support: Headphones
  };

  const Icon = icons[role] || Users;

  return (
    <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium w-fit ${styles[role] || 'bg-gray-700 text-gray-300'}`}>
      <Icon size={12} />
      {role}
    </div>
  );
};

function StaffRoles() {
  const [staff, setStaff] = useState(mockStaffData);
  const [saving, setSaving] = useState(null);
  const [newEmail, setNewEmail] = useState('');
  const [newRole, setNewRole] = useState('Support');
  const roles = ['Support', 'Developer', 'Admin'];

  const handleRoleChange = (id, newRole) => {
    setStaff((prevStaff) =>
      prevStaff.map((user) =>
        user.id === id ? { ...user, role: newRole } : user
      )
    );
  };

  const handleSave = (id) => {
    setSaving(id);
    setTimeout(() => {
      setSaving(null);
    }, 1000);
  };

  const handleDelete = (id) => {
    if (id === 'staff-1') return;
    setStaff(staff.filter(user => user.id !== id));
  };

  const handleAddNewStaff = (e) => {
    e.preventDefault();
    if (!newEmail) return;
    const newUser = {
      id: `staff-${Date.now()}`,
      email: newEmail,
      role: newRole,
      name: newEmail.split('@')[0] // Simple name derivation
    };
    setStaff([newUser, ...staff]);
    setNewEmail('');
    setNewRole('Support');
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center gap-4">
          <div className="p-3 bg-cyan-600 rounded-xl shadow-lg shadow-cyan-900/20">
            <Users size={32} className="text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Staff Management</h1>
            <p className="text-gray-400 mt-1">Manage permissions and access levels for your team.</p>
          </div>
        </div>

        {/* Add New Staff Card */}
        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6 shadow-xl">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <UserPlus size={20} className="text-cyan-400" />
            Invite New Member
          </h2>
          
          <form onSubmit={handleAddNewStaff} className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1 w-full space-y-2">
              <label htmlFor="newEmail" className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Email Address</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500 group-focus-within:text-cyan-400 transition-colors">
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  id="newEmail"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  required
                  placeholder="colleague@finlox.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-900 border border-gray-700 rounded-xl text-white placeholder-gray-600 focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 outline-none transition-all"
                />
              </div>
            </div>

            <div className="w-full md:w-48 space-y-2">
              <label htmlFor="newRole" className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Role</label>
              <div className="relative">
                <select
                  id="newRole"
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                  className="w-full pl-3 pr-8 py-2.5 bg-gray-900 border border-gray-700 rounded-xl text-white focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 outline-none appearance-none transition-all cursor-pointer"
                >
                  {roles.map((role) => (
                    <option key={role} value={role}>{role}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-gray-500">
                  <Shield size={14} />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full md:w-auto flex items-center justify-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-cyan-900/20 active:scale-95"
            >
              <UserPlus size={18} />
              Send Invite
            </button>
          </form>
        </div>

        {/* Staff List Table */}
        <div className="bg-gray-800 border border-gray-700 rounded-2xl shadow-xl overflow-hidden">
          <div className="p-6 border-b border-gray-700 bg-gray-800">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              Team Members 
              <span className="text-xs bg-gray-700 text-gray-300 px-2 py-0.5 rounded-full">{staff.length}</span>
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-700">
              <thead className="bg-gray-900/50">
                <tr>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">User</th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Current Role</th>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Permissions</th>
                  <th scope="col" className="px-6 py-4 text-right text-xs font-bold text-gray-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700 bg-gray-800">
                {staff.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-700/30 transition-colors group">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-600 flex items-center justify-center text-white font-bold text-sm border border-gray-600">
                          {user.email.charAt(0).toUpperCase()}
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-white">{user.name || 'Team Member'}</div>
                          <div className="text-xs text-gray-500">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="w-40">
                        <select
                          value={user.role}
                          onChange={(e) => handleRoleChange(user.id, e.target.value)}
                          disabled={user.id === 'staff-1'}
                          className="w-full bg-gray-900 border border-gray-600 text-white text-sm rounded-lg focus:ring-cyan-500 focus:border-cyan-500 block p-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {roles.map((role) => (
                            <option key={role} value={role}>{role}</option>
                          ))}
                        </select>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <RoleBadge role={user.role} />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleSave(user.id)}
                          disabled={saving === user.id || user.id === 'staff-1'}
                          className={`p-2 rounded-lg transition-colors ${
                            saving === user.id 
                              ? 'text-cyan-400 bg-cyan-400/10 cursor-wait'
                              : 'text-gray-400 hover:text-white hover:bg-gray-700 disabled:opacity-30 disabled:cursor-not-allowed'
                          }`}
                          title="Save Changes"
                        >
                          {saving === user.id ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                        </button>
                        
                        <button
                          onClick={() => handleDelete(user.id)}
                          disabled={user.id === 'staff-1'}
                          className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                          title="Remove Staff"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {staff.length === 0 && (
             <div className="p-12 text-center text-gray-500">
                No staff members found.
             </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default StaffRoles;