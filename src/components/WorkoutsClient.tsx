"use client";

import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

const MUSCLE_GROUPS = ["ALL", "CHEST", "BACK", "SHOULDERS", "ARMS", "CORE", "LEGS", "GLUTES", "FULL_BODY", "CARDIO"];
const DIFFICULTIES = ["ALL", "BEGINNER", "INTERMEDIATE", "ADVANCED", "ELITE"];

interface Workout {
  id: string;
  name: string;
  description: string;
  muscleGroup: string;
  difficulty: string;
  duration: number | null;
  calories: number | null;
  imageUrl: string | null;
  isPremium: boolean;
}

export default function WorkoutsClient() {
  const searchParams = useSearchParams();
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);
  const [muscleGroup, setMuscleGroup] = useState(searchParams.get("muscleGroup") || "ALL");
  const [difficulty, setDifficulty] = useState("ALL");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchWorkouts = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (muscleGroup !== "ALL") params.set("muscleGroup", muscleGroup);
    if (difficulty !== "ALL") params.set("difficulty", difficulty);
    if (search) params.set("search", search);
    params.set("page", String(page));

    try {
      const res = await fetch(`/api/workouts?${params}`);
      const data = await res.json();
      setWorkouts(data.workouts || []);
      setTotalPages(data.pagination?.totalPages || 1);
    } catch {
      setWorkouts([]);
    } finally {
      setLoading(false);
    }
  }, [muscleGroup, difficulty, search, page]);

  useEffect(() => {
    fetchWorkouts();
  }, [fetchWorkouts]);

  return (
    <main className="pt-24 pb-16 max-w-7xl mx-auto px-6">
      {/* Header */}
      <div className="mb-12 fade-in-up">
        <div className="inline-flex items-center gap-2 px-4 py-2 border border-[#222] mb-4">
          <div className="w-2 h-2 bg-[#00ff87] rotate-45" />
          <span className="text-xs tracking-[0.3em] uppercase text-[#a0a0a0]">Catalog</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black tracking-tight">
          WORKOUT <span className="gradient-text">LIBRARY</span>
        </h1>
      </div>

      {/* Filters */}
      <div className="mb-8 space-y-4">
        <div className="relative">
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search workouts..."
            className="w-full px-5 py-3 bg-[#111] border border-[#1a1a1a] text-white placeholder-[#444] focus:border-[#00ff87] focus:outline-none transition-colors"
          />
        </div>

        <div>
          <p className="text-xs tracking-widest uppercase text-[#666] mb-3">Muscle Group</p>
          <div className="flex flex-wrap gap-2">
            {MUSCLE_GROUPS.map((mg) => (
              <button
                key={mg}
                onClick={() => { setMuscleGroup(mg); setPage(1); }}
                className={`px-4 py-2 text-xs tracking-wider uppercase transition-all ${
                  muscleGroup === mg
                    ? "bg-[#00ff87] text-black font-bold"
                    : "bg-[#111] border border-[#1a1a1a] text-[#666] hover:text-white hover:border-[#333]"
                }`}
              >
                {mg.replace("_", " ")}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs tracking-widest uppercase text-[#666] mb-3">Difficulty</p>
          <div className="flex flex-wrap gap-2">
            {DIFFICULTIES.map((d) => (
              <button
                key={d}
                onClick={() => { setDifficulty(d); setPage(1); }}
                className={`px-4 py-2 text-xs tracking-wider uppercase transition-all ${
                  difficulty === d
                    ? "bg-[#00ff87] text-black font-bold"
                    : "bg-[#111] border border-[#1a1a1a] text-[#666] hover:text-white hover:border-[#333]"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Workout Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-64 bg-[#111] border border-[#1a1a1a] animate-pulse" />
          ))}
        </div>
      ) : workouts.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 stagger-children">
            {workouts.map((workout) => (
              <WorkoutCard key={workout.id} workout={workout} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 mt-10">
              <button
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="px-4 py-2 border border-[#222] text-sm tracking-wider uppercase disabled:opacity-30 hover:border-[#444] transition-colors"
              >
                Prev
              </button>
              <span className="text-sm text-[#666]">
                {page} / {totalPages}
              </span>
              <button
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="px-4 py-2 border border-[#222] text-sm tracking-wider uppercase disabled:opacity-30 hover:border-[#444] transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-24">
          <div className="w-20 h-20 mx-auto mb-6 border border-[#222] flex items-center justify-center rotate-45">
            <span className="text-2xl -rotate-45 text-[#333]">?</span>
          </div>
          <p className="text-[#666] text-lg">No workouts found matching your filters.</p>
          <button
            onClick={() => { setMuscleGroup("ALL"); setDifficulty("ALL"); setSearch(""); setPage(1); }}
            className="mt-4 text-sm text-[#00ff87] hover:underline tracking-wider uppercase"
          >
            Clear Filters
          </button>
        </div>
      )}
    </main>
  );
}

function WorkoutCard({ workout }: { workout: Workout }) {
  return (
    <Link
      href={`/workouts/${workout.id}`}
      className="group relative p-6 bg-[#111] border border-[#1a1a1a] hover:border-[#00ff87]/30 transition-all motion-hover"
    >
      {workout.isPremium && (
        <div className="absolute top-4 right-4 px-2 py-1 bg-[#00ff87] text-black text-[10px] font-bold tracking-wider uppercase">
          Premium
        </div>
      )}

      <div className="w-12 h-12 bg-[#1a1a1a] flex items-center justify-center mb-4">
        <div className="w-3 h-3 bg-[#00ff87] rotate-45 group-hover:scale-110 transition-transform" />
      </div>

      <h3 className="font-bold text-lg tracking-tight mb-2 group-hover:text-[#00ff87] transition-colors">
        {workout.name}
      </h3>
      <p className="text-sm text-[#666] line-clamp-2 mb-4">{workout.description}</p>

      <div className="flex items-center gap-4 text-xs text-[#444]">
        <span className="px-2 py-1 bg-[#0a0a0a] tracking-wider uppercase">{workout.muscleGroup.replace("_", " ")}</span>
        <span className="px-2 py-1 bg-[#0a0a0a] tracking-wider uppercase">{workout.difficulty}</span>
        {workout.duration && <span>{workout.duration}min</span>}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00ff87] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
    </Link>
  );
}
