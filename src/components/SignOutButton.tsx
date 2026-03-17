"use client";

import { signOut } from "next-auth/react";

export default function SignOutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/" })}
      className="text-sm px-4 py-2 border border-[#333] text-[#a0a0a0] hover:text-white hover:border-white transition-all tracking-wide uppercase cursor-pointer"
    >
      Sign Out
    </button>
  );
}
