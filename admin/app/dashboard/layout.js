"use client";
import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import { Menu } from "lucide-react";

export default function DashboardLayout({ children }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex flex-col lg:flex-row h-screen overflow-hidden bg-[#FAFBFF]">
      {/* Mobile Header */}
      <div className="lg:hidden flex items-center justify-between p-4 border-b border-slate-200 bg-white shrink-0">
        <h1 className="text-xl font-black text-slate-800" style={{ fontFamily: 'Outfit' }}>Bhagyasiddhi</h1>
        <button 
          onClick={() => setIsMobileMenuOpen(true)}
          className="p-2 bg-slate-50 text-slate-600 rounded-xl"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <div className={`fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 lg:relative lg:translate-x-0 ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <Sidebar onClose={() => setIsMobileMenuOpen(false)} />
      </div>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto px-4 lg:px-10 py-6 lg:py-12 scroll-smooth w-full">
        <div className="mx-auto max-w-6xl animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
          {children}
        </div>
      </main>
    </div>
  );
}
