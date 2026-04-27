"use client";
import { useState, useEffect } from "react";
import { 
  ShoppingCart, 
  Search, 
  Filter,
  CheckCircle2,
  Clock,
  XCircle,
  MoreHorizontal,
  ChevronRight,
  Loader2,
  ArrowUpRight,
  TrendingUp,
  CreditCard,
  User,
  Calendar
} from "lucide-react";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastSync, setLastSync] = useState("");
  
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001";

  useEffect(() => {
    fetchOrders();
    setLastSync(new Date().toLocaleString());
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${backendUrl}/v1/admin/orders`);
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    window.open(`${backendUrl}/v1/admin/orders/export`, '_blank');
  };

  // Compute Live Stats
  const successfulOrders = orders.filter(o => o.status === 'paid' || o.status === 'SUCCESS');
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'ACTIVE');
  
  const totalRevenue = successfulOrders.reduce((sum, o) => sum + (parseFloat(o.amount) || 0), 0);
  const totalPending = pendingOrders.reduce((sum, o) => sum + (parseFloat(o.amount) || 0), 0);
  const successRate = orders.length > 0 ? (successfulOrders.length / orders.length) * 100 : 0;
  const avgTicket = successfulOrders.length > 0 ? totalRevenue / successfulOrders.length : 0;
  
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between px-2">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Transaction Ledger</h1>
          <p className="text-slate-500 font-medium">Real-time audit of course enrollments and product sales across India.</p>
        </div>
        <div className="flex gap-3">
           <button 
             onClick={() => window.location.href = '/dashboard/orders/verifications'}
             className="btn-primary bg-indigo-600 text-white px-6 font-bold flex items-center gap-2"
           >
             <CreditCard className="h-4 w-4" /> UPI Verifications
             {orders.filter(o => o.status === 'manual_verification').length > 0 && (
               <span className="bg-white text-indigo-600 rounded-full px-1.5 py-0.5 text-[10px] font-black">
                 {orders.filter(o => o.status === 'manual_verification').length}
               </span>
             )}
           </button>
           <button 
             onClick={handleExport}
             className="btn-ghost bg-white border-slate-200 text-slate-600 px-6 font-bold flex items-center gap-2"
           >
             <ArrowUpRight className="h-4 w-4" /> Export CSV
           </button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
         {[
           { label: "Total Revenue", value: `₹${totalRevenue.toLocaleString()}`, trend: "Live", color: "indigo" },
           { label: "Processing", value: `₹${totalPending.toLocaleString()}`, trend: `${pendingOrders.length} Active`, color: "amber" },
           { label: "Success Rate", value: `${successRate.toFixed(1)}%`, trend: "Global", color: "emerald" },
           { label: "Avg Ticket", value: `₹${avgTicket.toLocaleString(undefined, {maximumFractionDigits: 0})}`, trend: "Market", color: "rose" }
         ].map((stat, i) => (
           <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm overflow-hidden relative">
              <div className={`absolute top-0 right-0 w-24 h-24 bg-${stat.color}-50 rounded-full translate-x-12 -translate-y-12 opacity-50`} />
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-2">{stat.label}</p>
              <div className="flex items-end justify-between relative">
                 <p className="text-2xl font-black text-slate-900 leading-none tracking-tight">{stat.value}</p>
                 <span className={`text-[10px] font-black bg-${stat.color}-50 text-${stat.color}-600 px-2 py-0.5 rounded-full`}>{stat.trend}</span>
              </div>
           </div>
         ))}
      </div>

      {/* Ledger Table */}
      <div className="bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-8 border-b border-slate-100 flex items-center justify-between">
           <div className="flex gap-4 items-center">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input type="text" placeholder="Search orders..." className="bg-slate-50 border-none rounded-2xl pl-10 pr-6 py-2.5 text-sm outline-none focus:ring-4 focus:ring-indigo-500/5 transition-all font-medium" />
              </div>
              <button className="h-10 w-10 flex items-center justify-center bg-slate-50 rounded-2xl text-slate-400 hover:text-indigo-600 transition-all font-bold">
                <Filter className="h-4 w-4" />
              </button>
           </div>
           <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Live Sync: {lastSync}</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap lg:whitespace-normal">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Transaction ID</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Student/Buyer</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Product Entity</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Amount</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {orders.map((o) => (
                <tr key={o.id} className="group hover:bg-slate-50/50 transition-colors">
                  <td className="px-8 py-6 font-mono text-xs font-bold text-slate-500">{o.id}</td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 border border-slate-200 font-bold text-xs uppercase shrink-0">
                        {o.user_id ? o.user_id.substring(0, 2) : "GU"}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-800">{o.user_id || "Guest User"}</p>
                        <p className="text-[10px] text-slate-400 font-medium">Guest</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-lg">ID: {o.item_id}</span>
                  </td>
                  <td className="px-8 py-6">
                     <p className="text-sm font-black text-slate-900">₹{o.amount.toLocaleString()}</p>
                  </td>
                  <td className="px-8 py-6">
                    <div className={`flex items-center gap-2 w-fit px-3 py-1 rounded-full border text-[10px] font-black uppercase tracking-widest ${
                      o.status === "paid" || o.status === "SUCCESS" ? "bg-emerald-50 text-emerald-600 border-emerald-100" :
                      o.status === "pending" || o.status === "ACTIVE" ? "bg-amber-50 text-amber-600 border-amber-100" :
                      "bg-rose-50 text-rose-600 border-rose-100"
                    }`}>
                      {o.status === "paid" || o.status === "SUCCESS" ? <CheckCircle2 className="h-3 w-3 shrink-0" /> : null}
                      {o.status === "pending" && !o.cashfree_order_id?.startsWith("MANUAL_") ? <Clock className="h-3 w-3 shrink-0" /> : null}
                      {o.cashfree_order_id?.startsWith("MANUAL_") && <Search className="h-3 w-3 shrink-0" />}
                      {(o.status === "failed" || o.status === "FAILED") && <XCircle className="h-3 w-3 shrink-0" />}
                      {o.status === "paid" || o.status === "SUCCESS" ? (o.status === "SUCCESS" ? "SUCCESS" : "PAID") : 
                       o.cashfree_order_id?.startsWith("MANUAL_") ? "Awaiting Review" : o.status}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{new Date(o.created_at).toLocaleString()}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-8 border-t border-slate-100 bg-slate-50/30 flex items-center justify-center">
            <button onClick={handleExport} className="text-xs font-black text-indigo-600 uppercase tracking-widest hover:underline">Download Detailed Financial Report</button>
        </div>
      </div>
    </div>
  );
}
