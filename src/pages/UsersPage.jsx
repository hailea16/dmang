import React, { useState, useMemo, useEffect } from "react";
import { Search, PlusCircle, Edit2, Trash2 } from "lucide-react";
import { v4 as uuidv4 } from "uuid";

export const UsersPage = ({ users, setUsers }) => {
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", role: "User" });

  const filtered = useMemo(() => users.filter((u) => u.name.toLowerCase().includes(query.toLowerCase()) || u.email.toLowerCase().includes(query.toLowerCase())), [users, query]);

  useEffect(() => {
    if (editing) setForm({ name: editing.name, email: editing.email, role: editing.role });
  }, [editing]);

  const createUser = () => {
    const newUser = { id: uuidv4(), ...form, lastActive: new Date().toISOString().split("T")[0] };
    setUsers((s) => [newUser, ...s]);
    setForm({ name: "", email: "", role: "User" });
  };

  const saveEdit = () => {
    setUsers((s) => s.map((u) => (u.id === editing.id ? { ...u, ...form } : u)));
    setEditing(null);
  };

  const removeUser = (id) => setUsers((s) => s.filter((u) => u.id !== id));

  // Function to get role color classes
  const getRoleColor = (role) => {
    switch (role.toLowerCase()) {
      case "admin":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "manager":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      case "user":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Search className="w-5 h-5 text-slate-400" />
          <input 
            value={query} 
            onChange={(e) => setQuery(e.target.value)} 
            placeholder="Search users..." 
            className="px-3 py-2 rounded-lg border dark:border-slate-600 dark:bg-slate-700 dark:text-white" 
          />
        </div>
        <div className="flex items-center space-x-2">
          <input 
            className="px-3 py-2 rounded-lg border dark:border-slate-600 dark:bg-slate-700 dark:text-white" 
            placeholder="Name" 
            value={form.name} 
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} 
          />
          <input 
            className="px-3 py-2 rounded-lg border dark:border-slate-600 dark:bg-slate-700 dark:text-white" 
            placeholder="Email" 
            value={form.email} 
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} 
          />
          <select 
            className="px-3 py-2 rounded-lg border dark:border-slate-600 dark:bg-slate-700 dark:text-white" 
            value={form.role} 
            onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
          >
            <option>Admin</option>
            <option>Manager</option>
            <option>User</option>
          </select>
          <button 
            onClick={editing ? saveEdit : createUser} 
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center gap-2 transition-colors"
          >
            <PlusCircle className="w-4 h-4" /> {editing ? "Save" : "Add"}
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm p-4 overflow-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-sm text-slate-500 dark:text-slate-400">
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Role</th>
              <th className="p-3">Last Active</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.id} className="border-t dark:border-slate-700">
                <td className="p-3 text-slate-900 dark:text-white">{u.name}</td>
                <td className="p-3 text-slate-900 dark:text-white">{u.email}</td>
                <td className="p-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getRoleColor(u.role)}`}>
                    {u.role}
                  </span>
                </td>
                <td className="p-3 text-slate-900 dark:text-white">{u.lastActive}</td>
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => setEditing(u)} 
                      className="px-3 py-1 rounded-lg border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2 transition-colors"
                    >
                      <Edit2 className="w-4 h-4"/> Edit
                    </button>
                    <button 
                      onClick={() => removeUser(u.id)} 
                      className="px-3 py-1 rounded-lg border border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2 transition-colors"
                    >
                      <Trash2 className="w-4 h-4"/> Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};