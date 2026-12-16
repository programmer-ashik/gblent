"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  Building2,
  Image as ImageIcon,
  Layers,
  LogOut,
  Save,
  Users,
  Briefcase,
  Target,
  Monitor,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";

const SECTIONS = [
  { key: "company", label: "Company Info", icon: Building2 },
  { key: "heroSlides", label: "Hero Slides", icon: ImageIcon },
  { key: "services", label: "Services", icon: Layers },
  { key: "visionSections", label: "Mission & Vision", icon: Target },
  { key: "ongoingProjects", label: "Projects", icon: Briefcase },
  { key: "partners", label: "Partners & Clients", icon: Users },
  { key: "ledProjects", label: "LED Projects", icon: Monitor },
  { key: "teamMembers", label: "Team", icon: Users },
];

function ImageUploadField({ value, onChange, label }) {
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (data.url) onChange(data.url);
    } catch {
      alert("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className='flex flex-col gap-1.5'>
      <label className='text-xs font-medium text-neutral-600'>{label}</label>
      <div className='flex gap-2'>
        <input
          type='text'
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder='Image URL or upload file'
          className='flex-1 border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-black'
        />
        <label className='inline-flex items-center gap-1.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-medium px-3 py-2 rounded-lg cursor-pointer transition-colors shrink-0'>
          <Upload className='w-3.5 h-3.5' />
          {uploading ? "..." : "Upload"}
          <input type='file' accept='image/*' onChange={handleUpload} className='hidden' />
        </label>
      </div>
      {value && (
        <img src={value} alt='Preview' className='w-20 h-14 object-cover rounded-lg border border-neutral-200' />
      )}
    </div>
  );
}

