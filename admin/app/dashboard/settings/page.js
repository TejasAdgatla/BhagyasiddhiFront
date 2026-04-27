"use client";
import { useState, useEffect } from "react";
import { 
  Save, 
  Settings as SettingsIcon, 
  MessageSquare, 
  Mail, 
  CheckCircle2, 
  Loader2,
  Info 
} from "lucide-react";

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    whatsapp_number: "",
    whatsapp_message_template: "",
    notification_email: ""
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3001";

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await fetch(`${backendUrl}/v1/admin/settings`);
      if (!res.ok) throw new Error("Failed to fetch settings");
      const data = await res.json();
      setSettings({
        whatsapp_number: data.whatsapp_number || "",
        whatsapp_message_template: data.whatsapp_message_template || "",
        notification_email: data.notification_email || ""
      });
    } catch (err) {
      console.error("Fetch settings error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      const res = await fetch(`${backendUrl}/v1/admin/settings`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings)
      });

      if (res.ok) {
        setMessage({ type: "success", text: "Global settings updated successfully!" });
        setTimeout(() => setMessage(null), 4000);
      } else {
        throw new Error("Failed to save");
      }
    } catch (err) {
      setMessage({ type: "error", text: "Failed to persist changes." });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center italic text-slate-400">
        <Loader2 className="h-6 w-6 animate-spin mr-2" /> Loading configurations...
      </div>
    );
  }

  return (
    <div className="max-w-4xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 leading-tight">Business Settings</h1>
          <p className="text-slate-500 mt-1">Configure your automation and notification channels.</p>
        </div>
        {message && (
          <div className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium animate-in slide-in-from-top-2 ${
            message.type === "success" ? "bg-emerald-50 text-emerald-700 border border-emerald-100" : "bg-rose-50 text-rose-700 border border-rose-100"
          }`}>
            <CheckCircle2 className="h-4 w-4" /> {message.text}
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Section 1: Contact */}
          <div className="col-span-1">
            <h3 className="font-bold text-slate-800">Support Channels</h3>
            <p className="text-sm text-slate-400 mt-1">Managed contact addresses for automated responses.</p>
          </div>
          <div className="col-span-2 bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-indigo-500" /> WhatsApp Number
              </label>
              <input
                type="text"
                value={settings.whatsapp_number}
                onChange={(e) => setSettings({ ...settings, whatsapp_number: e.target.value })}
                className="w-full rounded-xl border border-slate-200 p-3 text-sm focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all font-mono"
                placeholder="+91 00000 00000"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <Mail className="h-4 w-4 text-indigo-500" /> Notification Email
              </label>
              <input
                type="email"
                value={settings.notification_email}
                onChange={(e) => setSettings({ ...settings, notification_email: e.target.value })}
                className="w-full rounded-xl border border-slate-200 p-3 text-sm focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all"
                placeholder="admin@bhagyasiddhi.com"
              />
            </div>
          </div>

          <hr className="col-span-full border-slate-100" />

          {/* Section 2: Automation */}
          <div className="col-span-1">
            <h3 className="font-bold text-slate-800">Message Templates</h3>
            <p className="text-sm text-slate-400 mt-1">Customize themes for user-generated WhatsApp redirects.</p>
          </div>
          <div className="col-span-2 bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
            <div className="space-y-4">
              <label className="text-sm font-bold text-slate-700">Enrollment Confirmation Template</label>
              <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-100/50 flex items-start gap-3">
                <Info className="h-5 w-5 text-indigo-400 mt-0.5" />
                <div className="text-[11px] text-indigo-700 leading-relaxed font-semibold">
                  Available tags: <span className="bg-white px-1.5 py-0.5 rounded shadow-sm">{"{course_name}"}</span>, <span className="bg-white px-1.5 py-0.5 rounded shadow-sm">{"{order_id}"}</span>, <span className="bg-white px-1.5 py-0.5 rounded shadow-sm">{"{buyer_name}"}</span>
                </div>
              </div>
              <textarea
                value={settings.whatsapp_message_template}
                onChange={(e) => setSettings({ ...settings, whatsapp_message_template: e.target.value })}
                className="w-full h-40 rounded-xl border border-slate-200 p-4 text-sm focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all leading-relaxed"
                placeholder="Hello Bhagyasiddhi team, I just bought {course_name}..."
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-6">
          <button
            type="submit"
            disabled={saving}
            className="btn-primary px-10 py-3 shadow-lg shadow-indigo-200 flex items-center gap-2"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Save Business Configuration
          </button>
        </div>
      </form>
    </div>
  );
}
