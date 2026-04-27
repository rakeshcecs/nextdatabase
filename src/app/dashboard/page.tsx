import Link from "next/link";

const stats = [
  { label: "Total users", value: "1,284", delta: "+8.2%", positive: true },
  { label: "Active authors", value: "32", delta: "+3", positive: true },
  { label: "Published posts", value: "168", delta: "+12", positive: true },
  { label: "Drafts pending", value: "9", delta: "−2", positive: false },
];

const recentPosts = [
  {
    title: "Designing a users table you won't regret",
    author: "Rakesh",
    status: "Published",
    date: "Apr 22",
  },
  {
    title: "Indexes explained with three example queries",
    author: "Priya",
    status: "Draft",
    date: "Apr 21",
  },
  {
    title: "Server Components and MySQL: keeping it boring",
    author: "Arjun",
    status: "Published",
    date: "Apr 18",
  },
  {
    title: "Form Actions vs Route Handlers",
    author: "Rakesh",
    status: "Review",
    date: "Apr 17",
  },
];

const activity = [
  { who: "Priya", what: "submitted a post for review", when: "12 min ago" },
  { who: "Arjun", what: "published a new post", when: "1 hr ago" },
  { who: "Aisha", what: "updated her profile", when: "3 hr ago" },
  { who: "Rakesh", what: "promoted Priya to Author", when: "Yesterday" },
];

const statusStyle: Record<string, string> = {
  Published: "bg-emerald-500/15 text-emerald-400",
  Draft: "bg-zinc-700/40 text-zinc-300",
  Review: "bg-amber-500/15 text-amber-400",
};

export default function DashboardHomePage() {
  return (
    <div className="space-y-8">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Overview</h2>
          <p className="text-sm text-zinc-400">
            High-level snapshot of users, content, and recent activity.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/dashboard/posts/new"
            className="rounded-md bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-200"
          >
            + New post
          </Link>
          <Link
            href="/dashboard/users"
            className="rounded-md border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-200 hover:bg-zinc-800"
          >
            Manage users
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <article
            key={stat.label}
            className="rounded-xl border border-zinc-900 bg-zinc-900/60 p-5"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
              {stat.label}
            </p>
            <p className="mt-2 text-3xl font-semibold">{stat.value}</p>
            <p
              className={
                "mt-1 text-xs font-medium " +
                (stat.positive ? "text-emerald-400" : "text-rose-400")
              }
            >
              {stat.delta} this week
            </p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <article className="rounded-xl border border-zinc-900 bg-zinc-900/60">
          <header className="flex items-center justify-between border-b border-zinc-900 px-5 py-4">
            <div>
              <h3 className="text-base font-semibold">Recent posts</h3>
              <p className="text-xs text-zinc-500">Latest content across all authors.</p>
            </div>
            <Link
              href="/dashboard/posts"
              className="text-xs font-medium text-zinc-300 hover:text-white"
            >
              View all →
            </Link>
          </header>
          <div className="divide-y divide-zinc-900">
            {recentPosts.map((post) => (
              <div
                key={post.title}
                className="flex items-center justify-between gap-4 px-5 py-3 text-sm"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium text-zinc-100">{post.title}</p>
                  <p className="truncate text-xs text-zinc-500">
                    {post.author} · {post.date}
                  </p>
                </div>
                <span
                  className={
                    "shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide " +
                    (statusStyle[post.status] ?? "bg-zinc-800 text-zinc-300")
                  }
                >
                  {post.status}
                </span>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-xl border border-zinc-900 bg-zinc-900/60">
          <header className="border-b border-zinc-900 px-5 py-4">
            <h3 className="text-base font-semibold">Activity</h3>
            <p className="text-xs text-zinc-500">What your team did recently.</p>
          </header>
          <ul className="divide-y divide-zinc-900">
            {activity.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 px-5 py-3 text-sm">
                <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-zinc-800 text-xs font-semibold text-zinc-200">
                  {item.who[0]}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-zinc-200">
                    <span className="font-semibold">{item.who}</span>{" "}
                    <span className="text-zinc-400">{item.what}</span>
                  </p>
                  <p className="text-xs text-zinc-500">{item.when}</p>
                </div>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="rounded-xl border border-zinc-900 bg-zinc-900/60 p-6">
        <h3 className="text-base font-semibold">Next steps for this project</h3>
        <p className="mt-1 text-sm text-zinc-400">
          The UI is in place. Wire up MySQL next.
        </p>
        <ol className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            "Create a connection pool in src/lib/database",
            "Add a users + roles schema and seed an admin",
            "Replace mock data here with real queries",
          ].map((step, idx) => (
            <li
              key={step}
              className="rounded-lg border border-zinc-800 bg-zinc-950 p-4 text-sm text-zinc-300"
            >
              <span className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                Step {idx + 1}
              </span>
              <p className="mt-1">{step}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
