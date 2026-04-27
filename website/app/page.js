import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Gem, Star, Sparkles, Shield, ChevronDown } from "lucide-react";
import CourseCard from "@/components/CourseCard";
import ProductCard from "@/components/ProductCard";
import Navbar from "@/components/Navbar";

const BACKEND = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001";

async function getPageData() {
  try {
    const [coursesRes, productsRes] = await Promise.all([
      fetch(`${BACKEND}/v1/shop/courses`, { next: { revalidate: 60 } }),
      fetch(`${BACKEND}/v1/shop/products`, { next: { revalidate: 60 } }),
    ]);

    const courses = coursesRes.ok ? await coursesRes.json() : [];
    const products = productsRes.ok ? await productsRes.json() : [];

    return {
      courses: courses.slice(0, 3),
      products: products.slice(0, 3),
      totalCourses: courses.length,
      totalUsers: 150,         // seed — replace with real stats endpoint
    };
  } catch {
    return { courses: [], products: [], totalCourses: 0, totalUsers: 0 };
  }
}



/* ─── TRUST BADGE ─── */
function TrustBadge({ icon: Icon, text }) {
  return (
    <div className="flex items-center gap-2 text-white/35 font-ui text-[11px] tracking-wide">
      <Icon className="h-3.5 w-3.5 text-gold/60 shrink-0" />
      <span>{text}</span>
    </div>
  );
}

