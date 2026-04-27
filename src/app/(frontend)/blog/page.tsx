import Link from "next/link";

const categories = ["All", "MySQL", "Next.js", "Auth", "Patterns"];

const posts = [
  {
    slug: "designing-a-users-table",
    title: "Designing a users table you won't regret",
    excerpt:
      "Picking the right columns, indexes, and constraints up front saves dozens of migrations later. Here's a starter shape for most apps.",
    category: "MySQL",
    author: "Rakesh",
    date: "Apr 22, 2026",
    readTime: "6 min read",
  },
  {
    slug: "role-based-access-without-magic",
    title: "Role-based access without folder gymnastics",
    excerpt:
      "Why a roles + permissions table beats /admin and /author route trees, and how to wire it into a single dashboard.",
    category: "Patterns",
    author: "Rakesh",
    date: "Apr 18, 2026",
    readTime: "8 min read",
  },
  {
    slug: "server-components-and-mysql",
    title: "Server Components and MySQL: keeping it boring",
    excerpt:
      "Server Components let you write SQL right next to the UI. The trick is knowing where the boundary really is.",
    category: "Next.js",
    author: "Rakesh",
    date: "Apr 12, 2026",
    readTime: "5 min read",
  },
  {
    slug: "password-storage-basics",
    title: "Password storage basics every junior should know",
    excerpt:
      "Hashing, salting, peppering, and why bcrypt is still a sensible default in 2026.",
    category: "Auth",
    author: "Rakesh",
    date: "Apr 5, 2026",
    readTime: "7 min read",
  },
  {
    slug: "indexes-explained",
    title: "Indexes explained with three example queries",
    excerpt:
      "Why a query that's fast on 1,000 rows can crawl on 100,000 — and how the right index changes everything.",
    category: "MySQL",
    author: "Rakesh",
    date: "Mar 30, 2026",
    readTime: "9 min read",
  },
  {
    slug: "form-actions-vs-route-handlers",
    title: "Server Actions vs route handlers: when to use which",
    excerpt:
      "Both can write to your database. They serve different shapes of feature. Here's a simple rule.",
    category: "Next.js",
    author: "Rakesh",
    date: "Mar 24, 2026",
    readTime: "4 min read",
  },
];

const [featured, ...rest] = posts;

export default function BlogPage() {
  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-zinc-500">
          Blog
        </p>
        <h1 className="text-4xl font-semibold tracking-tight">
          Notes on MySQL, Next.js, and shipping small databases.
        </h1>
        <p className="max-w-2xl text-lg text-zinc-600">
          Short reads on schema design, query patterns, and the everyday decisions that
          come up when you put a real database behind a real app.
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat, idx) => (
          <button
            key={cat}
            type="button"
            className={
              "rounded-full border px-3 py-1.5 text-sm transition-colors " +
              (idx === 0
                ? "border-zinc-900 bg-zinc-900 text-white"
                : "border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-100")
            }
          >
            {cat}
          </button>
        ))}
      </div>

      <article className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
        <div className="grid gap-0 md:grid-cols-[1.1fr_1fr]">
          <div className="aspect-[16/10] bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-700 md:aspect-auto" />
          <div className="flex flex-col justify-center gap-4 p-8">
            <div className="flex items-center gap-3 text-xs uppercase tracking-wide text-zinc-500">
              <span className="rounded-full bg-zinc-100 px-2 py-0.5 font-medium text-zinc-700">
                Featured
              </span>
              <span>{featured.category}</span>
              <span>·</span>
              <span>{featured.readTime}</span>
            </div>
            <h2 className="text-2xl font-semibold leading-snug">
              <Link href={`/blog/${featured.slug}`} className="hover:underline">
                {featured.title}
              </Link>
            </h2>
            <p className="text-sm text-zinc-600">{featured.excerpt}</p>
            <div className="flex items-center gap-3 text-sm text-zinc-500">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-zinc-200 text-xs font-semibold text-zinc-700">
                {featured.author[0]}
              </span>
              <span>
                {featured.author} · {featured.date}
              </span>
            </div>
          </div>
        </div>
      </article>

      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {rest.map((post) => (
          <article
            key={post.slug}
            className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white"
          >
            <div className="aspect-[16/9] bg-gradient-to-br from-zinc-200 via-zinc-100 to-white" />
            <div className="flex flex-1 flex-col gap-3 p-5">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-zinc-500">
                <span className="rounded-full bg-zinc-100 px-2 py-0.5 font-medium text-zinc-700">
                  {post.category}
                </span>
                <span>{post.readTime}</span>
              </div>
              <h3 className="text-lg font-semibold leading-snug">
                <Link href={`/blog/${post.slug}`} className="hover:underline">
                  {post.title}
                </Link>
              </h3>
              <p className="text-sm leading-6 text-zinc-600">{post.excerpt}</p>
              <div className="mt-auto flex items-center gap-2 text-xs text-zinc-500">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-zinc-200 text-[10px] font-semibold text-zinc-700">
                  {post.author[0]}
                </span>
                <span>
                  {post.author} · {post.date}
                </span>
              </div>
            </div>
          </article>
        ))}
      </section>

      <nav className="flex items-center justify-between border-t border-zinc-200 pt-6 text-sm">
        <button
          type="button"
          className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-zinc-700 hover:bg-zinc-100"
        >
          ← Newer
        </button>
        <span className="text-zinc-500">Page 1 of 4</span>
        <button
          type="button"
          className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-zinc-700 hover:bg-zinc-100"
        >
          Older →
        </button>
      </nav>
    </div>
  );
}
