import Link from "next/link";

const colleges = [
  { slug: "srcc", name: "SRCC" },
  { slug: "hansraj", name: "Hansraj College" },
  { slug: "miranda-house", name: "Miranda House" }
];

export default function Colleges() {
  return (
    <div className="px-4 md:px-8 lg:px-16 py-10">
      <h1 className="text-2xl md:text-3xl font-bold">Colleges</h1>
      <div className="mt-6 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {colleges.map(c => (
          <Link key={c.slug} href={`/colleges/${c.slug}`} className="rounded-xl p-5 border border-neutral-200 dark:border-neutral-800 hover:shadow-soft">
            <div className="text-lg font-semibold">{c.name}</div>
            <div className="text-sm text-neutral-500 dark:text-neutral-400">Guides • Fests • News</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
