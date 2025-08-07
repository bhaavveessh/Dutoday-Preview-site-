import Link from "next/link";

export default function Home() {
  return (
    <div className="px-4 md:px-8 lg:px-16 py-10">
      <section className="rounded-2xl p-8 md:p-12 bg-neutral-900 text-white dark:bg-neutral-900 shadow-soft">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <img src="/logo.png" alt="DU.today" className="w-20 h-20 object-contain opacity-90" />
          <div>
            <h1 className="text-3xl md:text-5xl font-extrabold gradient-text">DU.today</h1>
            <p className="mt-2 text-neutral-200">Delhi University’s most relatable student media — news, fests, guides, and campus life.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link className="px-4 py-2 rounded-xl font-medium bg-gradient-to-r from-brand-yellow to-brand-pink text-neutral-900" href="/posts">Explore Posts</Link>
              <Link className="px-4 py-2 rounded-xl font-medium bg-neutral-800 hover:bg-neutral-700" href="/colleges">Colleges</Link>
              <Link className="px-4 py-2 rounded-xl font-medium border border-neutral-700 hover:bg-neutral-800" href="/submit">Submit a tip</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-10 grid md:grid-cols-3 gap-6">
        <Card title="Trending Guides" href="/posts" />
        <Card title="Top Colleges" href="/colleges" />
        <Card title="Promotions & Collabs" href="/promote" />
      </section>
    </div>
  );
}

function Card({ title, href }: { title: string; href: string }) {
  return (
    <a href={href} className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-6 hover:shadow-soft transition">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">Handpicked for DU students.</p>
    </a>
  );
}
