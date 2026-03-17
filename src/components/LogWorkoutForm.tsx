"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface SetData {
  reps: number;
  weight: number;
}

export default function LogWorkoutForm({ workoutId }: { workoutId: string }) {
  const router = useRouter();
  const [duration, setDuration] = useState("");
  const [sets, setSets] = useState<SetData[]>([{ reps: 0, weight: 0 }]);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const addSet = () => setSets([...sets, { reps: 0, weight: 0 }]);
  const removeSet = (index: number) => {
    if (sets.length > 1) setSets(sets.filter((_, i) => i !== index));
  };

  const updateSet = (index: number, field: keyof SetData, value: number) => {
    const newSets = [...sets];
    newSets[index] = { ...newSets[index], [field]: value };
    setSets(newSets);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/logs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          workoutId,
          duration: Number(duration),
          setsData: sets,
          notes: notes || undefined,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Failed to log workout");
        return;
      }

      setSuccess(true);
      setTimeout(() => router.push("/dashboard"), 1500);
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="p-8 bg-[#111] border border-[#00ff87]/30 text-center">
        <div className="w-12 h-12 mx-auto mb-4 bg-[#00ff87] rotate-45 flex items-center justify-center">
          <svg className="w-6 h-6 text-black -rotate-45" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="square" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className="font-bold text-lg">Workout Logged!</p>
        <p className="text-sm text-[#666] mt-1">Redirecting to dashboard...</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 bg-[#111] border border-[#1a1a1a] space-y-6">
      {error && (
        <div className="p-3 bg-[#ff4757]/10 border border-[#ff4757]/20 text-[#ff4757] text-sm">
          {error}
        </div>
      )}

      <div>
        <label className="block text-xs tracking-widest uppercase text-[#666] mb-2">Duration (minutes)</label>
        <input
          type="number"
          required
          min={1}
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#222] text-white placeholder-[#444] focus:border-[#00ff87] focus:outline-none transition-colors"
          placeholder="45"
        />
      </div>

      {/* Sets */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-xs tracking-widest uppercase text-[#666]">Sets</label>
          <button
            type="button"
            onClick={addSet}
            className="text-xs text-[#00ff87] tracking-wider uppercase hover:underline"
          >
            + Add Set
          </button>
        </div>
        <div className="space-y-2">
          {sets.map((set, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="text-xs text-[#444] w-6">{i + 1}.</span>
              <input
                type="number"
                min={0}
                value={set.reps || ""}
                onChange={(e) => updateSet(i, "reps", Number(e.target.value))}
                placeholder="Reps"
                className="flex-1 px-3 py-2 bg-[#0a0a0a] border border-[#222] text-white text-sm placeholder-[#444] focus:border-[#00ff87] focus:outline-none"
              />
              <input
                type="number"
                min={0}
                step={0.5}
                value={set.weight || ""}
                onChange={(e) => updateSet(i, "weight", Number(e.target.value))}
                placeholder="Weight (lbs)"
                className="flex-1 px-3 py-2 bg-[#0a0a0a] border border-[#222] text-white text-sm placeholder-[#444] focus:border-[#00ff87] focus:outline-none"
              />
              {sets.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeSet(i)}
                  className="text-[#666] hover:text-[#ff4757] transition-colors text-xs"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs tracking-widest uppercase text-[#666] mb-2">Notes (optional)</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          maxLength={500}
          rows={3}
          className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#222] text-white placeholder-[#444] focus:border-[#00ff87] focus:outline-none transition-colors resize-none"
          placeholder="How did this session feel?"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-4 bg-[#00ff87] text-black font-bold tracking-wide uppercase hover:bg-[#00cc6a] transition-colors disabled:opacity-50"
      >
        {loading ? "Logging..." : "Log Workout"}
      </button>
    </form>
  );
}
