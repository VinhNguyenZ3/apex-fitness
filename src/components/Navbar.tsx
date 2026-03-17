import Link from "next/link";
import { auth } from "@/lib/auth";
import SignOutButton from "@/components/SignOutButton";

export default async function Navbar() {
  const session = await auth();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#00ff87] rotate-45 flex items-center justify-center">
            <span className="text-black font-black text-xs -rotate-45">A</span>
          </div>
          <span className="text-lg font-bold tracking-[0.2em] uppercase">Apex</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="/workouts" className="text-sm text-[#a0a0a0] hover:text-white transition-colors tracking-wide uppercase">
            Workouts
          </Link>
          <Link href="/premium" className="text-sm text-[#a0a0a0] hover:text-white transition-colors tracking-wide uppercase">
            Premium
          </Link>
          {session?.user && (
            <Link href="/dashboard" className="text-sm text-[#a0a0a0] hover:text-white transition-colors tracking-wide uppercase">
              Dashboard
            </Link>
          )}
          {session?.user?.role === "ADMIN" && (
            <Link href="/admin" className="text-sm text-[#00ff87] hover:text-white transition-colors tracking-wide uppercase">
              Admin
            </Link>
          )}
        </div>

        <div className="flex items-center gap-4">
          {session?.user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-[#a0a0a0] hidden sm:block">{session.user.name}</span>
              <SignOutButton />
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                href="/auth/login"
                className="text-sm text-[#a0a0a0] hover:text-white transition-colors tracking-wide uppercase"
              >
                Log In
              </Link>
              <Link
                href="/auth/signup"
                className="text-sm px-5 py-2 bg-[#00ff87] text-black font-semibold hover:bg-[#00cc6a] transition-colors tracking-wide uppercase"
              >
                Join Now
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
