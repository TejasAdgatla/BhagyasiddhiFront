"use client";
import { useState, useEffect } from "react";
import { 
  Users, 
  Search, 
  Filter,
  UserCheck,
  Shield,
  Phone,
  Calendar,
  MoreVertical,
  Loader2,
  Trash2,
  Key,
  BookPlus,
  X
} from "lucide-react";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showManageModal, setShowManageModal] = useState(false);
  const [newPass, setNewPass] = useState("");
  
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001";

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${backendUrl}/v1/admin/users`);
      const data = await res.json();
      setUsers(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this seeker forever?")) return;
    try {
      await fetch(`${backendUrl}/v1/admin/users/${id}`, { method: 'DELETE' });
      fetchUsers();
    } catch (e) { alert("Failed to delete"); }
  };

  const handleChangePass = async () => {
    if (!newPass) return;
    try {
      await fetch(`${backendUrl}/v1/admin/users/${selectedUser.id}/password`, { 
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ newPassword: newPass })
      });
      alert("Password updated successfully");
      setShowManageModal(false);
      setNewPass("");
    } catch (e) { alert("Failed to update password"); }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between px-2">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Student Directory</h1>
          <p className="text-slate-500 font-medium">Manage student identities and course enrollments.</p>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-8 border-b border-slate-100 flex items-center justify-between gap-4">
           <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input type="text" placeholder="Search by phone or name..." className="w-full bg-slate-50 border-none rounded-2xl pl-10 pr-6 py-2.5 text-sm outline-none focus:ring-4 focus:ring-indigo-500/5 transition-all font-medium" />
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Seeker</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Phone Number</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Registered</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr><td colSpan="4" className="px-8 py-20 text-center"><Loader2 className="h-6 w-6 animate-spin mx-auto text-indigo-500" /></td></tr>
              ) : users.map((u) => (
                <tr key={u.id} className="group hover:bg-slate-50/50 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-xs">{u.full_name[0]}</div>
                      <div>
                        <p className="text-sm font-bold text-slate-800">{u.full_name}</p>
                        <p className="text-[10px] text-slate-400 font-medium tracking-tight">UID: {u.id.substring(0, 12)}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                     <p className="text-xs font-bold text-slate-600 flex items-center gap-2"><Phone className="h-3 w-3 text-slate-400" /> {u.phone}</p>
                  </td>
                  <td className="px-8 py-6 text-xs text-slate-500 font-medium">
                     {new Date(u.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-8 py-6">
                     <div className="flex items-center gap-2">
                        <button 
                          onClick={() => { setSelectedUser(u); setShowManageModal(true); }}
                          className="h-8 w-8 flex items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition-colors"
                        >
                           <Key className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleDelete(u.id)}
                          className="h-8 w-8 flex items-center justify-center rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                        >
                           <Trash2 className="h-4 w-4" />
                        </button>
                     </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MANAGE MODAL */}
      {showManageModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
           <div className="bg-white w-full max-w-sm rounded-[2rem] shadow-2xl p-8 relative">
              <button onClick={() => setShowManageModal(false)} className="absolute top-6 right-6 text-slate-300 hover:text-slate-600"><X /></button>
              <h3 className="text-xl font-black mb-1">Manage Student</h3>
              <p className="text-sm text-slate-500 mb-8">{selectedUser?.full_name}</p>
              
              <div className="space-y-6">
                 <div>
                    <label className="text-[10px] font-black uppercase text-slate-400 mb-2 block">Reset Password</label>
                    <input 
                       type="password" 
                       placeholder="Enter new password"
                       className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                       value={newPass}
                       onChange={(e) => setNewPass(e.target.value)}
                    />
                    <button 
                       onClick={handleChangePass}
                       className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold text-sm mt-3 hover:bg-indigo-700 transition-colors"
                    >
                       Update Password
                    </button>
                 </div>
                 
                 <div className="pt-6 border-t border-slate-100 uppercase">
                    <label className="text-[10px] font-black uppercase text-slate-400 mb-3 block text-center">Enrollment Controls</label>
                    <button className="w-full border border-slate-200 text-slate-600 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-slate-50">
                       <BookPlus className="h-4 w-4" /> Manual Enrollment
                    </button>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
}
