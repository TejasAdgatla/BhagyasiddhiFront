"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  BarChart3, 
  GraduationCap, 
  ShoppingBag, 
  CreditCard, 
  Users,
  Settings, 
  Cloud,
  LogOut,
  ChevronRight
} from "lucide-react";

export default function Sidebar({ onClose }) {
  const pathname = usePathname();

  const links = [
    { name: "Overview", href: "/dashboard", icon: BarChart3 },
    { name: "Students", href: "/dashboard/users", icon: Users },
    { name: "Courses", href: "/dashboard/courses", icon: GraduationCap },
    { name: "Products", href: "/dashboard/products", icon: ShoppingBag },
    { name: "Orders", href: "/dashboard/orders", icon: CreditCard },
    { name: "Global Settings", href: "/dashboard/settings", icon: Settings },
  ];

  return (
    <div className="flex h-screen w-72 flex-col border-r border-slate-200 bg-white px-4 py-8">
      {/* Brand Logo */}
      <div className="mb-10 flex items-center gap-3 px-3">
        <div className="h-12 w-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-100 transform rotate-3 hover:rotate-0 transition-transform cursor-pointer">
          <BarChart3 className="h-6 w-6" />
        </div>
        <div className="flex flex-col">
          <h1 className="text-xl font-black text-slate-800 leading-tight tracking-tighter" style={{ fontFamily: 'Outfit' }}>Bhagyasiddhi</h1>
          <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest -mt-0.5">Management</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = link.href === "/dashboard" 
            ? pathname === "/dashboard" 
            : pathname.startsWith(link.href);
          return (
            <Link
              key={link.name}
              href={link.href}
              onClick={onClose}
              className={`group flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                isActive 
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100" 
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`h-5 w-5 ${isActive ? "text-white" : "text-slate-400 group-hover:text-slate-900"}`} />
                {link.name}
              </div>
              {isActive && <ChevronRight className="h-4 w-4" />}
            </Link>
          );
        })}
      </nav>

      {/* User Session Info */}
      <div className="mt-auto border-t border-slate-100 pt-6">
        <div className="mb-4 flex items-center gap-3 px-3">
          <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 font-bold border border-slate-200">
            A
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-slate-700">Admin</span>
            <span className="text-xs text-slate-400">admin@bhagyasiddhi.com</span>
          </div>
        </div>
        <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-500 hover:bg-rose-50 hover:text-rose-600 transition-colors">
          <LogOut className="h-5 w-5" />
          Sign Out
        </button>
      </div>
    </div>
  );
}
