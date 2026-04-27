"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Plus, 
  BookOpen, 
  ChevronRight, 
  Search, 
  Filter,
  MoreVertical,
  AlertCircle,
  Loader2,
  X,
  Image as ImageIcon
} from "lucide-react";

export default function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // New Course Form State
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    thumbnail_url: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001";

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${backendUrl}/v1/admin/courses`);
      if (!res.ok) throw new Error(`Status: ${res.status}`);
      const data = await res.json();
      setCourses(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
      setCourses([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCourse = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch(`${backendUrl}/v1/admin/courses`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price)
        })
      });

      if (!res.ok) throw new Error("Failed to create course");
      
      await fetchCourses(); // Refresh list
      setIsModalOpen(false);
      setFormData({ title: "", description: "", price: "", thumbnail_url: "" });
    } catch (err) {
      alert("Error creating course: " + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 min-h-screen relative">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between px-2">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Courses</h1>
          <p className="text-slate-500 mt-1">Manage your educational content and enrollments.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="btn-primary py-3 px-6 shadow-lg shadow-indigo-100"
        >
          <Plus className="h-4 w-4" /> Create New Course
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center justify-between bg-white/60 backdrop-blur-sm p-4 rounded-2xl border border-slate-200/50 shadow-sm">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search masterclasses..." 
            className="w-full bg-slate-50/50 border border-slate-100 rounded-xl pl-12 pr-4 py-2.5 text-sm focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-400 outline-none transition-all"
          />
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-ghost text-xs px-4 py-2 border border-slate-100 flex items-center gap-2 bg-white font-bold">
            <Filter className="h-3.5 w-3.5" /> Filter
          </button>
        </div>
      </div>

      {/* Course List */}
      <div className="space-y-6">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-32 bg-white rounded-3xl border border-slate-100 italic text-slate-400">
            <Loader2 className="h-10 w-10 animate-spin text-indigo-500 mb-6" />
            Compiling your curriculum...
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-20 bg-rose-50/50 rounded-3xl border border-rose-100 text-rose-700">
            <AlertCircle className="h-12 w-12 mb-4 text-rose-400" />
            <h3 className="font-bold text-xl">Connectivity Error</h3>
            <p className="text-sm opacity-80 mt-1 max-w-xs text-center">{error}</p>
            <button onClick={fetchCourses} className="mt-8 px-8 py-3 bg-rose-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-rose-200 hover:bg-rose-700 hover:-translate-y-0.5 transition-all active:scale-95">
              Retry Connection
            </button>
          </div>
        ) : courses.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 bg-white rounded-3xl border-2 border-dashed border-slate-200">
            <div className="h-20 w-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
              <BookOpen className="h-10 w-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-800">Your Catalog is Empty</h3>
            <p className="text-slate-500 text-sm max-w-xs text-center mt-3 leading-relaxed font-medium">Create your first numerology masterclass to start accepting enrollments.</p>
            <button onClick={() => setIsModalOpen(true)} className="btn-primary mt-8 px-10 py-3 shadow-indigo-200">
              <Plus className="h-4 w-4" /> Start Designing
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
            {courses.map((course) => (
              <Link 
                key={course.id} 
                href={`/dashboard/courses/${course.id}`}
                className="group bg-white rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-2 transition-all duration-500 animate-in fade-in zoom-in overflow-hidden"
              >
                <div className="h-48 bg-slate-100 relative group-hover:brightness-110 transition-all">
                  {course.thumbnail_url ? (
                    <img src={course.thumbnail_url} alt={course.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-indigo-50/50">
                      <BookOpen className="h-16 w-16 text-indigo-100" />
                    </div>
                  )}
                    <div className="absolute top-4 left-4 flex gap-2">
                       {course.is_published ? (
                         <span className="bg-emerald-500/90 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">Live</span>
                       ) : (
                         <span className="bg-slate-500/90 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">Draft</span>
                       )}
                    </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <div className="p-7 space-y-4">
                  <h3 className="font-bold text-xl text-slate-800 group-hover:text-indigo-600 transition-colors line-clamp-1 h-7 leading-tight">{course.title}</h3>
                  <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed min-h-[40px]">
                    {course.description || "Unlock the secrets of numbers in this comprehensive video masterclass."}
                  </p>
                  
                  <div className="pt-6 mt-2 flex items-center justify-between border-t border-slate-50">
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Investment</span>
                      <span className="text-2xl font-black text-slate-900 tracking-tight">₹{parseFloat(course.price).toLocaleString()}</span>
                    </div>
                    <div className="h-10 w-10 bg-indigo-50 rounded-full flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all transform group-hover:rotate-[360deg] duration-700 shadow-sm">
                      <ChevronRight className="h-5 w-5" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Creation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border border-white animate-in zoom-in-95 duration-300">
            <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">New Masterclass</h2>
                <p className="text-sm text-slate-400 mt-0.5">Define your curriculum and pricing.</p>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="h-10 w-10 rounded-full hover:bg-slate-50 flex items-center justify-center text-slate-400 transition-colors"
                title="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCourse} className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 col-span-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Masterclass Title</label>
                  <input
                    required
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-3.5 text-sm focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-400 outline-none transition-all font-semibold"
                    placeholder="e.g., Numerology Beginner to Mastery"
                  />
                </div>

                <div className="space-y-2 col-span-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Course Description</label>
                  <textarea
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-3.5 text-sm focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-400 outline-none transition-all h-28 leading-relaxed"
                    placeholder="Provide a compelling overview of what students will learn..."
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Enrollment Fee (₹)</label>
                  <input
                    required
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-3.5 text-sm font-black focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-400 outline-none transition-all"
                    placeholder="4999"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1 flex items-center gap-1.5">
                    <ImageIcon className="h-3 w-3" /> Thumbnail URL
                  </label>
                  <input
                    type="url"
                    value={formData.thumbnail_url}
                    onChange={(e) => setFormData({ ...formData, thumbnail_url: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-3.5 text-sm focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-400 outline-none transition-all"
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>
              </div>

              <div className="pt-8 flex items-center justify-end gap-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-8 py-3.5 text-sm font-bold text-slate-500 hover:text-slate-800 transition-colors"
                >
                  Discard
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary px-12 py-3.5 shadow-xl shadow-indigo-100 flex items-center gap-2 text-base"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" /> Finalizing...
                    </>
                  ) : (
                    "Publish Masterclass"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
