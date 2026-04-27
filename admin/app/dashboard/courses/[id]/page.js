"use client";
import { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { 
  Plus, 
  Video, 
  Music, 
  ImageIcon, 
  FileText, 
  ArrowLeft,
  Settings,
  Users,
  Lock,
  Unlock,
  BookOpen,
  GripVertical,
  MonitorPlay,
  Wand2,
  UploadCloud,
  ChevronDown,
  LayoutList,
  FileBox,
  FileArchive,
  Presentation,
  Edit2,
  Eye, 
  Trash2, 
  MoreVertical, 
  Loader2, 
  CheckCircle2,
  Globe,
  Link as LinkIcon,
  Sparkles,
  Languages
} from "lucide-react";

import { translateTrinity } from "../../../../lib/translator";

export default function CourseDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [course, setCourse] = useState(null);
  const [sections, setSections] = useState([]);
  const [content, setContent] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [activeTab, setActiveTab] = useState("content"); 
  const [activeTool, setActiveTool] = useState(null); // 'text', 'upload', 'section'
  
  const [newTitle, setNewTitle] = useState("");
  const [newText, setNewText] = useState("");
  const [translations, setTranslations] = useState(null);
  const [isTranslating, setIsTranslating] = useState(false);

  const [newSectionTitle, setNewSectionTitle] = useState("");
  const [newSectionPrice, setNewSectionPrice] = useState(0);
  const [targetSectionId, setTargetSectionId] = useState(""); 
  const [uploadType, setUploadType] = useState("video"); 
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");
  const [isLinkMode, setIsLinkMode] = useState(false);
  const fileInputRef = useRef(null);

  // Edit State
  const [editModalItem, setEditModalItem] = useState(null);
  const [editModalTitle, setEditModalTitle] = useState("");
  const [editModalBody, setEditModalBody] = useState("");

  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001";
  const frontendUrl = process.env.NEXT_PUBLIC_FRONTEND_URL || "http://localhost:3000";

  useEffect(() => {
    fetchCourse();
  }, [id]);

  const fetchCourse = async () => {
    try {
      const res = await fetch(`${backendUrl}/v1/admin/courses/${id}`);
      if (!res.ok) throw new Error("Course not found");
      const data = await res.json();
      setCourse(data);
      const sortedContent = (data.content_items || []).sort((a, b) => a.position - b.position);
      setContent(sortedContent);
      const sortedSections = (data.course_sections || []).sort((a, b) => a.position - b.position);
      setSections(sortedSections);
      
      if (sortedSections.length > 0 && !targetSectionId) {
        setTargetSectionId(sortedSections[0].id);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleTranslate = async () => {
    if (!newText.trim() && !editModalBody.trim()) return;
    setIsTranslating(true);
    try {
      const text = activeTool === 'text' ? newText : editModalBody;
      const results = await translateTrinity(text);
      setTranslations(results);
    } catch (e) {
      console.error(e);
    } finally {
      setIsTranslating(false);
    }
  };

  const handleAddText = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch(`${backendUrl}/v1/admin/content/upload`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          course_id: id, 
          type: "text", 
          body: newText, 
          title: newTitle, 
          section_id: targetSectionId || null 
        })
      });
      if (res.ok) {
        setNewText(""); setNewTitle(""); setTranslations(null); setActiveTool(null);
        fetchCourse();
      }
    } finally { setIsSubmitting(false); }
  };

  const handleAddSection = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch(`${backendUrl}/v1/admin/courses/${id}/sections`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newSectionTitle, price: newSectionPrice, position: sections.length })
      });
      if (res.ok) {
        setNewSectionTitle(""); setNewSectionPrice(0); setActiveTool(null);
        fetchCourse();
      }
    } finally { setIsSubmitting(false); }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setIsSubmitting(true);
    const formData = new FormData();
    formData.append("course_id", id);
    formData.append("type", uploadType);
    formData.append("title", newTitle || file.name);
    if (targetSectionId) formData.append("section_id", targetSectionId);
    formData.append("file", file);
    try {
      const res = await fetch(`${backendUrl}/v1/admin/content/upload`, { method: "POST", body: formData });
      if (res.ok) {
        setNewTitle(""); setActiveTool(null);
        fetchCourse();
      }
    } finally { setIsSubmitting(false); }
  };

  const handleAddLink = async () => {
    if (!linkUrl.trim()) return;
    setIsSubmitting(true);
    try {
      const res = await fetch(`${backendUrl}/v1/admin/content/upload`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ course_id: id, type: uploadType, url: linkUrl, title: newTitle || "External Asset", section_id: targetSectionId || null })
      });
      if (res.ok) {
        setLinkUrl(""); setNewTitle(""); setActiveTool(null);
        fetchCourse();
      }
    } finally { setIsSubmitting(false); }
  };

  const handleDeleteContent = async (contentId) => {
    if (!confirm("Remove this content item?")) return;
    await fetch(`${backendUrl}/v1/admin/content/${contentId}`, { method: "DELETE" });
    fetchCourse();
  };

  const handleDeleteSection = async (sectionId) => {
    if (!confirm("Delete section?")) return;
    await fetch(`${backendUrl}/v1/admin/courses/sections/${sectionId}`, { method: "DELETE" });
    fetchCourse();
  };

  const handleSaveEdit = async () => {
    if (!editModalItem) return;
    setIsSubmitting(true);
    try {
      await fetch(`${backendUrl}/v1/admin/content/${editModalItem.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: editModalTitle, body: editModalBody })
      });
      setEditModalItem(null); setTranslations(null); fetchCourse();
    } finally { setIsSubmitting(false); }
  };

  const handleEditItem = (item) => {
    setEditModalItem(item);
    setEditModalTitle(item.title || "");
    if (item.type === 'text' && item.content_translations?.length > 0) {
      const en = item.content_translations.find(t => t.lang === 'en');
      setEditModalBody(en ? en.body : item.content_translations[0].body);
    } else {
      setEditModalBody("");
    }
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] italic text-slate-400">
      <Loader2 className="h-12 w-12 animate-spin text-indigo-500 mb-6" />
      <p className="font-bold tracking-widest uppercase text-xs">Synchronizing Studio...</p>
    </div>
  );
  if (!course) return <div className="p-20 text-center font-bold text-slate-400">Course Matrix Not Found.</div>;

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-20 px-4">
      <div className="flex items-center justify-between">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-slate-400 hover:text-indigo-600 transition-colors font-bold text-sm">
          <ArrowLeft className="h-4 w-4" /> Back to Catalog
        </button>
        <button onClick={() => window.open(`${frontendUrl}/shop`, '_blank')} className="h-10 px-6 rounded-xl bg-white border border-slate-200 text-slate-600 font-bold text-sm hover:bg-slate-50 flex items-center gap-2 shadow-sm">
          <Eye className="h-4 w-4" /> Preview Live
        </button>
      </div>

      {/* Hero */}
      <div className="bg-slate-900 rounded-[2.5rem] p-1 shadow-2xl relative overflow-hidden group">
        <div className="bg-slate-900/50 backdrop-blur-3xl rounded-[2.25rem] p-10 relative z-10 border border-white/10 flex flex-col md:flex-row gap-10 items-center md:items-start">
           <div className="h-40 w-40 bg-slate-800 rounded-3xl overflow-hidden border border-white/10 shadow-2xl flex-shrink-0">
              {course.thumbnail_url ? <img src={course.thumbnail_url} className="w-full h-full object-cover" /> : <MonitorPlay className="h-16 w-16 text-indigo-400 opacity-50 m-auto mt-12" />}
           </div>
           <div className="flex-1">
              <h1 className="text-4xl font-black text-white">{course.title}</h1>
              <p className="text-slate-400 font-medium mt-2">{course.description}</p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-2">
          {[{ id: "content", label: "Studio Matrix", icon: MonitorPlay }, { id: "students", label: "Audience", icon: Users }, { id: "settings", label: "Governance", icon: Settings }].map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`w-full text-left flex items-start gap-4 p-5 rounded-3xl border ${activeTab === tab.id ? "bg-white border-indigo-100 shadow-xl" : "bg-transparent hover:bg-white/50"}`}>
              <div className={`p-3 rounded-2xl ${activeTab === tab.id ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-400"}`}><tab.icon className="h-5 w-5" /></div>
              <p className={`font-bold text-sm ${activeTab === tab.id ? "text-slate-900" : "text-slate-500"}`}>{tab.label}</p>
            </button>
          ))}
        </div>

        <div className="lg:col-span-3 space-y-6">
          {activeTab === "content" && (
            <div className="space-y-6">
              <div className="bg-white rounded-[2rem] border border-slate-100 p-3 shadow-sm flex flex-wrap gap-2">
                <button onClick={() => { setActiveTool(activeTool === 'section' ? null : 'section'); setTranslations(null); }} className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold ${activeTool === 'section' ? "bg-slate-800 text-white" : "bg-slate-50 text-slate-600"}`}><LayoutList className="h-4 w-4" /> Section</button>
                <button onClick={() => { setActiveTool(activeTool === 'upload' ? null : 'upload'); setTranslations(null); }} className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold ${activeTool === 'upload' ? "bg-indigo-600 text-white" : "bg-slate-50 text-slate-600"}`}><UploadCloud className="h-4 w-4" /> Media</button>
                <button onClick={() => { setActiveTool(activeTool === 'text' ? null : 'text'); setTranslations(null); }} className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold ${activeTool === 'text' ? "bg-emerald-500 text-white" : "bg-slate-50 text-slate-600"}`}><FileText className="h-4 w-4" /> Theory</button>
              </div>

              {activeTool === 'section' && (
                <form onSubmit={handleAddSection} className="bg-slate-800 rounded-[2.5rem] p-8 border border-white/5 shadow-2xl animate-in slide-in-from-top-4">
                  <h3 className="font-black text-white text-xl mb-6 flex items-center gap-3"><LayoutList className="text-indigo-400" /> New Curriculum Section</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <input required value={newSectionTitle} onChange={(e) => setNewSectionTitle(e.target.value)} placeholder="Section Title (e.g. Phase 1: Foundations)" className="bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white font-bold" />
                    <input type="number" value={newSectionPrice} onChange={(e) => setNewSectionPrice(Number(e.target.value))} placeholder="Section Price (0 for free)" className="bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 text-white font-bold" />
                  </div>
                  <div className="flex justify-end gap-3">
                    <button type="button" onClick={() => setActiveTool(null)} className="px-6 py-2 text-sm font-bold text-slate-400">Cancel</button>
                    <button disabled={isSubmitting} className="bg-white text-slate-900 px-8 py-3 rounded-2xl text-sm font-bold flex items-center gap-2 shadow-xl hover:bg-slate-100">{isSubmitting ? <Loader2 className="animate-spin" /> : <Plus />} Manifest Section</button>
                  </div>
                </form>
              )}

              {activeTool === 'upload' && (
                <div className="bg-indigo-50/50 rounded-[2.5rem] p-8 border-2 border-indigo-100 border-dashed animate-in slide-in-from-top-4">
                  <div className="flex items-center justify-between mb-8">
                     <h3 className="font-black text-indigo-900 text-xl flex items-center gap-3"><UploadCloud className="text-indigo-500" /> Upload Curriculum Media</h3>
                     <div className="flex bg-white rounded-xl p-1 border border-indigo-100">
                        <button onClick={() => setIsLinkMode(false)} className={`px-4 py-2 rounded-lg text-xs font-black transition-all ${!isLinkMode ? "bg-indigo-600 text-white shadow-sm" : "text-slate-400"}`}>LOCAL FILE</button>
                        <button onClick={() => setIsLinkMode(true)} className={`px-4 py-2 rounded-lg text-xs font-black transition-all ${isLinkMode ? "bg-indigo-600 text-white shadow-sm" : "text-slate-400"}`}>EXTERNAL LINK</button>
                     </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="col-span-2 space-y-4">
                       <input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="Asset Title (Visible to students)" className="w-full bg-white border border-indigo-100 rounded-xl px-4 py-3 text-sm font-bold" />
                       <select value={uploadType} onChange={(e) => setUploadType(e.target.value)} className="w-full bg-white border border-indigo-100 rounded-xl px-4 py-3 text-sm font-bold appearance-none">
                          <option value="video">Video Masterclass</option>
                          <option value="audio">Sacred Audio</option>
                          <option value="image">Sacred Image</option>
                          <option value="pdf">PDF Document</option>
                          <option value="ppt">PowerPoint (G-Slides)</option>
                       </select>
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest block ml-2">Target Section</label>
                       <div className="relative">
                          <select value={targetSectionId} onChange={(e) => setTargetSectionId(e.target.value)} className="w-full bg-white border border-indigo-100 rounded-xl px-4 py-11 text-sm font-black appearance-none text-indigo-600 pt-7">
                             {sections.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                          </select>
                          <ChevronDown className="absolute right-4 top-10 h-4 w-4 text-indigo-400 pointer-events-none" />
                       </div>
                    </div>
                  </div>
                  {isLinkMode ? (
                     <div className="space-y-4">
                        <div className="relative">
                           <Globe className="absolute left-4 top-4 h-5 w-5 text-indigo-300" />
                           <input value={linkUrl} onChange={(e) => setLinkUrl(e.target.value)} placeholder="Paste G-Drive, YouTube, or Direct URL here..." className="w-full bg-white border border-indigo-100 rounded-2xl pl-12 pr-4 py-4 text-sm font-medium outline-none focus:ring-4 focus:ring-indigo-500/10 placeholder:text-slate-300" />
                        </div>
                        <div className="flex justify-end gap-3">
                           <button onClick={() => setActiveTool(null)} className="px-6 py-2 text-sm font-bold text-slate-400">Discard</button>
                           <button onClick={handleAddLink} disabled={isSubmitting || !linkUrl.trim()} className="bg-indigo-600 text-white px-8 py-4 rounded-2xl text-sm font-bold flex items-center gap-2 shadow-lg shadow-indigo-500/20">{isSubmitting ? <Loader2 className="animate-spin" /> : <LinkIcon />} Link Asset</button>
                        </div>
                     </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center p-10 bg-white border-2 border-indigo-100 border-dashed rounded-[2rem] gap-4 group hover:border-indigo-500 transition-all cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                       <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileUpload} />
                       <div className="bg-indigo-50 p-6 rounded-full group-hover:scale-110 transition-transform"><UploadCloud size={40} className="text-indigo-600" /></div>
                       <div className="text-center">
                          <p className="font-bold text-slate-700">Drop files here or click to browse</p>
                          <p className="text-xs text-slate-400 mt-1 font-medium">Automatic cloud ingestion enabled</p>
                       </div>
                    </div>
                  )}
                </div>
              )}

              {activeTool === 'text' && (
                <div className="bg-emerald-50/50 rounded-[2.5rem] p-8 border-2 border-emerald-100 border-dashed animate-in slide-in-from-top-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-black text-emerald-900 text-xl flex items-center gap-3"><FileText className="text-emerald-500" /> Theory Module</h3>
                    <button onClick={handleTranslate} disabled={isTranslating || !newText.trim()} className="flex items-center gap-2 bg-emerald-100 px-4 py-2 rounded-xl text-xs font-black text-emerald-700 hover:bg-emerald-200 transition-all">
                      {isTranslating ? <Loader2 className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />} AUTO-TRANSLATE
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="Theory Title" className="md:col-span-2 bg-white border border-emerald-100 rounded-xl px-4 py-3 text-sm font-bold" />
                    <select value={targetSectionId} onChange={(e) => setTargetSectionId(e.target.value)} className="bg-white border border-emerald-100 rounded-xl px-4 py-3 text-sm font-black text-emerald-600">
                       {sections.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                    </select>
                  </div>
                  <textarea value={newText} onChange={(e) => setNewText(e.target.value)} className="w-full h-40 bg-white rounded-2xl p-4 text-sm font-medium outline-none mb-4" placeholder="Type teachings here..." />
                  {translations && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                       <div className="bg-white/60 p-4 rounded-xl border border-emerald-100"><span className="text-[10px] font-black text-emerald-600 uppercase mb-2 block">Hindi 🕉️</span><p className="text-sm font-medium text-slate-700">{translations.hi}</p></div>
                       <div className="bg-white/60 p-4 rounded-xl border border-emerald-100"><span className="text-[10px] font-black text-emerald-600 uppercase mb-2 block">Marathi 🗺️</span><p className="text-sm font-medium text-slate-700">{translations.mr}</p></div>
                    </div>
                  )}
                  <div className="flex justify-end gap-3">
                    <button onClick={() => setActiveTool(null)} className="px-6 py-2 text-sm font-bold text-slate-400">Discard</button>
                    <button onClick={handleAddText} disabled={isSubmitting || !newText.trim()} className="bg-emerald-500 text-white px-8 py-3 rounded-2xl text-sm font-bold flex items-center gap-2 shadow-lg shadow-emerald-500/20">{isSubmitting ? <Loader2 className="animate-spin" /> : <CheckCircle2 />} Deploy Module</button>
                  </div>
                </div>
              )}

              {/* Curriculum Rendering */}
              <div className="space-y-6">
                 {sections.map(section => (
                   <div key={section.id} className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm">
                      <div className="flex items-center justify-between mb-4">
                         <h4 className="font-bold text-slate-900">{section.title}</h4>
                         <button onClick={() => handleDeleteSection(section.id)} className="text-slate-300 hover:text-rose-500"><Trash2 size={16} /></button>
                      </div>
                      <div className="space-y-3">
                         {content.filter(c => c.section_id === section.id).map(item => (
                           <div key={item.id} className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl group border border-transparent hover:border-indigo-100 transition-all">
                              <div className="bg-indigo-500 text-white p-2.5 rounded-xl"><FileText size={16} /></div>
                              <div className="flex-1">
                                 <p className="text-sm font-bold text-slate-800">{item.title}</p>
                                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.type}</p>
                              </div>
                              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                 <button onClick={() => handleEditItem(item)} className="p-2 text-slate-400 hover:text-indigo-600"><Edit2 size={16} /></button>
                                 <button onClick={() => handleDeleteContent(item.id)} className="p-2 text-slate-400 hover:text-rose-600"><Trash2 size={16} /></button>
                              </div>
                           </div>
                         ))}
                      </div>
                   </div>
                 ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Edit Modal */}
      {editModalItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
           <div className="bg-white rounded-[2.5rem] p-10 w-full max-w-2xl shadow-2xl">
              <div className="flex items-center justify-between mb-8">
                 <h3 className="font-black text-slate-800 text-2xl flex items-center gap-3"><Edit2 className="text-indigo-500" /> Modify Module</h3>
                 <button onClick={handleTranslate} disabled={isTranslating} className="flex items-center gap-2 bg-indigo-50 px-4 py-2 rounded-xl text-xs font-black text-indigo-600 hover:bg-indigo-100 transition-all">
                    {isTranslating ? <Loader2 className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />} AUTO-TRANSLATE
                 </button>
              </div>
              <input value={editModalTitle} onChange={(e) => setEditModalTitle(e.target.value)} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-bold mb-4" />
              {editModalItem.type === 'text' && (
                <div className="space-y-4">
                   <textarea value={editModalBody} onChange={(e) => setEditModalBody(e.target.value)} className="w-full h-48 bg-slate-50 rounded-2xl p-4 text-sm font-medium outline-none" />
                   {translations && (
                      <div className="grid grid-cols-2 gap-4">
                         <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100"><span className="text-[10px] font-black text-indigo-500 uppercase block mb-1">Hindi</span><p className="text-xs text-slate-600">{translations.hi}</p></div>
                         <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100"><span className="text-[10px] font-black text-indigo-500 uppercase block mb-1">Marathi</span><p className="text-xs text-slate-600">{translations.mr}</p></div>
                      </div>
                   )}
                </div>
              )}
              <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-slate-50">
                 <button onClick={() => { setEditModalItem(null); setTranslations(null); }} className="px-6 py-2 text-sm font-bold text-slate-400">Cancel</button>
                 <button onClick={handleSaveEdit} disabled={isSubmitting} className="bg-indigo-600 text-white px-8 py-3 rounded-2xl text-sm font-bold shadow-lg shadow-indigo-500/20">{isSubmitting ? <Loader2 className="animate-spin" /> : "Save Changes"}</button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
}
