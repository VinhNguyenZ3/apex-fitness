"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface SummaryData {
  week: { totalDuration: number; totalReps: number; totalSets: number; workoutCount: number };
  month: { totalDuration: number; totalReps: number; totalSets: number; workoutCount: number };
  recentActivity: {
    id: string;
    date: string;
    duration: number;
    setsData: any;
    workout: { name: string; muscleGroup: string; imageUrl: string | null };
  }[];
  totalWorkouts: number;
}

export default function DashboardClient() {
  const [data, setData] = useState<SummaryData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/dashboard/summary")
      .then((r) => r.json())
      .then(setData)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="pt-24 pb-16 max-w-7xl mx-auto px-6">
      {/* Header */}
      <div className="mb-12 fade-in-up">
        <div className="inline-flex items-center gap-2 px-4 py-2 border border-[#222] mb-4">
          <div className="w-2 h-2 bg-[#00ff87] rotate-45" />
          <span className="text-xs tracking-[0.3em] uppercase text-[#a0a0a0]">Dashboard</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black tracking-tight">
          YOUR <span className="gradient-text">PERFORMANCE</span>
        </h1>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-36 bg-[#111] border border-[#1a1a1a] animate-pulse" />
          ))}
        </div>
      ) : data ? (
        <>
          {/* Weekly Stats */}
          <div className="mb-8">
            <p className="text-xs tracking-[0.3em] uppercase text-[#00ff87] mb-4">This Week</p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 stagger-children">
              <StatCard label="Workouts" value={data.week.workoutCount} />
              <StatCard label="Total Duration" value={`${data.week.totalDuration}m`} />
              <StatCard label="Total Reps" value={data.week.totalReps} accent />
              <StatCard label="Total Sets" value={data.week.totalSets} />
            </div>
          </div>

          {/* Monthly Stats */}
          <div className="mb-12">
            <p className="text-xs tracking-[0.3em] uppercase text-[#666] mb-4">This Month</p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard label="Workouts" value={data.month.workoutCount} />
              <StatCard label="Total Duration" value={`${data.month.totalDuration}m`} />
              <StatCard label="Total Reps" value={data.month.totalReps} accent />
              <StatCard label="Total Sets" value={data.month.totalSets} />
            </div>
          </div>

          {/* Recent Activity */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <p className="text-xs tracking-[0.3em] uppercase text-[#a0a0a0]">Recent Activity</p>
              <Link href="/workouts" className="text-xs tracking-wider uppercase text-[#00ff87] hover:underline">
                Browse Workouts →
              </Link>
            </div>

            {data.recentActivity.length > 0 ? (
              <div className="space-y-3">
                {data.recentActivity.map((log) => (
                  <div
                    key={log.id}
                    className="flex items-center gap-4 p-4 bg-[#111] border border-[#1a1a1a] hover:border-[#222] transition-colors"
                  >
                    <div className="w-12 h-12 bg-[#1a1a1a] flex items-center justify-center flex-shrink-0">
                      <div className="w-3 h-3 bg-[#00ff87] rotate-45" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm truncate">{log.workout.name}</p>
                      <p className="text-xs text-[#666]">{log.workout.muscleGroup}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm font-bold">{log.duration}m</p>
                      <p className="text-xs text-[#666]">
                        {new Date(log.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-[#111] border border-[#1a1a1a]">
                <div className="w-16 h-16 mx-auto mb-4 border border-[#222] flex items-center justify-center">
                  <div className="w-4 h-4 bg-[#00ff87]/30 rotate-45" />
                </div>
                <p className="text-[#666] mb-4">No activity yet. Start your first workout!</p>
                <Link
                  href="/workouts"
                  className="inline-flex px-6 py-3 bg-[#00ff87] text-black font-bold text-sm tracking-wide uppercase hover:bg-[#00cc6a] transition-colors"
                >
                  Browse Workouts
                </Link>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-2 gap-4">
            <Link
              href="/workouts"
              className="group p-6 bg-[#111] border border-[#1a1a1a] hover:border-[#00ff87]/30 transition-all motion-hover"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold tracking-wide mb-1">Find Workouts</p>
                  <p className="text-sm text-[#666]">Browse and filter exercises</p>
                </div>
                <svg className="w-5 h-5 text-[#666] group-hover:text-[#00ff87] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="square" d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
            <Link
              href="/premium"
              className="group p-6 bg-[#111] border border-[#1a1a1a] hover:border-[#00ff87]/30 transition-all motion-hover"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold tracking-wide mb-1">Go Premium</p>
                  <p className="text-sm text-[#666]">Unlock elite programs & analytics</p>
                </div>
                <svg className="w-5 h-5 text-[#666] group-hover:text-[#00ff87] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="square" d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          </div>
        </>
      ) : (
        <p className="text-[#666]">Failed to load dashboard data.</p>
      )}
    </main>
  );
}

function StatCard({ label, value, accent }: { label: string; value: string | number; accent?: boolean }) {
  return (
    <div className="p-5 bg-[#111] border border-[#1a1a1a] motion-hover">
      <p className="text-xs tracking-widest uppercase text-[#666] mb-2">{label}</p>
      <p className={`text-3xl font-black ${accent ? "text-[#00ff87]" : "text-white"}`}>{value}</p>
    </div>
  );
}
