"use client";
import { useState } from "react";
import { X, Lock, User, Smartphone, Loader2, ArrowRight, Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function AuthModal({ isOpen, onClose }) {
  const [mode, setMode] = useState("login"); // login | register
  const [formData, setFormData] = useState({
    password: "",
    full_name: "",
    phone: ""
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();

  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001";

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const endpoint = mode === "login" ? "/v1/auth/login" : "/v1/auth/register";
      
      const payload = { 
        ...formData,
        phone: formData.phone.replace(/\D/g, '')
      };

      const res = await fetch(`${backendUrl}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Authentication failed");

      login(data.user, data.token);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#060B18]/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-sm rounded-[2.5rem] bg-gradient-to-b from-[#0E1527] to-[#060B18] border border-white/10 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 h-10 w-10 rounded-full border border-white/10 hover:bg-white/5 flex items-center justify-center text-white/40 transition-colors z-10"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="p-10">
          <div className="text-center mb-10">
             <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-gold/20 bg-gold/5">
                <Lock className="h-3 w-3 text-gold" />
                <span className="text-[9px] font-ui tracking-[0.2em] font-bold text-gold uppercase">
                   Sacred Access
                </span>
             </div>
            <h2 className="text-3xl font-display text-white italic">
              {mode === "login" ? "Divine Login" : "New Seeker"}
            </h2>
            <p className="text-xs font-ui text-white/40 mt-3 tracking-wide">
              {mode === "login" ? "Enter your phone number & password" : "Create your account via phone number"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "register" && (
              <div className="relative group">
                <div className="absolute inset-0 bg-white/5 rounded-2xl border border-white/5 transition-all group-within:border-gold/30" />
                <div className="relative flex flex-col px-6 py-3">
                  <span className="text-[8px] font-ui font-black tracking-widest text-gold mb-1 uppercase">Full Name</span>
                  <div className="flex items-center gap-3">
                    <User className="h-3.5 w-3.5 text-white/20" />
                    <input
                      required
                      type="text"
                      placeholder="Your Name"
                      className="bg-transparent border-none p-0 text-white font-ui text-sm focus:ring-0 outline-none w-full placeholder:text-white/10"
                      value={formData.full_name}
                      onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="relative group">
              <div className="absolute inset-0 bg-white/5 rounded-2xl border border-white/5 transition-all group-within:border-gold/30" />
              <div className="relative flex flex-col px-6 py-3">
                <span className="text-[8px] font-ui font-black tracking-widest text-gold mb-1 uppercase">Phone Number</span>
                <div className="flex items-center gap-3">
                  <Smartphone className="h-3.5 w-3.5 text-white/20" />
                  <div className="flex items-center gap-2 flex-1">
                    <span className="text-white/40 text-sm font-ui">+91</span>
                    <input
                      required
                      type="tel"
                      maxLength={10}
                      placeholder="00000 00000"
                      className="bg-transparent border-none p-0 text-white font-ui text-sm focus:ring-0 outline-none w-full placeholder:text-white/10"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-white/5 rounded-2xl border border-white/5 transition-all group-within:border-gold/30" />
              <div className="relative flex flex-col px-6 py-3">
                <span className="text-[8px] font-ui font-black tracking-widest text-gold mb-1 uppercase">Secure Password</span>
                <div className="flex items-center gap-3">
                  <Lock className="h-3.5 w-3.5 text-white/20" />
                  <input
                    required
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    className="bg-transparent border-none p-0 text-white font-ui text-sm focus:ring-0 outline-none w-full placeholder:text-white/10 flex-1"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-white/20 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </div>

            {error && (
              <p className="text-[10px] font-ui font-bold text-red-400 text-center uppercase tracking-tighter">
                {error}
              </p>
            )}

            <button
              disabled={loading}
              className="w-full relative group overflow-hidden rounded-2xl p-px mt-6"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-gold/50 via-gold-bright to-gold/50 animate-shimmer" />
              <div className="relative flex items-center justify-center gap-3 bg-[#060B18] py-4 rounded-[15px] transition-colors group-hover:bg-transparent">
                {loading ? (
                  <Loader2 className="h-5 w-5 animate-spin text-gold" />
                ) : (
                  <>
                    <span className="font-ui font-bold text-white tracking-widest uppercase text-xs">
                      {mode === "login" ? "Sign In" : "Join Ecosystem"}
                    </span>
                    <ArrowRight className="h-4 w-4 text-gold" />
                  </>
                )}
              </div>
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-[10px] font-ui uppercase tracking-widest text-white/30">
              {mode === "login" ? "New here?" : "Already a seeker?"}
              <button 
                onClick={() => setMode(mode === "login" ? "register" : "login")}
                className="ml-2 font-black text-gold hover:text-white transition-colors"
              >
                {mode === "login" ? "Create Account" : "Access Portal"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
