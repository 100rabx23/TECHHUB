"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  ExternalLink,
  FileText,
  FolderKanban,
  Inbox,
  Layers,
  LogOut,
  Plus,
  Shield,
  Trash2,
} from "lucide-react";
import type {
  BlogPostRecord,
  EnquiryRecord,
  ProjectRecord,
  ServiceRecord,
} from "@/db/schema";
import type { AdminSessionPayload } from "@/lib/auth";

interface AdminDashboardClientProps {
  session: AdminSessionPayload;
  initialEnquiries: EnquiryRecord[];
  initialProjects: ProjectRecord[];
  initialBlogs: BlogPostRecord[];
  initialServices: ServiceRecord[];
}

type TabKey = "enquiries" | "projects" | "blogs" | "services";

export function AdminDashboardClient({
  session,
  initialEnquiries,
  initialProjects,
  initialBlogs,
  initialServices,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabKey>("enquiries");
  const [enquiriesList, setEnquiriesList] = useState(initialEnquiries);
  const [projectsList, setProjectsList] = useState(initialProjects);
  const [blogsList, setBlogsList] = useState(initialBlogs);
  const [servicesList, setServicesList] = useState(initialServices);

  const [enquiryFilter, setEnquiryFilter] = useState("all");
  const [notice, setNotice] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // New Project Form state
  const [showNewProject, setShowNewProject] = useState(false);
  const [newProjTitle, setNewProjTitle] = useState("");
  const [newProjSlug, setNewProjSlug] = useState("");
  const [newProjIndustry, setNewProjIndustry] = useState("Startups");
  const [newProjCategory, setNewProjCategory] = useState("Web Development");
  const [newProjTech, setNewProjTech] = useState("Next.js, TypeScript, PostgreSQL");
  const [newProjSummary, setNewProjSummary] = useState("");
  const [newProjIsDemo, setNewProjIsDemo] = useState(true);

  // New Blog Form state
  const [showNewBlog, setShowNewBlog] = useState(false);
  const [newBlogTitle, setNewBlogTitle] = useState("");
  const [newBlogSlug, setNewBlogSlug] = useState("");
  const [newBlogCategory, setNewBlogCategory] = useState("Engineering");
  const [newBlogExcerpt, setNewBlogExcerpt] = useState("");
  const [newBlogContent, setNewBlogContent] = useState("");
  const [newBlogTags, setNewBlogTags] = useState("Next.js, Architecture");

  // Service editing state
  const [editingServiceId, setEditingServiceId] = useState<number | null>(null);
  const [editSvcShortDesc, setEditSvcShortDesc] = useState("");
  const [editSvcActive, setEditSvcActive] = useState(true);

  function flash(type: "ok" | "err", text: string) {
    setNotice({ type, text });
    setTimeout(() => setNotice(null), 4000);
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  async function updateEnquiryStatus(id: number, status: string) {
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const data = await res.json();
    if (!res.ok) {
      flash("err", data.error || "Failed to update enquiry.");
      return;
    }
    setEnquiriesList((prev) => prev.map((e) => (e.id === id ? data.enquiry : e)));
    flash("ok", `Enquiry #${id} marked as ${status}.`);
  }

  async function deleteEnquiry(id: number) {
    const res = await fetch(`/api/admin/enquiries/${id}`, { method: "DELETE" });
    if (!res.ok) {
      const data = await res.json();
      flash("err", data.error || "Unable to delete enquiry.");
      return;
    }
    setEnquiriesList((prev) => prev.filter((e) => e.id !== id));
    flash("ok", `Enquiry #${id} deleted.`);
  }

  async function createProject(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug:
          newProjSlug.trim() ||
          newProjTitle
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, ""),
        title: newProjTitle,
        industry: newProjIndustry,
        category: newProjCategory,
        isDemo: newProjIsDemo,
        technologies: newProjTech
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        summary: newProjSummary,
        challenge: "Business workflow fragmentation and scalability constraints.",
        solution: "Modular, role-secured cloud-ready web architecture with PostgreSQL persistence.",
        architectureNotes: "TypeScript full-stack platform with automated CI/CD checks.",
        outcomes: ["Unified operational visibility", "Automated workflow reliability"],
        featured: true,
        published: true,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      flash("err", data.error || "Failed to create project.");
      return;
    }
    setProjectsList((prev) => [data.project, ...prev]);
    setShowNewProject(false);
    setNewProjTitle("");
    setNewProjSlug("");
    setNewProjSummary("");
    flash("ok", `Project "${data.project.title}" created.`);
  }

  async function toggleProjectPublished(project: ProjectRecord) {
    const res = await fetch(`/api/admin/projects/${project.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published: !project.published }),
    });
    const data = await res.json();
    if (!res.ok) {
      flash("err", data.error || "Failed to update project.");
      return;
    }
    setProjectsList((prev) => prev.map((p) => (p.id === project.id ? data.project : p)));
    flash("ok", `Project "${project.title}" ${data.project.published ? "published" : "unpublished"}.`);
  }

  async function deleteProject(id: number) {
    const res = await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
    if (!res.ok) {
      const data = await res.json();
      flash("err", data.error || "Unable to delete project.");
      return;
    }
    setProjectsList((prev) => prev.filter((p) => p.id !== id));
    flash("ok", "Project deleted.");
  }

  async function createBlog(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/blogs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug:
          newBlogSlug.trim() ||
          newBlogTitle
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, ""),
        title: newBlogTitle,
        category: newBlogCategory,
        excerpt: newBlogExcerpt,
        content: newBlogContent,
        authorName: session.name,
        authorRole: "Engineering Editorial",
        readTime: "4 min read",
        tags: newBlogTags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        published: true,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      flash("err", data.error || "Failed to create blog post.");
      return;
    }
    setBlogsList((prev) => [data.post, ...prev]);
    setShowNewBlog(false);
    setNewBlogTitle("");
    setNewBlogSlug("");
    setNewBlogExcerpt("");
    setNewBlogContent("");
    flash("ok", `Article "${data.post.title}" published.`);
  }

  async function toggleBlogPublished(post: BlogPostRecord) {
    const res = await fetch(`/api/admin/blogs/${post.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published: !post.published }),
    });
    const data = await res.json();
    if (!res.ok) {
      flash("err", data.error || "Failed to update article.");
      return;
    }
    setBlogsList((prev) => prev.map((b) => (b.id === post.id ? data.post : b)));
    flash("ok", `Article ${data.post.published ? "published" : "moved to draft"}.`);
  }

  async function deleteBlog(id: number) {
    const res = await fetch(`/api/admin/blogs/${id}`, { method: "DELETE" });
    if (!res.ok) {
      const data = await res.json();
      flash("err", data.error || "Unable to delete article.");
      return;
    }
    setBlogsList((prev) => prev.filter((b) => b.id !== id));
    flash("ok", "Article deleted.");
  }

  function startEditService(svc: ServiceRecord) {
    setEditingServiceId(svc.id);
    setEditSvcShortDesc(svc.shortDescription);
    setEditSvcActive(svc.active);
  }

  async function saveService(id: number) {
    const res = await fetch(`/api/admin/services/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        shortDescription: editSvcShortDesc,
        active: editSvcActive,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      flash("err", data.error || "Unable to update service.");
      return;
    }
    setServicesList((prev) => prev.map((s) => (s.id === id ? data.service : s)));
    setEditingServiceId(null);
    flash("ok", `Service "${data.service.title}" updated.`);
  }

  const visibleEnquiries =
    enquiryFilter === "all"
      ? enquiriesList
      : enquiriesList.filter((e) => e.type === enquiryFilter);

  const newEnquiryCount = enquiriesList.filter((e) => e.status === "new").length;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Bar */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-950 text-white">
              <Shield className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-950">SerabTech Admin Console</p>
              <p className="text-[11px] text-slate-500">
                Signed in as {session.email} ({session.role})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              View Public Site
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-950 px-3 py-1.5 text-xs font-medium text-white hover:bg-rose-600"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* KPI Strip */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Total Enquiries</p>
            <p className="mt-1 text-2xl font-semibold text-slate-950">{enquiriesList.length}</p>
            <p className="mt-1 text-xs text-blue-600">{newEnquiryCount} awaiting review</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Portfolio Projects</p>
            <p className="mt-1 text-2xl font-semibold text-slate-950">{projectsList.length}</p>
            <p className="mt-1 text-xs text-slate-500">
              {projectsList.filter((p) => p.published).length} published
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Blog Insights</p>
            <p className="mt-1 text-2xl font-semibold text-slate-950">{blogsList.length}</p>
            <p className="mt-1 text-xs text-slate-500">
              {blogsList.filter((b) => b.published).length} live articles
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">IT Service Lines</p>
            <p className="mt-1 text-2xl font-semibold text-slate-950">{servicesList.length}</p>
            <p className="mt-1 text-xs text-slate-500">
              {servicesList.filter((s) => s.active).length} active on site
            </p>
          </div>
        </div>

        {/* Status Banner */}
        {notice && (
          <div
            role="status"
            className={`mt-5 flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-medium ${
              notice.type === "ok"
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border-rose-200 bg-rose-50 text-rose-900"
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {notice.text}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="mt-6 flex flex-wrap gap-2 border-b border-slate-200 pb-3">
          {[
            { key: "enquiries", label: "Enquiries", icon: Inbox, count: enquiriesList.length },
            { key: "projects", label: "Projects", icon: FolderKanban, count: projectsList.length },
            { key: "blogs", label: "Blog Posts", icon: FileText, count: blogsList.length },
            { key: "services", label: "Services", icon: Layers, count: servicesList.length },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key as TabKey)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-slate-950 text-white"
                    : "bg-white text-slate-700 hover:bg-slate-100"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                    active ? "bg-white/15 text-white" : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* ENQUIRIES TAB */}
        {activeTab === "enquiries" && (
          <div className="mt-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {["all", "contact", "quote", "service", "internship", "career"].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setEnquiryFilter(t)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium capitalize ${
                      enquiryFilter === t
                        ? "bg-blue-600 text-white"
                        : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {visibleEnquiries.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
                No enquiries recorded in this category yet.
              </div>
            ) : (
              <div className="space-y-3">
                {visibleEnquiries.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-blue-50 px-2 py-0.5 font-mono text-[11px] font-medium text-blue-700 uppercase">
                            {item.type}
                          </span>
                          <h3 className="text-base font-semibold text-slate-950">{item.name}</h3>
                          <span className="text-xs text-slate-500">&lt;{item.email}&gt;</span>
                        </div>
                        <p className="text-xs text-slate-500">
                          {[
                            item.company && `Org: ${item.company}`,
                            item.phone && `Phone: ${item.phone}`,
                            item.serviceSlug && `Service: ${item.serviceSlug}`,
                            item.budgetRange && `Budget: ${item.budgetRange}`,
                            item.timeline && `Timeline: ${item.timeline}`,
                          ]
                            .filter(Boolean)
                            .join(" • ")}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          aria-label={`Status for enquiry ${item.id}`}
                          value={item.status}
                          onChange={(e) => updateEnquiryStatus(item.id, e.target.value)}
                          className="rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-800"
                        >
                          <option value="new">New</option>
                          <option value="in_review">In Review</option>
                          <option value="responded">Responded</option>
                          <option value="archived">Archived</option>
                        </select>
                        {session.role === "ADMIN" && (
                          <button
                            type="button"
                            onClick={() => deleteEnquiry(item.id)}
                            className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                            aria-label="Delete enquiry"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    <p className="mt-3 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
                      {item.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* PROJECTS TAB */}
        {activeTab === "projects" && (
          <div className="mt-6 space-y-5">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowNewProject((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
              >
                <Plus className="h-4 w-4" />
                {showNewProject ? "Cancel" : "Add Project"}
              </button>
            </div>

            {showNewProject && (
              <form
                onSubmit={createProject}
                className="space-y-4 rounded-xl border border-slate-200 bg-white p-6"
              >
                <h3 className="text-base font-semibold text-slate-950">New Portfolio Entry</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    required
                    placeholder="Project Title"
                    value={newProjTitle}
                    onChange={(e) => setNewProjTitle(e.target.value)}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                  <input
                    placeholder="Slug (auto-generated if empty)"
                    value={newProjSlug}
                    onChange={(e) => setNewProjSlug(e.target.value)}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                  <input
                    required
                    placeholder="Industry (e.g. Healthcare)"
                    value={newProjIndustry}
                    onChange={(e) => setNewProjIndustry(e.target.value)}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                  <input
                    required
                    placeholder="Category (e.g. Web Development)"
                    value={newProjCategory}
                    onChange={(e) => setNewProjCategory(e.target.value)}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <input
                  required
                  placeholder="Comma-separated technologies"
                  value={newProjTech}
                  onChange={(e) => setNewProjTech(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
                <textarea
                  required
                  rows={3}
                  placeholder="Project summary..."
                  value={newProjSummary}
                  onChange={(e) => setNewProjSummary(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
                <label className="flex items-center gap-2 text-xs text-slate-700">
                  <input
                    type="checkbox"
                    checked={newProjIsDemo}
                    onChange={(e) => setNewProjIsDemo(e.target.checked)}
                  />
                  Mark as Demonstration Build
                </label>
                <button
                  type="submit"
                  className="rounded-lg bg-slate-950 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-600"
                >
                  Save Project
                </button>
              </form>
            )}

            <div className="grid gap-4 md:grid-cols-2">
              {projectsList.map((proj) => (
                <div
                  key={proj.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                        {proj.industry}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 font-mono text-[11px] ${
                          proj.published
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {proj.published ? "Published" : "Hidden"}
                      </span>
                    </div>
                    <h3 className="mt-3 text-base font-semibold text-slate-950">{proj.title}</h3>
                    <p className="mt-1 text-xs text-slate-600">{proj.summary}</p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                    <button
                      type="button"
                      onClick={() => toggleProjectPublished(proj)}
                      className="text-xs font-semibold text-blue-600 hover:underline"
                    >
                      {proj.published ? "Unpublish" : "Publish"}
                    </button>
                    {session.role === "ADMIN" && (
                      <button
                        type="button"
                        onClick={() => deleteProject(proj.id)}
                        className="text-xs font-medium text-rose-600 hover:underline"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BLOGS TAB */}
        {activeTab === "blogs" && (
          <div className="mt-6 space-y-5">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowNewBlog((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
              >
                <Plus className="h-4 w-4" />
                {showNewBlog ? "Cancel" : "New Blog Article"}
              </button>
            </div>

            {showNewBlog && (
              <form
                onSubmit={createBlog}
                className="space-y-4 rounded-xl border border-slate-200 bg-white p-6"
              >
                <h3 className="text-base font-semibold text-slate-950">Publish Insight Article</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    required
                    placeholder="Article Title"
                    value={newBlogTitle}
                    onChange={(e) => setNewBlogTitle(e.target.value)}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                  <input
                    placeholder="Slug (auto-generated if empty)"
                    value={newBlogSlug}
                    onChange={(e) => setNewBlogSlug(e.target.value)}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                  <input
                    required
                    placeholder="Category (e.g. Engineering, Cloud & DevOps)"
                    value={newBlogCategory}
                    onChange={(e) => setNewBlogCategory(e.target.value)}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                  <input
                    placeholder="Tags (comma-separated)"
                    value={newBlogTags}
                    onChange={(e) => setNewBlogTags(e.target.value)}
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <input
                  required
                  placeholder="Short excerpt..."
                  value={newBlogExcerpt}
                  onChange={(e) => setNewBlogExcerpt(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
                <textarea
                  required
                  rows={5}
                  placeholder="Full article body (separate paragraphs with blank lines, prefix headings with ### )..."
                  value={newBlogContent}
                  onChange={(e) => setNewBlogContent(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-slate-950 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-600"
                >
                  Publish Article
                </button>
              </form>
            )}

            <div className="space-y-3">
              {blogsList.map((post) => (
                <div
                  key={post.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700">
                        {post.category}
                      </span>
                      <span className="text-xs text-slate-500">
                        {post.published ? "Published" : "Draft"}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-base font-semibold text-slate-950">{post.title}</h3>
                    <p className="mt-0.5 text-xs text-slate-500">/blog/{post.slug}</p>
                  </div>

                  <div className="flex shrink-0 items-center gap-4">
                    <button
                      type="button"
                      onClick={() => toggleBlogPublished(post)}
                      className="text-xs font-semibold text-blue-600 hover:underline"
                    >
                      {post.published ? "Move to Draft" : "Publish"}
                    </button>
                    {session.role === "ADMIN" && (
                      <button
                        type="button"
                        onClick={() => deleteBlog(post.id)}
                        className="text-xs font-medium text-rose-600 hover:underline"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SERVICES TAB */}
        {activeTab === "services" && (
          <div className="mt-6 space-y-3">
            {servicesList.map((svc) => (
              <div
                key={svc.id}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-700">
                        {svc.code}
                      </span>
                      <h3 className="text-base font-semibold text-slate-950">{svc.title}</h3>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${
                          svc.active
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {svc.active ? "Active" : "Inactive"}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600">{svc.shortDescription}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      editingServiceId === svc.id
                        ? setEditingServiceId(null)
                        : startEditService(svc)
                    }
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
                  >
                    {editingServiceId === svc.id ? "Cancel" : "Edit Service"}
                  </button>
                </div>

                {editingServiceId === svc.id && (
                  <div className="mt-4 space-y-3 border-t border-slate-100 pt-4">
                    <textarea
                      rows={2}
                      value={editSvcShortDesc}
                      onChange={(e) => setEditSvcShortDesc(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-2 text-xs text-slate-700">
                        <input
                          type="checkbox"
                          checked={editSvcActive}
                          onChange={(e) => setEditSvcActive(e.target.checked)}
                        />
                        Active on public site
                      </label>
                      <button
                        type="button"
                        onClick={() => saveService(svc.id)}
                        className="rounded-lg bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                      >
                        Save Changes
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
