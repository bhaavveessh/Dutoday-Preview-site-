"use client";
import { useState } from "react";

export default function Promote() {
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="px-4 md:px-8 lg:px-16 py-10">
      <h1 className="text-2xl md:text-3xl font-bold">Promotions & Collaborations</h1>
      <p className="mt-2 text-neutral-600 dark:text-neutral-300">
        Book shoutouts, campus campaigns, or long-term retainers. Fill this form and our team will reach out.
      </p>

      <form onSubmit={submit} className="mt-6 max-w-xl space-y-4">
        <input name="brand" required placeholder="Brand / Organization" className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent p-3" />
        <input name="email" required type="email" placeholder="Work email" className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent p-3" />
        <input name="instagram" placeholder="Instagram handle (optional)" className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent p-3" />
        <select name="budget" className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent p-3">
          <option value="">Budget range</option>
          <option>₹5k–10k</option>
          <option>₹10k–25k</option>
          <option>₹25k–50k</option>
          <option>₹50k+</option>
        </select>
        <textarea name="brief" rows={6} placeholder="Campaign brief" className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent p-3"></textarea>
        <button className="px-4 py-2 rounded-xl font-medium bg-gradient-to-r from-brand-yellow to-brand-pink text-neutral-900">
          Send enquiry
        </button>
        {sent && <p className="text-sm mt-2">Thanks! We’ll get back in 24 hours.</p>}
      </form>
    </div>
  );
}
