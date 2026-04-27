"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, User, LogOut, Menu, X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import AuthModal from "./AuthModal";

export default function Navbar({ showBack = true }) {
  const { user, logout } = useAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(6, 11, 24, 0.92)"
            : "rgba(6, 11, 24, 0)",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(201, 168, 76, 0.1)"
            : "1px solid transparent",
        }}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex h-16 md:h-20 items-center justify-between">
            {/* LEFT: back or logo */}
            <div className="flex items-center gap-6">
              {showBack && (
                <Link
                  href="/"
                  className="flex items-center gap-2 text-xs font-ui text-white/50 hover:text-gold transition-colors"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Back</span>
                </Link>
              )}

              <Link href="/" className="flex items-center gap-3 group">
                <div
                  className="relative h-9 w-9 md:h-10 md:w-10 rounded-xl overflow-hidden shrink-0 transition-all duration-500"
                  style={{ boxShadow: "0 0 0 1px rgba(201,168,76,0.25)" }}
                >
                  <img
                    src="/logo.jpeg"
                    alt="Bhagyasiddhi"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-gold/10 to-transparent" />
                </div>
                <div className="hidden sm:flex flex-col">
                  <span
                    className="font-display font-semibold text-base md:text-lg leading-none tracking-wide"
                    style={{ color: "#C9A84C" }}
                  >
                    BHAGYA SIDDHI
                  </span>
                  <span className="font-ui text-[9px] tracking-[0.25em] uppercase text-white/30 mt-0.5">
                    Celestial Numerology
                  </span>
                </div>
              </Link>
            </div>

            {/* CENTER: nav links (desktop) */}
            <div className="hidden md:flex items-center gap-8">
              <Link
                href="/shop"
                className="font-ui text-xs tracking-wide text-white/50 hover:text-white transition-colors"
              >
                Courses
              </Link>
              <Link
                href="/shop#products"
                className="font-ui text-xs tracking-wide text-white/50 hover:text-white transition-colors"
              >
                Products
              </Link>
            </div>

            {/* RIGHT: auth */}
            <div className="flex items-center gap-3 md:gap-4">
              {user ? (
                <div className="flex items-center gap-3">
                  <div className="hidden sm:block text-right">
                    <p className="font-ui text-xs font-medium text-white truncate max-w-[120px]">
                      {user.full_name}
                    </p>
                    <p className="font-ui text-[9px] tracking-[0.2em] uppercase text-gold/60">
                      Student
                    </p>
                  </div>
                  <div
                    className="h-8 w-8 md:h-9 md:w-9 rounded-full flex items-center justify-center text-midnight font-ui font-bold text-sm"
                    style={{
                      background:
                        "linear-gradient(135deg, #C9A84C 0%, #F0C060 100%)",
                    }}
                  >
                    {user.full_name ? user.full_name[0].toUpperCase() : <User className="h-3.5 w-3.5" />}
                  </div>
                  <button
                    onClick={logout}
                    className="p-2 text-white/20 hover:text-red-400 transition-colors"
                    title="Logout"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsAuthModalOpen(true)}
                  className="btn-ghost text-[10px] md:text-xs py-2.5 md:py-3 px-5 md:px-7"
                >
                  Sign In
                </button>
              )}

              {/* Mobile hamburger */}
              <button
                className="md:hidden p-2 text-white/40 hover:text-white transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileMenuOpen && (
          <div
            className="md:hidden border-t"
            style={{
              background: "rgba(6,11,24,0.97)",
              borderColor: "rgba(201,168,76,0.1)",
            }}
          >
            <div className="px-5 py-6 space-y-4">
              <Link
                href="/shop"
                className="block font-ui text-sm text-white/60 hover:text-gold transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Courses
              </Link>
              <Link
                href="/shop#products"
                className="block font-ui text-sm text-white/60 hover:text-gold transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Products
              </Link>
              {!user && (
                <button
                  onClick={() => {
                    setIsAuthModalOpen(true);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full btn-primary mt-4 text-xs"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        )}
      </nav>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </>
  );
}