/* ─── MAIN PAGE ─── */
export default async function HomePage() {
  const { courses, products, totalCourses, totalUsers } = await getPageData();

  return (
    <main className="min-h-screen overflow-x-hidden" style={{ background: "#060B18" }}>
      <Navbar showBack={false} />

      {/* HERO SECTION */}
      <section className="relative flex flex-col items-center justify-center min-h-screen text-center overflow-hidden px-5 pt-16 md:pt-20">

        {/* --- BG layer: generated texture --- */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/hero-bg.png')" }}
        />

        {/* --- BG layer: deep overlay for legibility --- */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(6,11,24,0.55) 0%, rgba(6,11,24,0.4) 40%, rgba(6,11,24,0.85) 100%)",
          }}
        />

        {/* --- Floating orbs --- */}
        <div
          className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full blur-[140px] opacity-20 pointer-events-none animate-float"
          style={{
            background: "radial-gradient(circle, #C9A84C, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full blur-[120px] opacity-10 pointer-events-none animate-float-delay"
          style={{
            background: "radial-gradient(circle, #6366f1, transparent 70%)",
          }}
        />

        {/* --- Content --- */}
        <div className="relative z-10 max-w-5xl w-full mx-auto">


          {/* Headline */}
          <h1
            className="font-display font-light text-cream leading-[1.05] mb-4 md:mb-6"
            style={{
              fontSize: "clamp(2.2rem, min(8vw, 10vh), 7.5rem)",
              letterSpacing: "-0.01em",
            }}
          >
            Learn Numerology{" "}
            <span className="shimmer-text font-normal italic">
              the Right Way
            </span>
          </h1>

          <div className="h-6" /> {/* Reserved Space instead of OrnamentLine */}

          {/* Sub */}
          <p
            className="font-sans font-light text-white/50 leading-relaxed mx-auto mt-4 mb-8 md:mb-12"
            style={{ fontSize: "clamp(0.85rem, min(2vw, 2.2vh), 1.15rem)", maxWidth: "560px" }}
          >
            Practical courses in Vedic numerology, name correction, and astrology — taught by Bhagyasiddhi with real case studies, not theory.
          </p>

          {/* CTA row */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 mb-10 md:mb-16">
            <Link href="/shop" className="btn-primary w-full sm:w-auto">
              Browse Courses
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/shop#products" className="btn-ghost w-full sm:w-auto">
              Shop Products
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Trust row */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            <TrustBadge icon={Shield} text="UPI & Card Payments" />
            <div className="w-1 h-1 rounded-full bg-gold/20 hidden sm:block" />
            <TrustBadge icon={Star} text="4.9 / 5 Rating" />
            <div className="w-1 h-1 rounded-full bg-gold/20 hidden sm:block" />
            <TrustBadge icon={Sparkles} text="Live Q&A with Instructor" />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-40">
          <span className="font-ui text-[9px] tracking-[0.3em] uppercase text-white/50">Scroll</span>
          <ChevronDown className="h-4 w-4 text-gold/60 animate-bounce" />
        </div>
      </section>

      {/* STATS BAND */}
      <section className="relative py-16 md:py-20" style={{ background: "rgba(201,168,76,0.02)" }}>
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            {[
              { value: `${totalUsers}+`, label: "Students Enrolled" },
              { value: `${totalCourses}+`, label: "Available Courses" },
              { value: "4.9", label: "Avg. Rating" },
              { value: "100%", label: "Online & On-Demand" },
            ].map((stat) => (
              <div key={stat.label} className="stat-item">
                <div className="stat-number glow-gold-text">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SIGNATURE COURSES */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          {/* Section header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <p className="section-label mb-4">Our Courses</p>
              <h2
                className="font-display font-light text-cream leading-tight"
                style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}
              >
                What We{" "}
                <span className="gradient-gold italic">Teach</span>
              </h2>
            </div>
            <Link
              href="/shop"
              className="shrink-0 flex items-center gap-2 font-ui text-xs tracking-widest uppercase text-gold/60 hover:text-gold transition-colors border-b border-gold/20 hover:border-gold/50 pb-1"
            >
              View Full Catalog
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {courses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div
              className="py-24 text-center rounded-3xl"
              style={{ background: "rgba(201,168,76,0.03)", border: "1px dashed rgba(201,168,76,0.15)" }}
            >
              <BookOpen className="h-10 w-10 text-gold/20 mx-auto mb-4" />
              <p className="font-ui text-white/30 text-sm">
                New masterclasses launching soon
              </p>
            </div>
          )}
        </div>
      </section>

      {/* PHILOSOPHY SECTION */}
      <section
        className="py-24 md:py-32 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, rgba(201,168,76,0.05) 0%, rgba(6,11,24,0) 60%)" }}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

            {/* LEFT: Large quote */}
            <div>
              <p className="section-label mb-8">Why Bhagyasiddhi</p>
              <blockquote
                className="font-display font-light text-cream leading-relaxed italic"
                style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.8rem)" }}
              >
                "Numerology isn&apos;t prediction — it&apos;s{" "}
                <span className="gradient-gold not-italic font-normal">clarity</span>{" "}
                about the name, the date, and the patterns you&apos;re already living."
              </blockquote>
              <div className="h-8" />
              <p className="font-ui text-white/40 text-sm mt-6 leading-relaxed max-w-md">
                Every course is built from years of real consultations. You get number interpretations, name-correction methods, and practical remedies — no fluff.
              </p>
            </div>

            {/* RIGHT: Feature cards */}
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: Sparkles,
                  title: "Chaldean Numerology",
                  desc: "The Chaldean method — the most accurate system for name and number analysis",
                },
                {
                  icon: BookOpen,
                  title: "Video + Live Classes",
                  desc: "Recorded lessons + periodic live sessions directly with Bhagyasiddhi",
                },
                {
                  icon: Star,
                  title: "Name Correction",
                  desc: "Learn how to check and suggest name corrections step by step",
                },
                {
                  icon: Gem,
                  title: "Remedies & Gems",
                  desc: "Number-based gemstone and remedy recommendations with logic",
                },
              ].map((f) => (
                <div
                  key={f.title}
                  className="p-5 rounded-2xl transition-all duration-300 hover:-translate-y-1"
                  style={{
                    background: "rgba(201,168,76,0.04)",
                    border: "1px solid rgba(201,168,76,0.1)",
                  }}
                >
                  <div
                    className="h-8 w-8 rounded-lg flex items-center justify-center mb-4"
                    style={{ background: "rgba(201,168,76,0.1)" }}
                  >
                    <f.icon className="h-4 w-4 text-gold" />
                  </div>
                  <h4 className="font-ui font-semibold text-sm text-white/80 mb-1.5">
                    {f.title}
                  </h4>
                  <p className="font-ui text-xs text-white/35 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {products.length > 0 && (
        <section className="py-24 md:py-32" style={{ background: "rgba(201,168,76,0.01)" }}>
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

            <div className="text-center mb-16">
              <p className="section-label mb-4">Products</p>
              <h2
                className="font-display font-light text-cream"
                style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}
              >
                Gemstones &{" "}
                <span className="gradient-gold italic">Remedies</span>
              </h2>
              <p className="font-ui text-white/35 text-sm mt-4 max-w-md mx-auto">
                Gemstones, yantras, and number-specific items — each sourced and recommended based on numerological analysis.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div className="text-center mt-12">
              <Link href="/shop#products" className="btn-ghost">
                Browse All Products
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA SECTION */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        {/* Glow backdrop */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,168,76,0.08) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-3xl px-5 text-center">
          <p className="section-label mb-8">Get Started</p>
          <h2
            className="font-display font-light text-cream leading-tight mb-8"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            Pick a Course,{" "}
            <br />
            <span className="shimmer-text font-normal">
              Start Today
            </span>
          </h2>
          <p className="font-ui text-white/40 text-sm leading-relaxed max-w-md mx-auto mb-12">
            All courses include lifetime access. Watch at your own pace, revisit lessons anytime, and ask questions in live sessions.
          </p>
          <Link href="/shop" className="btn-primary">
            See All Courses
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        className="py-12 md:py-16"
        style={{ background: "rgba(201,168,76,0.01)" }}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-10">

            {/* Brand */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="/logo.jpeg"
                  className="h-10 w-10 rounded-xl border"
                  style={{ borderColor: "rgba(201,168,76,0.25)" }}
                  alt="Logo"
                />
                <span
                  className="font-display font-semibold text-lg tracking-wide"
                  style={{ color: "#C9A84C" }}
                >
                  BHAGYA SIDDHI
                </span>
              </div>
              <p className="font-ui text-xs text-white/30 max-w-xs leading-relaxed">
                Online numerology courses and consultations by Bhagyasiddhi — specialising in the Chaldean method.
              </p>
            </div>

            {/* Nav */}
            <div className="flex items-center gap-8 md:gap-12">
              {[
                { href: "/shop", label: "Courses" },
                { href: "/shop#products", label: "Products" },
              ].map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="font-ui text-xs tracking-widest uppercase text-white/30 hover:text-gold transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Bottom */}
          <div className="h-px bg-gold/10 w-full mt-10 mb-8" />
          <p className="font-ui text-[10px] tracking-[0.25em] uppercase text-white/20 text-center">
            © {new Date().getFullYear()} Bhagyasiddhi Numerology · All Rights Reserved
          </p>
        </div>
      </footer>
    </main>
  );
}
