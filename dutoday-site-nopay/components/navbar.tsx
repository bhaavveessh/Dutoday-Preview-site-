"use client";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export function Navbar() {
  const { theme, setTheme } = useTheme();
  return (
    <header className="sticky top-0 z-50 backdrop-blur border-b border-neutral-200 dark:border-neutral-800 bg-white/60 dark:bg-neutral-950/60">
      <div className="mx-auto max-w-7xl px-4 md:px-8 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <img src="/logo.png" alt="DU.today" className="w-7 h-7" />
          <span className="font-bold">DU.today</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/posts">Posts</Link>
          <Link href="/colleges">Colleges</Link>
          <Link href="/promote">Promote</Link>
          <Link href="/submit">Submit</Link>
        </nav>
        <button
          aria-label="Toggle theme"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="rounded-xl p-2 border border-neutral-200 dark:border-neutral-800"
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
}
