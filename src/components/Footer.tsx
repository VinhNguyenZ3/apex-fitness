import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[#1a1a1a] bg-black">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#00ff87] rotate-45 flex items-center justify-center">
                <span className="text-black font-black text-xs -rotate-45">A</span>
              </div>
              <span className="text-lg font-bold tracking-[0.2em] uppercase">Apex</span>
            </div>
            <p className="text-sm text-[#666] leading-relaxed">
              Engineered for athletes who demand more. Track, train, and transform.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-[#a0a0a0] mb-4">Platform</h4>
            <div className="flex flex-col gap-2">
              <Link href="/workouts" className="text-sm text-[#666] hover:text-white transition-colors">Workouts</Link>
              <Link href="/dashboard" className="text-sm text-[#666] hover:text-white transition-colors">Dashboard</Link>
              <Link href="/premium" className="text-sm text-[#666] hover:text-white transition-colors">Premium</Link>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-[#a0a0a0] mb-4">Account</h4>
            <div className="flex flex-col gap-2">
              <Link href="/auth/login" className="text-sm text-[#666] hover:text-white transition-colors">Log In</Link>
              <Link href="/auth/signup" className="text-sm text-[#666] hover:text-white transition-colors">Sign Up</Link>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-[#a0a0a0] mb-4">Legal</h4>
            <div className="flex flex-col gap-2">
              <span className="text-sm text-[#666]">Privacy Policy</span>
              <span className="text-sm text-[#666]">Terms of Service</span>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-[#1a1a1a] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-[#444] tracking-wide">
            &copy; {new Date().getFullYear()} APEX FITNESS. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-1">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="w-1.5 h-1.5 bg-[#00ff87] rotate-45" />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
