"use client";
import React, { useState, useEffect } from "react";
import {
  ShoppingCart,
  CheckCircle,
  AlertCircle,
  Loader2,
  Smartphone,
  QrCode,
  X,
  ExternalLink,
  ShieldCheck,
  ChevronRight
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

// Replace with real business VPA
const UPI_VPA = "9561965946@kotak811";
const PAYEE_NAME = "Pritee Deepak Panchal";

export default function CheckoutButton({ itemId, itemType, itemTitle, price, isCourse, isEnrolled }) {
  const [status, setStatus] = useState("idle"); // idle | loading | paying | success | error
  const [showModal, setShowModal] = useState(false);
  const [orderData, setOrderData] = useState(null);
  const [qrUrl, setQrUrl] = useState("");
  const [message, setMessage] = useState("");
  const { user } = useAuth();

  const DEMO_USER_ID = "00000000-0000-0000-0000-000000000001";

  useEffect(() => {
    if (orderData) {
      // Construct UPI URI
      const upiUri = `upi://pay?pa=${UPI_VPA}&pn=${encodeURIComponent(PAYEE_NAME)}&am=${orderData.amount}&cu=INR&tn=${encodeURIComponent(orderData.order_id)}`;
      // Generate QR URL using a clean API
      setQrUrl(`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(upiUri)}`);
    }
  }, [orderData]);

  if (isEnrolled) {
    return (
      <div className="space-y-4">
        <div className="card-luxury p-5 flex items-start gap-4" style={{ background: "rgba(201,168,76,0.05)" }}>
          <CheckCircle className="h-6 w-6 text-gold mt-1 shrink-0" />
          <div>
            <p className="text-white/90 font-medium font-ui">Subscription Active</p>
            <p className="text-white/40 text-xs mt-1">You already have full access to this content.</p>
          </div>
        </div>
        <button
          onClick={() => window.scrollTo({ top: 900, behavior: 'smooth' })}
          className="btn-primary w-full py-5 text-base"
        >
          Begin Masterclass <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    );
  }

  const handleInitOrder = async () => {
    setStatus("loading");
    try {
      const token = localStorage.getItem("bs_token");
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": token ? `Bearer ${token}` : ""
        },
        body: JSON.stringify({
          item_id: itemId,
          item_type: itemType,
          user_id: user ? user.id : DEMO_USER_ID,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed; check console.");

      setOrderData(data);
      setStatus("paying");
      setShowModal(true);
    } catch (err) {
      console.error(err);
      setStatus("error");
      setMessage(err.message);
    }
  };

  const currentUpiUri = orderData ? `upi://pay?pa=${UPI_VPA}&pn=${encodeURIComponent(PAYEE_NAME)}&am=${orderData.amount}&cu=INR&tn=${encodeURIComponent(orderData.order_id)}` : "";

  return (
    <>
      <div className="space-y-4">
        <button
          onClick={handleInitOrder}
          disabled={status === "loading"}
          className="group relative w-full overflow-hidden rounded-2xl p-px transition-all duration-300 hover:scale-[1.02]"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-gold/50 via-gold-bright to-gold/50 animate-shimmer" />
          <div className="relative flex items-center justify-center gap-3 bg-[#060B18] py-5 px-8 rounded-[15px] transition-colors group-hover:bg-transparent">
            {status === "loading" ? (
              <Loader2 className="h-5 w-5 animate-spin text-gold" />
            ) : (
              <ShoppingCart className="h-5 w-5 text-gold" />
            )}
            <span className="font-ui font-bold text-white tracking-wide uppercase text-sm">
              {status === "loading" ? "Initializing..." : `Pay ₹${parseFloat(price).toLocaleString("en-IN")}`}
            </span>
          </div>
        </button>

        <div className="flex items-center justify-center gap-4 py-2 border-t border-white/5">
          <div className="flex items-center gap-1.5 grayscale opacity-40">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span className="text-[10px] uppercase font-ui tracking-widest text-white">Secure UPI Payment</span>
          </div>
        </div>

        {status === "error" && (
          <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/5 flex items-start gap-3">
            <AlertCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
            <p className="text-xs text-red-400 leading-relaxed font-sans">{message}</p>
          </div>
        )}
      </div>

      {/* LUXURY PAYMENT MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#060B18]/95 backdrop-blur-md" onClick={() => setShowModal(false)} />

          <div className="relative w-full max-w-sm overflow-hidden rounded-[2.5rem] bg-gradient-to-b from-[#0E1527] to-[#060B18] border border-white/10 shadow-2xl">
            {/* Close */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-6 right-6 h-10 w-10 rounded-full flex items-center justify-center border border-white/10 text-white/40 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="p-10 text-center">
              <div className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full border border-gold/20 bg-gold/5">
                <Smartphone className="h-3 w-3 text-gold" />
                <span className="text-[9px] font-ui tracking-[0.2em] font-bold text-gold uppercase">UPI Intent</span>
              </div>

              <h3 className="font-display text-2xl text-white mb-2">Complete Payment</h3>
              <p className="text-white/40 text-xs font-ui tracking-wide mb-8">Scan QR or use your favorite payment app</p>

              {/* QR Container */}
              <div className="relative aspect-square w-full max-w-[200px] mx-auto mb-10 p-4 rounded-3xl bg-white flex items-center justify-center overflow-hidden">
                {qrUrl ? (
                  <img src={qrUrl} alt="UPI QR Code" className="w-full h-full" />
                ) : (
                  <Loader2 className="h-8 w-8 animate-spin text-[#060B18]" />
                )}
                {/* subtle overlay branding */}
                <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-3xl" />
              </div>

              <div className="space-y-4">
                {/* Mobile Intent Button */}
                <a
                  href={currentUpiUri}
                  className="w-full flex items-center justify-center gap-3 bg-white text-[#060B18] py-4 rounded-2xl font-ui font-black text-sm uppercase tracking-widest hover:bg-gold transition-all"
                >
                  Pay via App <ExternalLink className="h-4 w-4" />
                </a>

                <div className="flex items-center gap-3 py-4">
                  <div className="h-px flex-1 bg-white/5" />
                  <span className="text-[10px] font-ui uppercase text-white/20 tracking-tighter">Next Step</span>
                  <div className="h-px flex-1 bg-white/5" />
                </div>

                  <div className="p-4 rounded-2xl border border-white/5 bg-white/5 text-left">
                    <p className="text-[10px] font-ui uppercase text-gold/60 font-black tracking-widest mb-2 flex items-center gap-2">
                      <CheckCircle className="h-3 w-3" /> Action Required
                    </p>
                    <p className="text-[11px] text-white/40 leading-relaxed font-sans mb-4">
                      Once payment is done, click the button below to submit your claim for manual verification.
                    </p>
                    <button
                      onClick={async () => {
                        try {
                          const res = await fetch("/api/checkout/verify-request", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              item_id: itemId,
                              item_type: itemType,
                              user_id: user ? user.id : DEMO_USER_ID,
                            }),
                          });
                          if (res.ok) {
                            setShowModal(false);
                            setStatus("success");
                            setMessage("Claim submitted! Our audit team will verify and unlock your access within hours.");
                          }
                        } catch (e) {
                          console.error(e);
                        }
                      }}
                      className="w-full h-10 bg-gold/20 hover:bg-gold/30 border border-gold/40 rounded-xl text-gold text-[10px] font-black uppercase tracking-widest transition-all"
                    >
                      I Have Paid • Verify Now
                    </button>
                  </div>
                </div>
              </div>

            <div className="bg-white/5 p-6 border-t border-white/5 text-center">
              <p className="text-[9px] uppercase font-ui tracking-widest text-white/20">Secured via Direct UPI</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
