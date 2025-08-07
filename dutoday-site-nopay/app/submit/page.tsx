"use client";
import { useState } from "react";

export default function Submit() {
  const [status, setStatus] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/submit", { method: "POST", body: form });
    const json = await res.json();
    setStatus(json.ok ? "Thanks! We’ll review your tip." : json.error || "Something went wrong.");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div className="px-4 md:px-8 lg:px-16 py-10">
      <h1 className="text-2xl md:text-3xl font-bold">Submit a Tip</h1>
      <form onSubmit={onSubmit} className="mt-6 max-w-xl space-y-4">
        <input name="title" required placeholder="Title" className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent p-3" />
        <textarea name="body" required placeholder="Write details..." rows={6} className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent p-3"></textarea>
        <input name="contact" placeholder="Your email or Instagram" className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent p-3" />
        <button className="px-4 py-2 rounded-xl font-medium bg-gradient-to-r from-brand-yellow to-brand-pink text-neutral-900">Submit</button>
      </form>
      {status && <p className="mt-4 text-sm">{status}</p>}
    </div>
  );
}
