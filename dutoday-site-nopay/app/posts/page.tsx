import Link from "next/link";

const posts = [
  { slug: "du-admissions-2025", title: "DU Admissions 2025: Complete CSAS Guide", tag: "Admissions" },
  { slug: "top-10-fests", title: "Top 10 DU Fests You Can’t Miss", tag: "Campus" }
];

export default function Posts() {
  return (
    <div className="px-4 md:px-8 lg:px-16 py-10">
      <h1 className="text-2xl md:text-3xl font-bold">Posts</h1>
      <div className="mt-6 space-y-4">
        {posts.map(p => (
          <Link key={p.slug} href={`/posts/${p.slug}`} className="block rounded-xl p-5 border border-neutral-200 dark:border-neutral-800 hover:shadow-soft">
            <div className="text-lg font-semibold">{p.title}</div>
            <div className="text-xs mt-1 text-neutral-500 dark:text-neutral-400">{p.tag}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
