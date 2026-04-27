"use client";
import { useState, useEffect } from "react";
import { 
  Users, 
  BookOpen, 
  ShoppingCart, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  Clock,
  MoreHorizontal,
  Plus,
  Loader2
} from "lucide-react";

export default function DashboardOverview() {
  const [stats, setStats] = useState({
    enrollments: 0,
    courses: 0,
    orders: 0,
    revenue: 0,
  });
  const [activity, setActivity] = useState([]);
  const [chartPoints, setChartPoints] = useState([]);
  const [loading, setLoading] = useState(true);

  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001";

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [ordersRes, coursesRes, auditRes] = await Promise.all([
        fetch(`${backendUrl}/v1/admin/orders`),
        fetch(`${backendUrl}/v1/admin/courses`),
        fetch(`${backendUrl}/v1/admin/audit`)
      ]);
      
      const orders = ordersRes.ok ? await ordersRes.json() : [];
      const courses = coursesRes.ok ? await coursesRes.json() : [];
      const audits = auditRes.ok ? await auditRes.json() : [];

      // Calculate stats
      const successfulOrders = orders.filter(o => o.status === 'paid' || o.status === 'SUCCESS');
      const revenue = successfulOrders.reduce((sum, order) => sum + (parseFloat(order.amount) || 0), 0);
      
      setStats({
        enrollments: successfulOrders.length, // Simulating enrollments as successful orders
        courses: courses.length,
        orders: orders.length,
        revenue: revenue
      });

      // Map audit logs to activity feed
      const mappedActivity = audits.slice(0, 5).map(log => ({
        user: log.actor || "System",
        type: log.action.replace(/_/g, ' ').toLowerCase(),
        course: log.entity_type,
        time: new Date(log.created_at).toLocaleString(),
        isMock: false
      }));

      setActivity(mappedActivity);

      // Generate dynamic chart data based on six months trailing
      const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const currentMonth = new Date().getMonth();
      const lastSixNames = [];
      const revenueBins = [0, 0, 0, 0, 0, 0];

      for (let i = 5; i >= 0; i--) {
        let m = currentMonth - i;
        if (m < 0) m += 12;
        lastSixNames.push(monthNames[m]);
      }

      successfulOrders.forEach(o => {
        const orderMonth = new Date(o.created_at).getMonth();
        let diff = currentMonth - orderMonth;
        if (diff < 0) diff += 12;
        if (diff < 6) {
          revenueBins[5 - diff] += parseFloat(o.amount) || 0;
        }
      });

      // Normalize bins into SVG coordinates
      const maxRev = Math.max(...revenueBins, 1);
      const points = revenueBins.map((rev, index) => {
        const x = (index / 5) * 800; // SVG Width: 800
        const y = 160 - ((rev / maxRev) * 120); // SVG Height: max 40 at peak, min 160 at 0
        return { x, y, label: lastSixNames[index], val: rev };
      });
      setChartPoints(points);

    } catch(e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Welcome Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Executive Dashboard</h1>
          <p className="text-slate-500 font-medium">Welcome back, Admin. Here's your business performance at a glance.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest bg-slate-100 px-3 py-1.5 rounded-full">Live Analytics</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Enrollments", value: stats.enrollments, trend: "+12%", icon: Users, color: "indigo" },
          { label: "Active Courses", value: stats.courses, trend: "New", icon: BookOpen, color: "emerald" },
          { label: "Total Orders", value: stats.orders, trend: "+8%", icon: ShoppingCart, color: "amber" },
          { label: "Revenue", value: `₹${stats.revenue.toLocaleString()}`, trend: "+24%", icon: TrendingUp, color: "rose" }
        ].map((item, i) => (
          <div key={i} className="group card-premium p-6 hover:-translate-y-1 transition-all duration-300">
            <div className="flex items-start justify-between">
              <div className={`p-3 rounded-2xl bg-${item.color}-50 text-${item.color}-600 group-hover:scale-110 transition-transform`}>
                <item.icon className="h-6 w-6" />
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                item.trend.includes('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-indigo-50 text-indigo-600'
              }`}>
                {item.trend}
              </span>
            </div>
            <div className="mt-4">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-tighter">{item.label}</h3>
              <p className="text-3xl font-black text-slate-900 mt-1">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Charts Section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card-premium p-8 h-full">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Revenue Trajectory</h3>
                <p className="text-sm text-slate-400">Monthly breakdown of student investments.</p>
              </div>
              <select className="bg-slate-50 border-none rounded-lg text-xs font-bold px-3 py-2 outline-none">
                <option>Last 6 Months</option>
                <option>Last Year</option>
              </select>
            </div>
            
            <div className="h-64 w-full relative group">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 800 200">
                <defs>
                  <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {chartPoints.length > 0 && (
                  <>
                    <path 
                      d={`M0,200 ${chartPoints.map(p => `L${p.x},${p.y}`).join(' ')} L800,200 Z`} 
                      fill="url(#gradient)"
                    />
                    <path 
                      d={`M${chartPoints[0].x},${chartPoints[0].y} ${chartPoints.slice(1).map(p => `L${p.x},${p.y}`).join(' ')}`} 
                      fill="none" 
                      stroke="#6366f1" 
                      strokeWidth="4"
                      strokeLinecap="round"
                      className="animate-chart-draw"
                    />
                    {chartPoints.map((p, i) => (
                      <g key={i}>
                        <circle cx={p.x} cy={p.y} r="6" fill="#6366f1" stroke="white" strokeWidth="2" className="cursor-pointer hover:r-8 transition-all" />
                      </g>
                    ))}
                  </>
                )}
              </svg>
              <div className="flex justify-between mt-6 text-[10px] font-bold text-slate-300 uppercase tracking-widest px-2">
                {chartPoints.map((p, i) => (
                  <span key={i}>{p.label}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="space-y-6">
          <div className="card-premium p-8">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Recent Activity</h3>
            <div className="space-y-6">
              {activity.length === 0 ? (
                <div className="text-sm text-slate-400 italic text-center py-4">No recent system activity.</div>
              ) : activity.map((act, i) => (
                <div key={i} className="flex gap-4 items-center group">
                  <div className="h-10 w-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-500 transition-colors font-bold text-sm">
                    {act.user[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-800 line-clamp-1">{act.user} <span className="font-normal text-slate-400 capitalize">{act.type.toLowerCase()}</span></p>
                    <p className="text-xs text-slate-400 line-clamp-1 capitalize">{act.course}</p>
                  </div>
                  <span className="text-[10px] font-bold text-slate-300 whitespace-nowrap">{act.time}</span>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-3 text-xs font-bold text-indigo-600 bg-indigo-50 rounded-xl hover:bg-indigo-100 transition-colors uppercase tracking-widest">
              View Audit Log
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
