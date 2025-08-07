import { notFound } from "next/navigation";

const data: Record<string, { name: string; about: string }> = {
  srcc: { name: "SRCC", about: "Commerce powerhouse with iconic fests." },
  hansraj: { name: "Hansraj College", about: "North Campus vibe, strong societies." },
  "miranda-house": { name: "Miranda House", about: "NAAC A++ women’s college with culture & academics." }
};

export default function CollegePage({ params }: { params: { slug: string } }) {
  const item = data[params.slug];
  if (!item) return notFound();
  return (
    <div className="px-4 md:px-8 lg:px-16 py-10">
      <h1 className="text-3xl font-bold">{item.name}</h1>
      <p className="mt-2 text-neutral-600 dark:text-neutral-300">{item.about}</p>
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-6">
          <h2 className="font-semibold">Latest Posts</h2>
          <p className="text-sm mt-2 text-neutral-500 dark:text-neutral-400">Coming soon.</p>
        </div>
        <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-6">
          <h2 className="font-semibold">Fests & Societies</h2>
          <p className="text-sm mt-2 text-neutral-500 dark:text-neutral-400">Coming soon.</p>
        </div>
      </div>
    </div>
  );
}
