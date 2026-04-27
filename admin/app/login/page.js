"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  BarChart3, 
  ShieldCheck, 
  ArrowRight, 
  Lock, 
  Smartphone,
  Loader2,
  Sparkles
} from "lucide-react";

export default function LoginPage() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, password }),
      });

      if (res.ok) {
        router.push("/dashboard");
      } else {
        const data = await res.json();
        setError(data.error || "Access Denied: Invalid Authentication Payload.");
      }
    } catch (err) {
      setError("Infrastructure Connection Failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#060B18] flex items-center justify-center p-6 font-sans relative overflow-hidden">
      {/* Cosmic Background */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-indigo-900 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 opacity-20" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-indigo-800 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2 opacity-20" />

      <div className="w-full max-w-lg relative">
        <div className="bg-white/5 backdrop-blur-xl rounded-[2.5rem] shadow-2xl border border-white/10 p-12 space-y-10">
          
          {/* Brand Header */}
          <div className="text-center space-y-4">
            <div 
               className="h-20 w-20 rounded-3xl mx-auto flex items-center justify-center text-indigo-100 shadow-2xl transform rotate-6 hover:rotate-0 transition-transform duration-500"
               style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <BarChart3 className="h-10 w-10" />
            </div>
            <div>
              <h1 className="text-4xl font-black text-white tracking-tighter" style={{ fontFamily: 'Outfit' }}>Bhagyasiddhi</h1>
              <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mt-1">Management Portal</p>
            </div>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
              <ShieldCheck className="h-5 w-5 text-red-400" />
              <p className="text-xs font-bold text-red-200">{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-4">
              <div className="relative group">
                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-indigo-400 transition-colors">
                  <Smartphone className="h-5 w-5" />
                </div>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-white/5 border-2 border-white/5 rounded-2xl pl-16 pr-6 py-5 text-sm font-bold text-white focus:bg-white/10 focus:border-indigo-400 focus:ring-8 focus:ring-indigo-500/5 outline-none transition-all placeholder:text-white/20"
                  placeholder="Admin Phone Number"
                />
              </div>

              <div className="relative group">
                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-indigo-400 transition-colors">
                  <Lock className="h-5 w-5" />
                </div>
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border-2 border-white/5 rounded-2xl pl-16 pr-6 py-5 text-sm font-bold text-white focus:bg-white/10 focus:border-indigo-400 focus:ring-8 focus:ring-indigo-500/5 outline-none transition-all placeholder:text-white/20"
                  placeholder="Secret Access Key"
                />
              </div>
            </div>

            <button
              disabled={loading}
              type="submit"
              className="w-full bg-indigo-600 text-white rounded-[1.25rem] py-5 font-black text-lg shadow-2xl shadow-indigo-500/30 hover:bg-indigo-700 hover:-translate-y-1 active:scale-95 transition-all flex items-center justify-center gap-3 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-shimmer" />
              {loading ? (
                <Loader2 className="h-6 w-6 animate-spin" />
              ) : (
                <>
                  Enter Dashboard <ArrowRight className="h-5 w-5" />
                </>
              )}
            </button>
          </form>

          <div className="pt-6 border-t border-white/5 text-center">
            <p className="text-[10px] font-black text-white/10 uppercase tracking-[0.2em] flex items-center justify-center gap-2">
              <Sparkles className="h-3 w-3" /> Secure Node by Bhagyasiddhi
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
