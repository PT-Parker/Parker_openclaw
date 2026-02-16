"use client";

import { useState, useMemo } from "react";
import { Skill, SkillStatus } from "@/types/skill";
import { categories } from "@/data/skills";

interface SkillCardProps {
  skill: Skill;
  onEdit?: (skill: Skill) => void;
  onDelete?: (id: string) => void;
}

function SkillCard({ skill, onEdit, onDelete }: SkillCardProps) {
  const statusConfig: Record<SkillStatus, { label: string; color: string; bg: string }> = {
    active: { label: "啟用中", color: "text-emerald-700", bg: "bg-emerald-50 border-emerald-200" },
    installed: { label: "已安裝", color: "text-blue-700", bg: "bg-blue-50 border-blue-200" },
    available: { label: "可安裝", color: "text-gray-500", bg: "bg-gray-50 border-gray-200" },
  };

  const cfg = statusConfig[skill.status];

  return (
    <div className="group relative bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg hover:shadow-gray-100/50 hover:border-gray-200 transition-all duration-300">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3.5 min-w-0">
          <span className="text-2xl flex-shrink-0 mt-0.5">{skill.emoji}</span>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold text-gray-900 text-[15px]">{skill.name}</h3>
              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border ${cfg.bg} ${cfg.color}`}>
                {cfg.label}
              </span>
              {skill.source === "custom" && (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-violet-50 text-violet-600 border border-violet-200">
                  自訂
                </span>
              )}
            </div>
            <p className="text-sm text-gray-500 mt-1 line-clamp-2 leading-relaxed">{skill.description}</p>
            <div className="flex items-center gap-2 mt-2.5 flex-wrap">
              <span className="text-[11px] text-gray-400 bg-gray-50 px-2 py-0.5 rounded-md">{skill.category}</span>
              {skill.requires && skill.requires.length > 0 && (
                <span className="text-[11px] text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md">
                  需要: {skill.requires.join(", ")}
                </span>
              )}
              {skill.tags?.map((tag) => (
                <span key={tag} className="text-[11px] text-sky-600 bg-sky-50 px-2 py-0.5 rounded-md">{tag}</span>
              ))}
            </div>
          </div>
        </div>
        {skill.source === "custom" && (
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {onEdit && (
              <button
                onClick={() => onEdit(skill)}
                className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
                title="編輯"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(skill.id)}
                className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                title="刪除"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

interface SkillFormProps {
  skill?: Skill | null;
  onSubmit: (skill: Skill) => void;
  onCancel: () => void;
}

function SkillForm({ skill, onSubmit, onCancel }: SkillFormProps) {
  const [form, setForm] = useState<Partial<Skill>>({
    id: skill?.id || "",
    name: skill?.name || "",
    description: skill?.description || "",
    emoji: skill?.emoji || "🔧",
    category: skill?.category || "自訂",
    status: skill?.status || "available",
    homepage: skill?.homepage || "",
    notes: skill?.notes || "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.id || !form.name || !form.description) return;
    onSubmit({
      id: form.id!,
      name: form.name!,
      description: form.description!,
      emoji: form.emoji || "🔧",
      source: "custom",
      status: form.status as SkillStatus || "available",
      category: form.category || "自訂",
      homepage: form.homepage,
      notes: form.notes,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">
            {skill ? "編輯 Skill" : "新增自訂 Skill"}
          </h2>
          <p className="text-sm text-gray-500 mt-0.5">建立屬於你的自訂技能</p>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-[60px_1fr] gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">Emoji</label>
              <input
                type="text"
                value={form.emoji}
                onChange={(e) => setForm({ ...form, emoji: e.target.value })}
                className="w-full text-center text-2xl p-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400 transition-all"
                maxLength={4}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">名稱 *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400 transition-all text-sm"
                placeholder="My Skill"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">ID *</label>
            <input
              type="text"
              value={form.id}
              onChange={(e) => setForm({ ...form, id: e.target.value.toLowerCase().replace(/\s+/g, "-") })}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400 transition-all text-sm font-mono"
              placeholder="my-skill"
              required
              disabled={!!skill}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">描述 *</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400 transition-all text-sm resize-none"
              rows={3}
              placeholder="描述這個 skill 的功能..."
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">分類</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400 transition-all text-sm bg-white"
              >
                {categories.filter((c) => c !== "全部").map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1.5">狀態</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as SkillStatus })}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400 transition-all text-sm bg-white"
              >
                <option value="available">可安裝</option>
                <option value="installed">已安裝</option>
                <option value="active">啟用中</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">首頁連結</label>
            <input
              type="url"
              value={form.homepage}
              onChange={(e) => setForm({ ...form, homepage: e.target.value })}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400 transition-all text-sm"
              placeholder="https://..."
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">備註</label>
            <textarea
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400 transition-all text-sm resize-none"
              rows={2}
              placeholder="任何額外資訊..."
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-xl transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-medium text-white bg-violet-600 hover:bg-violet-700 rounded-xl transition-colors shadow-sm"
            >
              {skill ? "儲存變更" : "建立 Skill"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface SkillsDashboardProps {
  initialSkills: Skill[];
}

export default function SkillsDashboard({ initialSkills }: SkillsDashboardProps) {
  const [skills, setSkills] = useState<Skill[]>(initialSkills);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("全部");
  const [selectedSource, setSelectedSource] = useState<"all" | "builtin" | "custom">("all");
  const [selectedStatus, setSelectedStatus] = useState<"all" | SkillStatus>("all");
  const [showForm, setShowForm] = useState(false);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const filteredSkills = useMemo(() => {
    return skills.filter((skill) => {
      const matchSearch =
        !search ||
        skill.name.toLowerCase().includes(search.toLowerCase()) ||
        skill.description.toLowerCase().includes(search.toLowerCase()) ||
        skill.id.toLowerCase().includes(search.toLowerCase());
      const matchCategory = selectedCategory === "全部" || skill.category === selectedCategory;
      const matchSource =
        selectedSource === "all" || skill.source === selectedSource;
      const matchStatus =
        selectedStatus === "all" || skill.status === selectedStatus;
      return matchSearch && matchCategory && matchSource && matchStatus;
    });
  }, [skills, search, selectedCategory, selectedSource, selectedStatus]);

  const stats = useMemo(() => {
    return {
      total: skills.length,
      active: skills.filter((s) => s.status === "active").length,
      builtin: skills.filter((s) => s.source === "builtin").length,
      custom: skills.filter((s) => s.source === "custom").length,
    };
  }, [skills]);

  const handleCreate = async (skill: Skill) => {
    const res = await fetch("/api/skills", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(skill),
    });
    if (res.ok) {
      const newSkill = await res.json();
      setSkills((prev) => [...prev, newSkill]);
      setShowForm(false);
    } else {
      const err = await res.json();
      alert(err.error || "建立失敗");
    }
  };

  const handleUpdate = async (skill: Skill) => {
    const res = await fetch("/api/skills", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(skill),
    });
    if (res.ok) {
      const updated = await res.json();
      setSkills((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
      setEditingSkill(null);
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/skills?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      setSkills((prev) => prev.filter((s) => s.id !== id));
      setDeleteConfirm(null);
    }
  };

  const usedCategories = useMemo(() => {
    const cats = new Set(skills.map((s) => s.category));
    return categories.filter((c) => c === "全部" || cats.has(c));
  }, [skills]);

  return (
    <div className="min-h-screen bg-[#fafafa]">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center shadow-sm">
                <span className="text-white text-lg">⚡</span>
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900 tracking-tight">Skills Manager</h1>
                <p className="text-xs text-gray-400">OpenClaw 技能管理</p>
              </div>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium rounded-xl transition-colors shadow-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              新增 Skill
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "總計", value: stats.total, icon: "📦", color: "from-gray-50 to-gray-100 border-gray-200" },
            { label: "啟用中", value: stats.active, icon: "✅", color: "from-emerald-50 to-green-50 border-emerald-200" },
            { label: "內建", value: stats.builtin, icon: "🔧", color: "from-blue-50 to-indigo-50 border-blue-200" },
            { label: "自訂", value: stats.custom, icon: "✨", color: "from-violet-50 to-purple-50 border-violet-200" },
          ].map((stat) => (
            <div key={stat.label} className={`bg-gradient-to-br ${stat.color} border rounded-2xl p-4`}>
              <div className="flex items-center justify-between">
                <span className="text-2xl">{stat.icon}</span>
                <span className="text-2xl font-bold text-gray-900">{stat.value}</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="space-y-3">
          {/* Search */}
          <div className="relative">
            <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="搜尋 skills..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400 transition-all text-sm"
            />
          </div>

          {/* Filter pills */}
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs text-gray-400 mr-1">來源:</span>
              {([["all", "全部"], ["builtin", "內建"], ["custom", "自訂"]] as const).map(([val, label]) => (
                <button
                  key={val}
                  onClick={() => setSelectedSource(val)}
                  className={`px-3 py-1 text-xs rounded-lg transition-all ${
                    selectedSource === val
                      ? "bg-violet-600 text-white shadow-sm"
                      : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs text-gray-400 mr-1">狀態:</span>
              {([["all", "全部"], ["active", "啟用"], ["installed", "已裝"], ["available", "可裝"]] as const).map(([val, label]) => (
                <button
                  key={val}
                  onClick={() => setSelectedStatus(val)}
                  className={`px-3 py-1 text-xs rounded-lg transition-all ${
                    selectedStatus === val
                      ? "bg-violet-600 text-white shadow-sm"
                      : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Category tabs */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
            {usedCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs rounded-lg whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? "bg-gray-900 text-white shadow-sm"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <p className="text-xs text-gray-400">
          顯示 {filteredSkills.length} / {skills.length} 個 skills
        </p>

        {/* Skills Grid */}
        <div className="grid gap-3 sm:grid-cols-2">
          {filteredSkills.map((skill) => (
            <SkillCard
              key={skill.id}
              skill={skill}
              onEdit={(s) => setEditingSkill(s)}
              onDelete={(id) => setDeleteConfirm(id)}
            />
          ))}
        </div>

        {filteredSkills.length === 0 && (
          <div className="text-center py-16">
            <span className="text-4xl">🔍</span>
            <p className="text-gray-500 mt-3 text-sm">沒有找到符合條件的 skills</p>
          </div>
        )}
      </main>

      {/* Create/Edit Modal */}
      {(showForm || editingSkill) && (
        <SkillForm
          skill={editingSkill}
          onSubmit={editingSkill ? handleUpdate : handleCreate}
          onCancel={() => {
            setShowForm(false);
            setEditingSkill(null);
          }}
        />
      )}

      {/* Delete Confirm */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center">
            <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900">確定刪除？</h3>
            <p className="text-sm text-gray-500 mt-1">此操作無法復原</p>
            <div className="flex gap-3 mt-5">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-xl transition-colors"
              >
                取消
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 px-4 py-2 text-sm font-medium text-white bg-red-500 hover:bg-red-600 rounded-xl transition-colors"
              >
                刪除
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