export default function AdminDashboard() {
  const router = useRouter();
  const [content, setContent] = useState(null);
  const [activeSection, setActiveSection] = useState("company");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const checkAuth = useCallback(async () => {
    const res = await fetch("/api/auth");
    const data = await res.json();
    if (!data.authenticated) {
      router.push("/admin");
    }
  }, [router]);

  const loadContent = useCallback(async () => {
    const res = await fetch("/api/content");
    const data = await res.json();
    setContent(data);
  }, []);

  useEffect(() => {
    checkAuth();
    loadContent();
  }, [checkAuth, loadContent]);

  const handleLogout = async () => {
    await fetch("/api/auth", { method: "DELETE" });
    router.push("/admin");
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage("");
    try {
      const res = await fetch(`/api/content/${activeSection}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content[activeSection]),
      });
      if (!res.ok) throw new Error("Save failed");
      setMessage("Saved successfully!");
      setTimeout(() => setMessage(""), 3000);
    } catch {
      setMessage("Failed to save. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const updateField = (field, value) => {
    setContent((prev) => ({
      ...prev,
      [activeSection]: { ...prev[activeSection], [field]: value },
    }));
  };

  const updateArrayItem = (index, field, value) => {
    setContent((prev) => {
      const arr = [...prev[activeSection]];
      arr[index] = { ...arr[index], [field]: value };
      return { ...prev, [activeSection]: arr };
    });
  };

  const addArrayItem = (template) => {
    setContent((prev) => ({
      ...prev,
      [activeSection]: [...prev[activeSection], template],
    }));
  };

  const removeArrayItem = (index) => {
    setContent((prev) => ({
      ...prev,
      [activeSection]: prev[activeSection].filter((_, i) => i !== index),
    }));
  };

  if (!content) {
    return (
      <div className='min-h-screen bg-neutral-100 flex items-center justify-center'>
        <p className='text-neutral-500'>Loading dashboard...</p>
      </div>
    );
  }

  const renderEditor = () => {
    const data = content[activeSection];

    if (activeSection === "company") {
      const fields = [
        "name", "tagline", "email", "phone", "website",
        "registeredAddress", "corporateOffice", "tradeLicense",
        "established", "tin", "bin", "turnover", "employees",
        "overview", "mission", "vision",
      ];
      return (
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
          {fields.map((field) => (
            <div key={field} className={["overview", "mission", "vision"].includes(field) ? "md:col-span-2" : ""}>
              <label className='text-xs font-medium text-neutral-600 capitalize'>{field.replace(/([A-Z])/g, " $1")}</label>
              {["overview", "mission", "vision"].includes(field) ? (
                <textarea
                  value={data[field] || ""}
                  onChange={(e) => updateField(field, e.target.value)}
                  rows={3}
                  className='mt-1 w-full border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-black'
                />
              ) : (
                <input
                  type='text'
                  value={data[field] || ""}
                  onChange={(e) => updateField(field, field === "employees" ? Number(e.target.value) : e.target.value)}
                  className='mt-1 w-full border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-black'
                />
              )}
            </div>
          ))}
        </div>
      );
    }

    if (activeSection === "heroSlides") {
      return (
        <div className='flex flex-col gap-6'>
          {data.map((slide, i) => (
            <div key={i} className='border border-neutral-200 rounded-xl p-4 flex flex-col gap-3'>
              <div className='flex justify-between items-center'>
                <span className='text-sm font-semibold'>Slide {i + 1}</span>
                <button onClick={() => removeArrayItem(i)} className='text-red-500 hover:text-red-700'><Trash2 className='w-4 h-4' /></button>
              </div>
              {["title", "subtitle", "description"].map((f) => (
                <div key={f}>
                  <label className='text-xs font-medium text-neutral-600 capitalize'>{f}</label>
                  <input type='text' value={slide[f] || ""} onChange={(e) => updateArrayItem(i, f, e.target.value)} className='mt-1 w-full border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-black' />
                </div>
              ))}
              <ImageUploadField value={slide.image} onChange={(v) => updateArrayItem(i, "image", v)} label='Background Image' />
            </div>
          ))}
          <button onClick={() => addArrayItem({ id: Date.now(), title: "", subtitle: "", description: "", image: "", primaryCta: { text: "", path: "" }, secondaryCta: { text: "", path: "" } })} className='inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-black'>
            <Plus className='w-4 h-4' /> Add Slide
          </button>
        </div>
      );
    }

    if (activeSection === "services") {
      return (
        <div className='flex flex-col gap-6'>
          {data.map((item, i) => (
            <div key={i} className='border border-neutral-200 rounded-xl p-4 flex flex-col gap-3'>
              <div className='flex justify-between items-center'>
                <span className='text-sm font-semibold'>{item.title || `Service ${i + 1}`}</span>
                <button onClick={() => removeArrayItem(i)} className='text-red-500 hover:text-red-700'><Trash2 className='w-4 h-4' /></button>
              </div>
              {["title", "category", "description", "path"].map((f) => (
                <div key={f}>
                  <label className='text-xs font-medium text-neutral-600 capitalize'>{f}</label>
                  <input type='text' value={item[f] || ""} onChange={(e) => updateArrayItem(i, f, e.target.value)} className='mt-1 w-full border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-black' />
                </div>
              ))}
              <ImageUploadField value={item.image} onChange={(v) => updateArrayItem(i, "image", v)} label='Service Image' />
            </div>
          ))}
          <button onClick={() => addArrayItem({ id: `serv-${Date.now()}`, title: "", category: "", description: "", image: "", path: "/services" })} className='inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-black'>
            <Plus className='w-4 h-4' /> Add Service
          </button>
        </div>
      );
    }

    if (activeSection === "ongoingProjects") {
      return (
        <div className='flex flex-col gap-6'>
          {data.map((item, i) => (
            <div key={i} className='border border-neutral-200 rounded-xl p-4 flex flex-col gap-3'>
              <div className='flex justify-between items-center'>
                <span className='text-sm font-semibold'>{item.projectName || `Project ${i + 1}`}</span>
                <button onClick={() => removeArrayItem(i)} className='text-red-500 hover:text-red-700'><Trash2 className='w-4 h-4' /></button>
              </div>
              {["projectName", "organization", "status", "description"].map((f) => (
                <div key={f}>
                  <label className='text-xs font-medium text-neutral-600 capitalize'>{f.replace(/([A-Z])/g, " $1")}</label>
                  {f === "description" ? (
                    <textarea value={item[f] || ""} onChange={(e) => updateArrayItem(i, f, e.target.value)} rows={3} className='mt-1 w-full border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-black' />
                  ) : (
                    <input type='text' value={item[f] || ""} onChange={(e) => updateArrayItem(i, f, e.target.value)} className='mt-1 w-full border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-black' />
                  )}
                </div>
              ))}
              <ImageUploadField value={item.gallery?.[0]} onChange={(v) => updateArrayItem(i, "gallery", [v])} label='Project Image' />
            </div>
          ))}
          <button onClick={() => addArrayItem({ id: `proj-${Date.now()}`, projectName: "", organization: "", status: "Ongoing", description: "", gallery: [], reverse: false })} className='inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-black'>
            <Plus className='w-4 h-4' /> Add Project
          </button>
        </div>
      );
    }

    if (activeSection === "partners") {
      return (
        <div className='flex flex-col gap-6'>
          {data.map((item, i) => (
            <div key={i} className='border border-neutral-200 rounded-xl p-4 flex flex-col gap-3'>
              <div className='flex justify-between items-center'>
                <span className='text-sm font-semibold'>{item.name || `Partner ${i + 1}`}</span>
                <button onClick={() => removeArrayItem(i)} className='text-red-500 hover:text-red-700'><Trash2 className='w-4 h-4' /></button>
              </div>
              <div>
                <label className='text-xs font-medium text-neutral-600'>Name</label>
                <input type='text' value={item.name || ""} onChange={(e) => updateArrayItem(i, "name", e.target.value)} className='mt-1 w-full border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-black' />
              </div>
              <ImageUploadField value={item.logo} onChange={(v) => updateArrayItem(i, "logo", v)} label='Logo' />
            </div>
          ))}
          <button onClick={() => addArrayItem({ id: `partner-${Date.now()}`, name: "", logo: "" })} className='inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-black'>
            <Plus className='w-4 h-4' /> Add Partner
          </button>
        </div>
      );
    }

    if (activeSection === "ledProjects") {
      return (
        <div className='flex flex-col gap-4'>
          {data.map((item, i) => (
            <div key={i} className='border border-neutral-200 rounded-xl p-4 grid grid-cols-1 md:grid-cols-4 gap-3 items-end'>
              <div className='md:col-span-2'>
                <label className='text-xs font-medium text-neutral-600'>Authority</label>
                <input type='text' value={item.authority || ""} onChange={(e) => updateArrayItem(i, "authority", e.target.value)} className='mt-1 w-full border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-black' />
              </div>
              <div>
                <label className='text-xs font-medium text-neutral-600'>Type</label>
                <input type='text' value={item.type || ""} onChange={(e) => updateArrayItem(i, "type", e.target.value)} className='mt-1 w-full border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-black' />
              </div>
              <div className='flex gap-2 items-end'>
                <div className='flex-1'>
                  <label className='text-xs font-medium text-neutral-600'>Qty</label>
                  <input type='number' value={item.quantity || ""} onChange={(e) => updateArrayItem(i, "quantity", Number(e.target.value))} className='mt-1 w-full border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-black' />
                </div>
                <button onClick={() => removeArrayItem(i)} className='text-red-500 hover:text-red-700 p-2'><Trash2 className='w-4 h-4' /></button>
              </div>
            </div>
          ))}
          <button onClick={() => addArrayItem({ authority: "", type: "", quantity: 1 })} className='inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-black'>
            <Plus className='w-4 h-4' /> Add LED Project
          </button>
        </div>
      );
    }

    if (activeSection === "visionSections") {
      return (
        <div className='flex flex-col gap-6'>
          {data.map((item, i) => (
            <div key={i} className='border border-neutral-200 rounded-xl p-4 flex flex-col gap-3'>
              <span className='text-sm font-semibold'>{item.subtitle || `Section ${i + 1}`}</span>
              {["title", "subtitle", "description"].map((f) => (
                <div key={f}>
                  <label className='text-xs font-medium text-neutral-600 capitalize'>{f}</label>
                  {f === "description" ? (
                    <textarea value={item[f] || ""} onChange={(e) => updateArrayItem(i, f, e.target.value)} rows={3} className='mt-1 w-full border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-black' />
                  ) : (
                    <input type='text' value={item[f] || ""} onChange={(e) => updateArrayItem(i, f, e.target.value)} className='mt-1 w-full border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-black' />
                  )}
                </div>
              ))}
              <ImageUploadField value={item.image} onChange={(v) => updateArrayItem(i, "image", v)} label='Section Image' />
            </div>
          ))}
        </div>
      );
    }

    if (activeSection === "teamMembers") {
      return (
        <div className='flex flex-col gap-6'>
          {data.map((item, i) => (
            <div key={i} className='border border-neutral-200 rounded-xl p-4 flex flex-col gap-3'>
              <div className='flex justify-between items-center'>
                <span className='text-sm font-semibold'>{item.name || `Member ${i + 1}`}</span>
                <button onClick={() => removeArrayItem(i)} className='text-red-500 hover:text-red-700'><Trash2 className='w-4 h-4' /></button>
              </div>
              {["name", "role", "department", "bio", "email"].map((f) => (
                <div key={f}>
                  <label className='text-xs font-medium text-neutral-600 capitalize'>{f}</label>
                  {f === "bio" ? (
                    <textarea value={item[f] || ""} onChange={(e) => updateArrayItem(i, f, e.target.value)} rows={2} className='mt-1 w-full border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-black' />
                  ) : (
                    <input type='text' value={item[f] || ""} onChange={(e) => updateArrayItem(i, f, e.target.value)} className='mt-1 w-full border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-black' />
                  )}
                </div>
              ))}
              <ImageUploadField value={item.image} onChange={(v) => updateArrayItem(i, "image", v)} label='Photo' />
            </div>
          ))}
          <button onClick={() => addArrayItem({ id: `member-${Date.now()}`, name: "", role: "", department: "", bio: "", email: "", image: "" })} className='inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-black'>
            <Plus className='w-4 h-4' /> Add Team Member
          </button>
        </div>
      );
    }

    return <p className='text-neutral-500'>Select a section to edit.</p>;
  };

  return (
    <div className='min-h-screen bg-neutral-100 flex'>
      {/* Sidebar */}
      <aside className='w-64 bg-neutral-950 text-white flex flex-col shrink-0'>
        <div className='p-6 border-b border-neutral-800'>
          <h1 className='text-lg font-semibold'>Global Enterprise</h1>
          <p className='text-xs text-neutral-400 mt-1'>Content Dashboard</p>
        </div>
        <nav className='flex-1 p-4 flex flex-col gap-1'>
          {SECTIONS.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveSection(key)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeSection === key
                  ? "bg-white text-black"
                  : "text-neutral-400 hover:text-white hover:bg-neutral-800"
              }`}
            >
              <Icon className='w-4 h-4' />
              {label}
            </button>
          ))}
        </nav>
        <div className='p-4 border-t border-neutral-800'>
          <button
            onClick={handleLogout}
            className='flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors w-full px-3 py-2'
          >
            <LogOut className='w-4 h-4' />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className='flex-1 flex flex-col'>
        <header className='bg-white border-b border-neutral-200 px-8 py-4 flex items-center justify-between'>
          <h2 className='text-xl font-semibold text-neutral-900'>
            {SECTIONS.find((s) => s.key === activeSection)?.label}
          </h2>
          <div className='flex items-center gap-3'>
            {message && (
              <span className={`text-sm ${message.includes("success") ? "text-emerald-600" : "text-red-600"}`}>
                {message}
              </span>
            )}
            <button
              onClick={handleSave}
              disabled={saving}
              className='inline-flex items-center gap-2 bg-black text-white font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-neutral-800 transition-all disabled:opacity-50'
            >
              <Save className='w-4 h-4' />
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </header>
        <div className='flex-1 p-8 overflow-y-auto'>
          <div className='max-w-3xl bg-white rounded-2xl border border-neutral-200 p-6'>
            {renderEditor()}
          </div>
        </div>
      </main>
    </div>
  );
}
