"use client";
import { useState, useEffect } from "react";
import { 
  ShieldCheck, 
  XCircle, 
  CheckCircle2, 
  Loader2, 
  ChevronLeft,
  Smartphone,
  BookOpen,
  Calendar,
  CreditCard,
  User,
  Trash2
} from "lucide-react";

export default function UPIVerificationsPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);
  
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001";

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${backendUrl}/v1/admin/orders/pending-verifications`);
      if (res.ok) {
        const data = await res.json();
        setRequests(data);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (orderId, action) => {
    setProcessingId(orderId);
    try {
      const res = await fetch(`${backendUrl}/v1/admin/orders/process-verification`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ order_id: orderId, action })
      });
      
      if (res.ok) {
        setRequests(prev => prev.filter(r => r.id !== orderId));
      }
    } finally {
      setProcessingId(null);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between px-2">
        <div className="flex items-center gap-4">
           <button 
             onClick={() => window.location.href = '/dashboard/orders'}
             className="h-12 w-12 flex items-center justify-center bg-white border border-slate-200 rounded-2xl text-slate-400 hover:text-indigo-600 transition-all font-bold shadow-sm"
           >
             <ChevronLeft className="h-5 w-5" />
           </button>
           <div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">UPI Verification Center</h1>
              <p className="text-slate-500 font-medium text-sm">Audit manual payment claims and unlock sacred access.</p>
           </div>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
           <Loader2 className="h-10 w-10 text-indigo-600 animate-spin" />
           <p className="font-black text-slate-400 uppercase tracking-widest text-[10px]">Scanning Ledger...</p>
        </div>
      ) : requests.length === 0 ? (
        <div className="bg-white rounded-[2.5rem] border border-slate-200 p-24 text-center space-y-4">
           <div className="h-20 w-20 bg-emerald-50 text-emerald-600 rounded-3xl flex items-center justify-center mx-auto border border-emerald-100">
              <ShieldCheck className="h-10 w-10" />
           </div>
           <h2 className="text-2xl font-black text-slate-900 tracking-tight">Audit Complete</h2>
           <p className="text-slate-500 max-w-sm mx-auto font-medium">All UPI claims have been processed. The sanctuary is synchronized.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
           {requests.map((req) => (
             <div key={req.id} className="bg-white rounded-[2rem] border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="p-8 space-y-6">
                   {/* Item Header */}
                   <div className="flex justify-between items-start">
                      <div className="space-y-1">
                         <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full uppercase tracking-widest">
                           {req.item_type} Claim
                         </span>
                         <h3 className="text-xl font-black text-slate-900 tracking-tight">Course: {req.item_id}</h3>
                      </div>
                      <p className="text-2xl font-black text-emerald-600 tracking-tighter">₹{req.amount.toLocaleString()}</p>
                   </div>

                   {/* User Profile */}
                   <div className="bg-slate-50 rounded-2xl p-6 space-y-4">
                      <div className="flex items-center gap-4">
                         <div className="h-12 w-12 bg-white rounded-xl border border-slate-200 flex items-center justify-center text-slate-400">
                            <User className="h-6 w-6" />
                         </div>
                         <div>
                            <p className="text-sm font-black text-slate-900">{req.users?.full_name || "Unknown Seeker"}</p>
                            <p className="text-xs font-bold text-slate-400">{req.users?.phone || "No Phone Registered"}</p>
                         </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                         <div className="flex items-center gap-2 text-slate-500">
                            <Calendar className="h-4 w-4" />
                            <span className="text-[10px] font-bold uppercase tracking-wider">{new Date(req.created_at).toLocaleDateString()}</span>
                         </div>
                         <div className="flex items-center gap-2 text-slate-500">
                            <Smartphone className="h-4 w-4" />
                            <span className="text-[10px] font-bold uppercase tracking-wider">{req.cashfree_order_id}</span>
                         </div>
                      </div>
                   </div>

                   {/* Actions */}
                   <div className="flex gap-4 pt-2">
                      <button 
                        disabled={processingId === req.id}
                        onClick={() => handleAction(req.id, 'accept')}
                        className="flex-1 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white h-14 rounded-2xl font-black flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-600/20"
                      >
                         {processingId === req.id ? <Loader2 className="h-5 w-5 animate-spin" /> : <CheckCircle2 className="h-5 w-5" />}
                         APPROVE
                      </button>
                      <button 
                        disabled={processingId === req.id}
                        onClick={() => handleAction(req.id, 'decline')}
                        className="w-14 h-14 bg-rose-50 hover:bg-rose-100 disabled:opacity-50 text-rose-600 border border-rose-100 rounded-2xl flex items-center justify-center transition-all"
                      >
                         <Trash2 className="h-5 w-5" />
                      </button>
                   </div>
                </div>
             </div>
           ))}
        </div>
      )}
    </div>
  );
}
