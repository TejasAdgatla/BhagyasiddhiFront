"use client";
import { useState, useEffect } from "react";
import { 
  Plus, 
  Package, 
  Search, 
  Filter,
  MoreVertical,
  AlertCircle,
  Loader2,
  Tag,
  Truck,
  Eye,
  Edit3,
  Trash2,
  CheckCircle2,
  X
} from "lucide-react";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ title: "", description: "", price: "", type: "physical_product", category: "Standard", image_url: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const frontendUrl = process.env.NEXT_PUBLIC_FRONTEND_URL || "http://localhost:3000";
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001";

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${backendUrl}/v1/shop/products`);
      if (!res.ok) throw new Error("Failed to load products");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const url = editingId 
        ? `${backendUrl}/v1/admin/products/${editingId}` 
        : `${backendUrl}/v1/admin/products`;
      
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, price: parseFloat(formData.price) })
      });
      if (res.ok) {
        setIsModalOpen(false);
        setEditingId(null);
        setFormData({ title: "", description: "", price: "", type: "physical_product", category: "Standard", image_url: "" });
        fetchProducts();
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (product) => {
    setEditingId(product.id);
    setFormData({
      title: product.title,
      description: product.description || "",
      price: product.price.toString(),
      type: product.type || "physical_product",
      category: product.category || "Standard",
      image_url: product.image_url || ""
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this SKU from the master vault?")) return;
    try {
      await fetch(`${backendUrl}/v1/admin/products/${id}`, { method: "DELETE" });
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleView = (id) => {
    window.open(`${frontendUrl}/shop/product/${id}`, '_blank');
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between px-2">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Product Merchandising</h1>
          <p className="text-slate-500 font-medium">Curate and manage your physical remedies and numerology kits.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="btn-primary py-3.5 px-8 shadow-xl shadow-indigo-100 flex items-center gap-2"
        >
          <Plus className="h-5 w-5" /> Add New Product
        </button>
      </div>

      {/* Analytics Mini-Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 flex items-center gap-4">
           <div className="h-12 w-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
             <Package className="h-6 w-6" />
           </div>
           <div>
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total SKU Count</p>
             <p className="text-2xl font-black text-slate-900">{products.length} Items</p>
           </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 flex items-center gap-4">
           <div className="h-12 w-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
             <Truck className="h-6 w-6" />
           </div>
           <div>
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Fulfillment Active</p>
             <p className="text-2xl font-black text-slate-900">Across India</p>
           </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 flex items-center gap-4">
           <div className="h-12 w-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center">
             <Tag className="h-6 w-6" />
           </div>
           <div>
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Avg Price point</p>
             <p className="text-2xl font-black text-slate-900">₹1,250</p>
           </div>
        </div>
      </div>

      {/* Main Catalog View */}
      <div className="bg-white rounded-[2rem] border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-6 border-b border-slate-100 bg-slate-50/30 flex items-center justify-between">
           <div className="flex gap-4 items-center">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input type="text" placeholder="Search catalog..." className="bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-sm outline-none focus:ring-4 focus:ring-indigo-500/5 focus:border-indigo-400 transition-all font-medium" />
              </div>
              <button className="h-10 w-10 flex items-center justify-center bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-indigo-600 transition-all shadow-sm">
                <Filter className="h-4 w-4" />
              </button>
           </div>
           <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Showing {products.length} distinct skus</div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap lg:whitespace-normal">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Product Entity</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Category</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Price</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Operations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr><td colSpan="4" className="px-8 py-20 text-center text-slate-400 italic font-medium"><Loader2 className="h-6 w-6 animate-spin mx-auto mb-2" /> Syncing product vault...</td></tr>
              ) : products.length === 0 ? (
                <tr><td colSpan="4" className="px-8 py-20 text-center text-slate-400 italic font-medium">No merchant items found in the current inventory.</td></tr>
              ) : (
                products.map(p => (
                  <tr key={p.id} className="group hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="h-14 w-14 rounded-2xl bg-indigo-50/50 text-indigo-500 overflow-hidden flex items-center justify-center font-black group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm shrink-0">
                          {p.image_url ? (
                            <img src={p.image_url} alt={p.title} className="w-full h-full object-cover" />
                          ) : (
                            p.title[0]
                          )}
                        </div>
                        <div>
                          <p className="font-bold text-slate-800 text-base">{p.title}</p>
                          <p className="text-xs text-slate-400 font-medium line-clamp-1 max-w-xs mt-1">{p.description || 'No detailed description'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="bg-slate-100 text-slate-500 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">{p.category || 'Standard'}</span>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <span className="text-lg font-black text-slate-900 tracking-tight">₹{parseFloat(p.price).toLocaleString()}</span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button onClick={() => handleView(p.id)} className="p-2 text-slate-300 hover:text-indigo-600 transition-colors"><Eye className="h-5 w-5" /></button>
                         <button onClick={() => handleEdit(p)} className="p-2 text-slate-300 hover:text-indigo-600 transition-colors"><Edit3 className="h-5 w-5" /></button>
                         <button onClick={() => handleDelete(p.id)} className="p-2 text-slate-300 hover:text-rose-500 transition-colors"><Trash2 className="h-5 w-5" /></button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal - Repurposed logic from courses */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-xl rounded-[2.5rem] shadow-2xl overflow-hidden border border-white animate-in zoom-in-95 duration-300">
            <div className="px-10 py-8 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">{editingId ? 'Modify SKU' : 'Onboard SKU'}</h2>
                <p className="text-sm text-slate-400 mt-1 font-medium">{editingId ? 'Update existing product parameters.' : 'Add a new remedy or kit to the public shop.'}</p>
              </div>
              <button 
                onClick={() => {
                  setIsModalOpen(false);
                  setEditingId(null);
                  setFormData({ title: "", description: "", price: "", type: "physical_product", category: "Standard", image_url: "" });
                }} 
                className="h-10 w-10 hover:bg-slate-50 rounded-full flex items-center justify-center text-slate-300 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-10 space-y-6">
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Product Title</label>
                  <input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl px-6 py-4 text-sm font-bold focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/5 outline-none transition-all" placeholder="e.g., Charged Crystal Bracelet" />
               </div>
               <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Price (₹)</label>
                    <input required type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl px-6 py-4 text-sm font-black outline-none" placeholder="1250" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Category</label>
                    <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl px-6 py-4 text-sm font-bold outline-none font-sans">
                      <option>Standard</option>
                      <option>Remedy</option>
                      <option>Crystal</option>
                      <option>Custom</option>
                    </select>
                  </div>
               </div>
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Product Image URL</label>
                  <input value={formData.image_url} onChange={e => setFormData({...formData, image_url: e.target.value})} className="w-full bg-slate-50 border-2 border-slate-50 rounded-2xl px-6 py-4 text-sm font-medium outline-none transition-all placeholder:text-slate-300" placeholder="https://cloudinary.com/..." />
               </div>
               <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Detailed Description</label>
                  <textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full h-28 bg-slate-50 border-2 border-slate-50 rounded-2xl px-6 py-4 text-sm font-medium outline-none" placeholder="Describe the energy and benefits..." />
               </div>

               <button type="submit" disabled={isSubmitting} className="w-full btn-primary py-4 rounded-2xl shadow-xl shadow-indigo-100 flex items-center justify-center gap-2 text-lg font-black">
                  {isSubmitting ? <Loader2 className="h-6 w-6 animate-spin" /> : <CheckCircle2 className="h-6 w-6" />}
                  {editingId ? 'Update & Record' : 'Finalize & Launch'}
               </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
