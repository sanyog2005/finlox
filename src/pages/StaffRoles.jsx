import React, { useState } from 'react';
// import { mockStaffData } from '../data/mockData'; // This file is self-contained
import { Save, Loader2, UserPlus, Trash2 } from 'lucide-react';

// --- MOCK DATA ---
const mockStaffData = [
  { id: 'staff-1', email: 'admin@finlox.com', role: 'Admin' },
  { id: 'staff-2', email: 'support@finlox.com', role: 'Support' },
  { id: 'staff-3', email: 'dev@finlox.com', role: 'Developer' },
  { id: 'staff-4', email: 'support-2@finlox.com', role: 'Support' },
];
// -------------------

function StaffRoles() {
  const [staff, setStaff] = useState(mockStaffData);
  const [saving, setSaving] = useState(null); // Tracks which user is being saved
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
    // Simulate an API call to save the role change
    setSaving(id);
    setTimeout(() => {
      setSaving(null);
      // You would normally refetch or confirm save here
    }, 1000);
  };

  const handleDelete = (id) => {
    if (id === 'staff-1') {
      // In a real app, you'd show a modal
      console.error("Cannot delete primary admin account.");
      return;
    }
    setStaff(staff.filter(user => user.id !== id));
  };

  const handleAddNewStaff = (e) => {
    e.preventDefault();
    if (!newEmail) return;
    const newUser = {
      id: `staff-${Date.now()}`,
      email: newEmail,
      role: newRole,
    };
    setStaff([newUser, ...staff]); // Add new user to the top of the list
    setNewEmail('');
    setNewRole('Support');
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-semibold text-black ">
        Staff Role Management
      </h1>

      {/* Add New Staff Form */}
      <form onSubmit={handleAddNewStaff} className="rounded-lg border border-gray-700 bg-gray-800 p-6 shadow-lg">
        <h2 className="text-xl font-semibold text-white mb-4">Add New Staff</h2>
        <div className="flex flex-col md:flex-row md:items-end gap-4">
          <div className="flex-1">
            <label htmlFor="newEmail" className="block text-sm font-medium text-gray-300">Email</label>
            <input
              type="email"
              id="newEmail"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              required
              placeholder="new.staff@finlox.com"
              className="mt-1 block w-full rounded-md border-gray-600 bg-gray-700 text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            />
          </div>
          <div className="flex-1">
            <label htmlFor="newRole" className="block text-sm font-medium text-gray-300">Role</label>
            <select
              id="newRole"
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-600 bg-gray-700 text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            >
              {roles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="flex h-10 items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            <UserPlus size={18} className="mr-2" />
            Add Staff
          </button>
        </div>
      </form>

      {/* Staff List Table */}
      <div className="overflow-hidden rounded-lg border border-gray-700 bg-gray-800 shadow-lg">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-700">
            <thead className="bg-gray-700">
              <tr>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-300"
                >
                  User
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-300"
                >
                  Role
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-300"
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800 bg-gray-900">
              {staff.map((user) => (
                <tr key={user.id} className="hover:bg-gray-700">
                  <td className="whitespace-nowrap px-6 py-4">
                    <div className="text-sm font-medium text-white">
                      {user.email}
                    </div>
                    <div className="text-xs text-gray-400">ID: {user.id}</div>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <select
                      value={user.role}
                      onChange={(e) => handleRoleChange(user.id, e.target.value)}
                      className="rounded-md border-gray-600 bg-gray-800 text-white shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                      disabled={user.id === 'staff-1'}
                    >
                      {roles.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleSave(user.id)}
                        disabled={saving === user.id || user.id === 'staff-1'}
                        className="flex w-24 items-center justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-white hover:bg-indigo-700 disabled:opacity-50"
                      >
                        {saving === user.id ? (
                          <Loader2 size={18} className="animate-spin" />
                        ) : (
                          <Save size={18} className="mr-2" />
                        )}
                        {saving === user.id ? '' : 'Save'}
                      </button>
                      <button
                        onClick={() => handleDelete(user.id)}
                        disabled={user.id === 'staff-1'}
                        className="flex items-center justify-center rounded-md bg-red-600 p-1.5 text-white hover:bg-red-700 disabled:opacity-50"
                        title="Delete Staff Member"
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
      </div>
    </div>
  );
}

export default StaffRoles;