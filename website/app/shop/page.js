import CourseCard from "@/components/CourseCard";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";
import { ArrowLeft, Sparkles, Gem } from "lucide-react";
import Navbar from "@/components/Navbar";

const BACKEND = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001";

async function getShopData() {
  try {
    const [coursesRes, productsRes] = await Promise.all([
      fetch(`${BACKEND}/v1/shop/courses`, { next: { revalidate: 60 } }),
      fetch(`${BACKEND}/v1/shop/products`, { next: { revalidate: 60 } }),
    ]);
    const courses = coursesRes.ok ? await coursesRes.json() : [];
    const products = productsRes.ok ? await productsRes.json() : [];
    return { courses, products };
  } catch {
    return { courses: [], products: [] };
  }
}

export const metadata = {
  title: "Celestial Catalog | Bhagyasiddhi",
  description: "Browse our sacred numerology courses and spiritual remedies.",
};

export default async function ShopPage() {
  const { courses, products } = await getShopData();

  return (
    <main className="min-h-screen bg-[#0B1120] text-white selection:bg-[#D4AF37]/40">
      <Navbar showBack={true} />

      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        {/* SHOP HEADER */}
        <div className="mb-24 text-center relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gold opacity-10 blur-[100px] pointer-events-none" />
          <p className="text-xs font-black uppercase tracking-[0.4em] text-[#D4AF37] mb-4 flex items-center justify-center gap-3">
            <Sparkles className="h-4 w-4" /> Celestial Emporium <Sparkles className="h-4 w-4" />
          </p>
          <h1 className="text-5xl md:text-7xl font-black italic tracking-tight" style={{ fontFamily: 'Playfair Display' }}>
            The Spiritual <span className="text-white/20">/</span> <span className="bg-gradient-to-r from-[#D4AF37] to-[#FFD700] bg-clip-text text-transparent">Vault</span>
          </h1>
          <p className="mt-8 text-slate-400 max-w-xl mx-auto font-medium leading-loose">
            Explore our curated selection of digital masterclasses and physical 
            remedies to align your cosmic vibration.
          </p>
        </div>

        {/* COURSES SECTION */}
        <section className="mb-32">
          <div className="flex items-center gap-4 mb-12">
             <div className="flex items-center gap-3">
                <span className="h-10 w-10 flex items-center justify-center bg-[#D4AF37]/10 text-[#D4AF37] rounded-xl border border-[#D4AF37]/20 font-black">🎓</span>
                <h2 className="text-3xl font-black uppercase tracking-widest italic" style={{ fontFamily: 'Playfair Display' }}>Digital Portals</h2>
             </div>
             <div className="h-px bg-white/10 flex-1" />
             <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                {courses.length} Active Modules
             </div>
          </div>

          {courses.length > 0 ? (
            <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
             <div className="p-20 text-center glass-card border-dashed">
                <p className="text-slate-500 italic">The course catalog is currently being updated. Come back soon.</p>
             </div>
          )}
        </section>

        {/* PRODUCTS SECTION */}
        <section id="products">
          <div className="flex items-center gap-4 mb-12">
             <div className="flex items-center gap-3">
                <span className="h-10 w-10 flex items-center justify-center bg-[#D4AF37]/10 text-[#D4AF37] rounded-xl border border-[#D4AF37]/20 font-black"><Gem className="h-5 w-5" /></span>
                <h2 className="text-3xl font-black uppercase tracking-widest italic" style={{ fontFamily: 'Playfair Display' }}>Material Remedies</h2>
             </div>
             <div className="h-px bg-white/10 flex-1" />
             <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">
                {products.length} Relics Found
             </div>
          </div>

          {products.length > 0 ? (
            <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
             <div className="p-20 text-center glass-card border-dashed">
                <p className="text-slate-500 italic">No products in inventory for this lunar cycle.</p>
             </div>
          )}
        </section>
      </div>

      <footer className="footer-midnight border-t border-white/5 py-12 text-center">
         <img src="/logo.jpeg" className="h-10 w-10 mx-auto mb-4 rounded-full opacity-50 grayscale hover:grayscale-0 transition-all cursor-pointer" alt="Logo" />
         <p className="text-[10px] font-black uppercase tracking-widest text-slate-600">
            © {new Date().getFullYear()} Bhagyasiddhi Numerology. Spiritual Data Integrity Confirmed.
         </p>
      </footer>
    </main>
  );
}
