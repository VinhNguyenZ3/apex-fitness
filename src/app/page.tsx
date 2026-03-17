import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const MUSCLE_GROUPS = [
  { label: "Chest", icon: "◆" },
  { label: "Back", icon: "◇" },
  { label: "Legs", icon: "▽" },
  { label: "Arms", icon: "△" },
  { label: "Core", icon: "○" },
  { label: "Cardio", icon: "◈" },
];

const STATS = [
  { value: "10K+", label: "Active Athletes" },
  { value: "500+", label: "Elite Workouts" },
  { value: "98%", label: "Goal Completion" },
  { value: "24/7", label: "Access" },
];

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-[#00ff87]/5 to-transparent" />
          <div className="absolute bottom-0 left-0 w-96 h-96 border border-[#00ff87]/10 rotate-45 -translate-x-1/2 translate-y-1/2" />
          <div className="absolute top-20 right-20 w-64 h-64 border border-white/5 rotate-12" />
          <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-[#00ff87] rotate-45" />
          <div className="absolute bottom-1/4 right-1/3 w-3 h-3 bg-[#00ff87]/50 rotate-45" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-24 grid lg:grid-cols-2 gap-16 items-center">
          <div className="fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 border border-[#222] mb-8">
              <div className="w-2 h-2 bg-[#00ff87] rotate-45" />
              <span className="text-xs tracking-[0.3em] uppercase text-[#a0a0a0]">Performance Redefined</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-[0.9] mb-6">
              <span className="block">TRAIN</span>
              <span className="block gradient-text">BEYOND</span>
              <span className="block">LIMITS</span>
            </h1>

            <p className="text-lg text-[#a0a0a0] max-w-md leading-relaxed mb-10">
              Elite workout programs engineered for peak performance. 
              Track every rep, measure every gain, break every record.
            </p>

            <div className="flex items-center gap-4">
              <Link
                href="/auth/signup"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-[#00ff87] text-black font-bold tracking-wide uppercase hover:bg-[#00cc6a] transition-all"
              >
                Start Training
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="square" d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="/workouts"
                className="inline-flex items-center gap-2 px-8 py-4 border border-[#333] text-white font-semibold tracking-wide uppercase hover:border-white transition-all"
              >
                Explore
              </Link>
            </div>
          </div>

          <div className="relative hidden lg:flex justify-center items-center">
            <div className="relative w-80 h-[480px]">
              <div className="absolute inset-0 bg-gradient-to-br from-[#111] to-[#0a0a0a] rotate-3 rounded-sm border border-white/5" />
              <div className="absolute -left-16 top-12 glass-card p-5 float-depth z-10">
                <p className="text-3xl font-black text-[#00ff87]">847</p>
                <p className="text-xs text-[#666] tracking-wider uppercase mt-1">Calories Burned</p>
              </div>
              <div className="absolute -right-12 top-1/3 glass-card p-5 float-depth z-10">
                <p className="text-3xl font-black">12</p>
                <p className="text-xs text-[#666] tracking-wider uppercase mt-1">Sets Complete</p>
              </div>
              <div className="absolute -left-8 bottom-20 glass-card p-5 float-depth z-10">
                <p className="text-3xl font-black text-[#00ff87]">52:30</p>
                <p className="text-xs text-[#666] tracking-wider uppercase mt-1">Duration</p>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-60 bg-gradient-to-b from-transparent via-[#00ff87]/40 to-transparent rotate-12" />
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black to-transparent" />
      </section>

      {/* STATS BAR */}
      <section className="relative border-y border-[#1a1a1a] bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-4xl md:text-5xl font-black gradient-text mb-2">{stat.value}</p>
              <p className="text-xs tracking-[0.2em] uppercase text-[#666]">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* MUSCLE GROUPS */}
      <section className="relative py-32 overflow-hidden geo-overlay">
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-[#00ff87] mb-4">Targeted Training</p>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight">
              EVERY MUSCLE.<br />
              <span className="text-[#666]">EVERY SESSION.</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 stagger-children">
            {MUSCLE_GROUPS.map((group) => (
              <Link
                key={group.label}
                href={`/workouts?muscleGroup=${group.label.toUpperCase()}`}
                className="group relative p-8 bg-[#111] border border-[#1a1a1a] hover:border-[#00ff87]/30 transition-all motion-hover text-center"
              >
                <span className="text-3xl mb-3 block opacity-30 group-hover:opacity-100 transition-opacity">{group.icon}</span>
                <p className="text-sm font-semibold tracking-wider uppercase">{group.label}</p>
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00ff87] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="relative py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-[#00ff87] mb-4">Why APEX</p>
              <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-8">
                BUILT FOR<br />
                <span className="gradient-text">PERFORMANCE</span>
              </h2>
              <div className="space-y-8">
                {[
                  { title: "Real-Time Tracking", desc: "Log sets, reps, and duration with precision. Your data drives your progress." },
                  { title: "Smart Analytics", desc: "Weekly and monthly summaries calculated in real-time. Know where you stand." },
                  { title: "Elite Programs", desc: "Expert-designed workouts from beginner to elite. Video guidance for every move." },
                ].map((feature, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 border border-[#00ff87]/30 flex items-center justify-center">
                      <div className="w-2 h-2 bg-[#00ff87] rotate-45" />
                    </div>
                    <div>
                      <h3 className="font-bold tracking-wide mb-1">{feature.title}</h3>
                      <p className="text-sm text-[#666] leading-relaxed">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="relative h-[500px]">
                <div className="absolute top-0 right-0 w-72 h-40 glass-card p-6 float-depth rotate-2">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-[#00ff87]/20 flex items-center justify-center">
                      <div className="w-2 h-2 bg-[#00ff87] rotate-45" />
                    </div>
                    <span className="text-xs text-[#666] tracking-wider uppercase">Weekly Goal</span>
                  </div>
                  <div className="w-full h-2 bg-[#1a1a1a] rounded-full overflow-hidden">
                    <div className="h-full bg-[#00ff87] rounded-full" style={{ width: "78%" }} />
                  </div>
                  <p className="text-right text-sm text-[#a0a0a0] mt-2">78%</p>
                </div>
                <div className="absolute top-40 left-0 w-64 h-48 glass-card p-6 float-depth -rotate-1">
                  <p className="text-xs text-[#666] tracking-wider uppercase mb-2">Today&apos;s Activity</p>
                  <p className="text-5xl font-black text-[#00ff87] mb-1">3</p>
                  <p className="text-sm text-[#a0a0a0]">Workouts Completed</p>
                </div>
                <div className="absolute bottom-0 right-8 w-60 h-36 glass-card p-6 float-depth rotate-1">
                  <p className="text-xs text-[#666] tracking-wider uppercase mb-2">Personal Best</p>
                  <p className="text-4xl font-black">225 <span className="text-lg text-[#666]">lbs</span></p>
                  <p className="text-xs text-[#00ff87] mt-1">↑ +15 lbs this month</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#00ff87]/5 to-transparent" />
        <div className="absolute top-0 right-0 w-96 h-96 border border-[#00ff87]/10 rotate-45 translate-x-1/2 -translate-y-1/2" />
        
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-[#00ff87] mb-6">Ready?</p>
          <h2 className="text-5xl md:text-7xl font-black tracking-tight mb-6">
            YOUR PEAK<br />
            <span className="gradient-text">STARTS NOW</span>
          </h2>
          <p className="text-lg text-[#a0a0a0] max-w-lg mx-auto mb-10">
            Join thousands of athletes who&apos;ve already transformed their training with APEX.
          </p>
          <Link
            href="/auth/signup"
            className="inline-flex items-center gap-3 px-10 py-5 bg-[#00ff87] text-black font-bold text-lg tracking-wide uppercase hover:bg-[#00cc6a] transition-all"
          >
            Get Started Free
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
