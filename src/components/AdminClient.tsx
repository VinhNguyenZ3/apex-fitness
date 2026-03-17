"use client";

import { useState } from "react";

const MUSCLE_GROUPS = ["CHEST", "BACK", "SHOULDERS", "ARMS", "CORE", "LEGS", "GLUTES", "FULL_BODY", "CARDIO"];
const DIFFICULTIES = ["BEGINNER", "INTERMEDIATE", "ADVANCED", "ELITE"];

export default function AdminClient() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    videoUrl: "",
    imageUrl: "",
    muscleGroup: "CHEST",
    difficulty: "BEGINNER",
    isPremium: false,
    duration: "",
    calories: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setLoading(true);

    try {
      const res = await fetch("/api/admin/workouts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          duration: form.duration ? Number(form.duration) : undefined,
          calories: form.calories ? Number(form.calories) : undefined,
          videoUrl: form.videoUrl || undefined,
          imageUrl: form.imageUrl || undefined,
        }),
      });

      if (res.ok) {
        setMessage({ type: "success", text: "Workout created successfully!" });
        setForm({
          name: "", description: "", videoUrl: "", imageUrl: "",
          muscleGroup: "CHEST", difficulty: "BEGINNER", isPremium: false,
          duration: "", calories: "",
        });
      } else {
        const data = await res.json();
        setMessage({ type: "error", text: data.error || "Failed to create workout" });
      }
    } catch {
      setMessage({ type: "error", text: "Network error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="pt-24 pb-16 max-w-3xl mx-auto px-6">
      <div className="fade-in-up">
        <div className="inline-flex items-center gap-2 px-4 py-2 border border-[#00ff87]/30 mb-4">
          <div className="w-2 h-2 bg-[#00ff87] rotate-45" />
          <span className="text-xs tracking-[0.3em] uppercase text-[#00ff87]">Admin Panel</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2">
          MANAGE <span className="gradient-text">WORKOUTS</span>
        </h1>
        <p className="text-sm text-[#666] mb-10">Create and manage workout content for the platform.</p>

        {message && (
          <div
            className={`mb-6 p-4 border text-sm ${
              message.type === "success"
                ? "bg-[#00ff87]/10 border-[#00ff87]/20 text-[#00ff87]"
                : "bg-[#ff4757]/10 border-[#ff4757]/20 text-[#ff4757]"
            }`}
          >
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-6 bg-[#111] border border-[#1a1a1a] space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs tracking-widest uppercase text-[#666] mb-2">Workout Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#222] text-white placeholder-[#444] focus:border-[#00ff87] focus:outline-none"
                placeholder="Barbell Bench Press"
              />
            </div>
            <div>
              <label className="block text-xs tracking-widest uppercase text-[#666] mb-2">Muscle Group</label>
              <select
                value={form.muscleGroup}
                onChange={(e) => setForm({ ...form, muscleGroup: e.target.value })}
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#222] text-white focus:border-[#00ff87] focus:outline-none"
              >
                {MUSCLE_GROUPS.map((mg) => (
                  <option key={mg} value={mg}>{mg.replace("_", " ")}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs tracking-widest uppercase text-[#666] mb-2">Description</label>
            <textarea
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={4}
              className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#222] text-white placeholder-[#444] focus:border-[#00ff87] focus:outline-none resize-none"
              placeholder="Detailed description of the workout..."
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs tracking-widest uppercase text-[#666] mb-2">Difficulty</label>
              <select
                value={form.difficulty}
                onChange={(e) => setForm({ ...form, difficulty: e.target.value })}
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#222] text-white focus:border-[#00ff87] focus:outline-none"
              >
                {DIFFICULTIES.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs tracking-widest uppercase text-[#666] mb-2">Duration (min)</label>
              <input
                type="number"
                min={1}
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#222] text-white placeholder-[#444] focus:border-[#00ff87] focus:outline-none"
                placeholder="30"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs tracking-widest uppercase text-[#666] mb-2">Video URL</label>
              <input
                type="url"
                value={form.videoUrl}
                onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#222] text-white placeholder-[#444] focus:border-[#00ff87] focus:outline-none"
                placeholder="https://res.cloudinary.com/..."
              />
            </div>
            <div>
              <label className="block text-xs tracking-widest uppercase text-[#666] mb-2">Image URL</label>
              <input
                type="url"
                value={form.imageUrl}
                onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#222] text-white placeholder-[#444] focus:border-[#00ff87] focus:outline-none"
                placeholder="https://res.cloudinary.com/..."
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs tracking-widest uppercase text-[#666] mb-2">Calories</label>
              <input
                type="number"
                min={1}
                value={form.calories}
                onChange={(e) => setForm({ ...form, calories: e.target.value })}
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#222] text-white placeholder-[#444] focus:border-[#00ff87] focus:outline-none"
                placeholder="200"
              />
            </div>
            <div className="flex items-end pb-1">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isPremium}
                  onChange={(e) => setForm({ ...form, isPremium: e.target.checked })}
                  className="w-5 h-5 accent-[#00ff87]"
                />
                <span className="text-sm text-[#a0a0a0] tracking-wider uppercase">Premium Only</span>
              </label>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-[#00ff87] text-black font-bold tracking-wide uppercase hover:bg-[#00cc6a] transition-colors disabled:opacity-50"
          >
            {loading ? "Creating..." : "Create Workout"}
          </button>
        </form>
      </div>
    </main>
  );
}
