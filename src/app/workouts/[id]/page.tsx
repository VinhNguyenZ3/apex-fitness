import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import LogWorkoutForm from "@/components/LogWorkoutForm";

export default async function WorkoutDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const workout = await prisma.workout.findUnique({ where: { id } });

  if (!workout) notFound();

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16 max-w-4xl mx-auto px-6">
        <div className="fade-in-up">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-[#666] mb-8">
            <a href="/workouts" className="hover:text-white transition-colors tracking-wider uppercase">Workouts</a>
            <span>/</span>
            <span className="text-[#a0a0a0] tracking-wider uppercase">{workout.name}</span>
          </div>

          {/* Header */}
          <div className="flex items-start gap-6 mb-10">
            <div className="w-16 h-16 bg-[#111] border border-[#1a1a1a] flex items-center justify-center flex-shrink-0">
              <div className="w-4 h-4 bg-[#00ff87] rotate-45" />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl md:text-5xl font-black tracking-tight">{workout.name}</h1>
                {workout.isPremium && (
                  <span className="px-2 py-1 bg-[#00ff87] text-black text-[10px] font-bold tracking-wider uppercase">Premium</span>
                )}
              </div>
              <div className="flex items-center gap-3 text-xs text-[#666]">
                <span className="px-2 py-1 bg-[#111] tracking-wider uppercase">{workout.muscleGroup.replace("_", " ")}</span>
                <span className="px-2 py-1 bg-[#111] tracking-wider uppercase">{workout.difficulty}</span>
                {workout.duration && <span>{workout.duration} min</span>}
                {workout.calories && <span>~{workout.calories} cal</span>}
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-10">
            <p className="text-xs tracking-[0.3em] uppercase text-[#00ff87] mb-3">Description</p>
            <p className="text-[#a0a0a0] leading-relaxed">{workout.description}</p>
          </div>

          {/* Video */}
          {workout.videoUrl && (
            <div className="mb-10">
              <p className="text-xs tracking-[0.3em] uppercase text-[#00ff87] mb-3">Video Guide</p>
              <div className="relative aspect-video bg-[#111] border border-[#1a1a1a] overflow-hidden">
                <video
                  src={workout.videoUrl}
                  controls
                  className="w-full h-full object-cover"
                  poster={workout.imageUrl || undefined}
                />
              </div>
            </div>
          )}

          {/* Log Workout Form */}
          <div className="mt-12">
            <p className="text-xs tracking-[0.3em] uppercase text-[#00ff87] mb-3">Log This Workout</p>
            <LogWorkoutForm workoutId={workout.id} />
          </div>
        </div>
      </main>
    </>
  );
}
