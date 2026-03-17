"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SignUpPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        setLoading(false);
        return;
      }

      // Auto sign-in after registration
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Account created but sign-in failed. Please log in.");
        setLoading(false);
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#00ff87]/3 to-transparent" />
        <div className="absolute top-0 left-0 w-72 h-72 border border-white/5 rotate-45 -translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-1/3 left-1/4 w-2 h-2 bg-[#00ff87] rotate-45" />
      </div>

      <div className="relative w-full max-w-md mx-6 fade-in-up">
        <Link href="/" className="flex items-center gap-2 justify-center mb-12">
          <div className="w-10 h-10 bg-[#00ff87] rotate-45 flex items-center justify-center">
            <span className="text-black font-black text-sm -rotate-45">A</span>
          </div>
          <span className="text-xl font-bold tracking-[0.2em] uppercase">Apex</span>
        </Link>

        <div className="glass-card p-8">
          <h1 className="text-2xl font-black tracking-tight mb-2">JOIN THE ELITE</h1>
          <p className="text-sm text-[#666] mb-8">Create your account and start training</p>

          {error && (
            <div className="mb-6 p-3 bg-[#ff4757]/10 border border-[#ff4757]/20 text-[#ff4757] text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs tracking-widest uppercase text-[#666] mb-2">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#222] text-white placeholder-[#444] focus:border-[#00ff87] focus:outline-none transition-colors"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-xs tracking-widest uppercase text-[#666] mb-2">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#222] text-white placeholder-[#444] focus:border-[#00ff87] focus:outline-none transition-colors"
                placeholder="athlete@apex.com"
              />
            </div>
            <div>
              <label className="block text-xs tracking-widest uppercase text-[#666] mb-2">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-[#0a0a0a] border border-[#222] text-white placeholder-[#444] focus:border-[#00ff87] focus:outline-none transition-colors"
                placeholder="Min. 8 chars, 1 uppercase, 1 number"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-[#00ff87] text-black font-bold tracking-wide uppercase hover:bg-[#00cc6a] transition-colors disabled:opacity-50"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <div className="my-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-[#222]" />
            <span className="text-xs text-[#444] tracking-wider uppercase">or</span>
            <div className="flex-1 h-px bg-[#222]" />
          </div>

          <button
            onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
            className="w-full py-4 border border-[#222] text-white font-semibold tracking-wide uppercase hover:border-[#444] transition-colors flex items-center justify-center gap-3"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Continue with Google
          </button>

          <p className="text-sm text-[#666] text-center mt-8">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-[#00ff87] hover:underline font-medium">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
