"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-black text-white border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-green-500">
            Cash Support
          </Link>

          <div className="flex gap-6">
            <Link href="/" className="hover:text-green-500 transition">
              Home
            </Link>
            <Link href="/dashboard" className="hover:text-green-500 transition">
              Dashboard
            </Link>
            <Link href="/withdraw" className="hover:text-green-500 transition">
              Withdraw
            </Link>
            <Link href="/login" className="hover:text-green-500 transition">
              Login
            </Link>
            <Link href="/signup" className="hover:text-green-500 transition">
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
