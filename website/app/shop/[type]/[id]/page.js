import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import Link from "next/link";
import { ArrowLeft, BookOpen, Package, Star, ShieldCheck } from "lucide-react";
import CheckoutButton from "@/components/CheckoutButton";
import Navbar from "@/components/Navbar";

const BACKEND = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001";

async function getItem(type, id) {
  const cookieStore = cookies();
  const token = cookieStore.get("bs_token")?.value;

  try {
    const endpoint = type === "course"
      ? `${BACKEND}/v1/shop/courses/${id}`
      : `${BACKEND}/v1/shop/products/${id}`;
      
    const res = await fetch(endpoint, { 
      cache: 'no-store',
      headers: {
        "Authorization": token ? `Bearer ${token}` : ""
      }
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const item = await getItem(params.type, params.id);
  if (!item) return { title: "Not Found" };
  return {
    title: `${item.title} | Bhagyasiddhi`,
    description: item.description,
  };
}

export default async function ItemDetailPage({ params }) {
  const { type, id } = params;

  // Security: Block any non shop types immediately
  if (!["course", "product"].includes(type)) return notFound();

  const item = await getItem(type, id);
  if (!item) return notFound();

  const isCourse = type === "course";

  return (
    <main className="min-h-screen bg-[#FAFAFA]">
      <Navbar showBack={false} />

      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* LEFT: Details */}
          <div className="lg:col-span-2">
            {/* Badge */}
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#EEF2FF] px-3 py-1 text-xs font-semibold text-[#4F46E5]">
              {isCourse ? <BookOpen className="h-3.5 w-3.5" /> : <Package className="h-3.5 w-3.5" />}
              {isCourse ? "Numerology Course" : "Spiritual Product"}
            </div>

            {/* Thumbnail */}
            {item.thumbnail_url && (
              <div className="mb-6 overflow-hidden rounded-2xl aspect-video bg-gray-100">
                <img src={item.thumbnail_url} alt={item.title} className="w-full h-full object-cover" />
              </div>
            )}

            <h1 className="text-3xl font-bold text-[#111827]" style={{ fontFamily: 'Outfit, sans-serif' }}>
              {item.title}
            </h1>
            <p className="mt-4 text-gray-600 leading-relaxed">{item.description}</p>

            {isCourse && (
              <div className="mt-8 rounded-xl bg-[#EEF2FF] p-5 space-y-2">
                <p className="font-semibold text-[#4F46E5]">📱 This course is delivered on our mobile app</p>
                <p className="text-sm text-gray-600">After purchase, you'll receive WhatsApp join instructions and app download details.</p>
              </div>
            )}

            {/* Trust Signals */}
            <div className="mt-8 flex flex-wrap gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-green-500" /> Secure Payment</span>
              <span className="flex items-center gap-1.5"><Star className="h-4 w-4 text-yellow-400 fill-yellow-400" /> Highly Rated</span>
              {isCourse && <span className="flex items-center gap-1.5">🌐 Hi · En · Mr</span>}
            </div>

            {/* CURRICULUM SECTION */}
            {isCourse && item.course_sections && (
              <div className="mt-16 border-t border-gray-100 pt-12">
                <div className="flex items-end justify-between mb-8">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[#4F46E5]">Course Syllabus</p>
                    <h2 className="mt-1 text-2xl font-bold text-[#111827]" style={{ fontFamily: 'Outfit, sans-serif' }}>Curriculum Matrix</h2>
                  </div>
                  {item.is_enrolled && (
                    <span className="bg-emerald-50 text-emerald-600 px-4 py-1.5 rounded-full text-xs font-bold border border-emerald-100 italic">✓ Enrolled</span>
                  )}
                </div>

                <div className="space-y-6">
                  {item.course_sections.map((section, sIdx) => (
                    <div key={section.id} className="rounded-2xl border border-gray-100 overflow-hidden bg-white shadow-sm ring-1 ring-slate-100">
                      <div className="bg-slate-50 px-6 py-4 flex items-center justify-between border-b border-gray-100">
                        <div className="flex items-center gap-3">
                          <span className="h-6 w-6 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-400">
                            {sIdx + 1}
                          </span>
                          <h3 className="font-bold text-slate-900">{section.title}</h3>
                        </div>
                        <span className="text-[10px] uppercase font-black text-slate-400 tracking-widest">{section.items?.length || 0} Modules</span>
                      </div>
                      <div className="divide-y divide-gray-50">
                        {section.items?.map((m, mIdx) => (
                          <div key={m.id} className="px-6 py-4 flex items-center justify-between group hover:bg-slate-50/50 transition-colors">
                            <div className="flex items-center gap-4">
                              <div className="h-8 w-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-500 transition-colors">
                                <BookOpen className="h-4 w-4" />
                              </div>
                              <span className={`text-sm font-medium ${m.is_locked ? 'text-slate-400' : 'text-slate-700'}`}>{m.title}</span>
                            </div>
                            {m.is_locked ? (
                               <ShieldCheck className="h-4 w-4 text-slate-200" title="Locked" />
                            ) : (
                               <span className="text-[10px] font-bold text-white bg-indigo-500 px-2 py-0.5 rounded uppercase tracking-tighter">Ready</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT: Checkout Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-2xl bg-white shadow-md border border-gray-100 p-6 space-y-6">
              <div>
                <p className="text-sm text-gray-500">{isCourse ? "Course fee" : "Price"}</p>
                <p className="text-4xl font-bold text-[#111827] mt-1">
                  ₹{parseFloat(item.price).toLocaleString("en-IN")}
                </p>
              </div>

              <CheckoutButton
                itemId={item.id}
                itemType={type}
                itemTitle={item.title}
                price={item.price}
                isCourse={isCourse}
                isEnrolled={item.is_enrolled}
              />

              <p className="text-xs text-gray-400 text-center">
                By purchasing, you agree to our Terms & Conditions. All sales are final.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
