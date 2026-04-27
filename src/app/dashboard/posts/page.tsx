import Link from "next/link";

const posts = [
  {
    id: 1,
    title: "Designing a users table you won't regret",
    author: "Rakesh",
    category: "MySQL",
    status: "Published",
    views: 1240,
    updated: "Apr 22, 2026",
  },
  {
    id: 2,
    title: "Indexes explained with three example queries",
    author: "Priya",
    category: "MySQL",
    status: "Draft",
    views: 0,
    updated: "Apr 21, 2026",
  },
  {
    id: 3,
    title: "Server Components and MySQL: keeping it boring",
    author: "Arjun",
    category: "Next.js",
    status: "Published",
    views: 856,
    updated: "Apr 18, 2026",
  },
  {
    id: 4,
    title: "Form Actions vs Route Handlers",
    author: "Rakesh",
    category: "Next.js",
    status: "Review",
    views: 0,
    updated: "Apr 17, 2026",
  },
  {
    id: 5,
    title: "Password storage basics every junior should know",
    author: "Aisha",
    category: "Auth",
    status: "Published",
    views: 612,
    updated: "Apr 12, 2026",
  },
  {
    id: 6,
    title: "Role-based access without folder gymnastics",
    author: "Rakesh",
    category: "Patterns",
    status: "Published",
    views: 1893,
    updated: "Apr 8, 2026",
  },
];

const filters = ["All", "Published", "Draft", "Review", "Archived"];

const statusStyle: Record<string, string> = {
  Published: "bg-emerald-500/15 text-emerald-400",
  Draft: "bg-zinc-700/40 text-zinc-300",
  Review: "bg-amber-500/15 text-amber-400",
};

export default function DashboardPostsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Posts</h2>
          <p className="text-sm text-zinc-400">
            Manage every article — drafts, reviews, and published content.
          </p>
        </div>
        <Link
          href="/dashboard/posts/new"
          className="rounded-md bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-200"
        >
          + New post
        </Link>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {filters.map((f, idx) => (
            <button
              key={f}
              type="button"
              className={
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors " +
                (idx === 0
                  ? "border-white bg-white text-zinc-900"
                  : "border-zinc-800 bg-zinc-900 text-zinc-300 hover:bg-zinc-800")
              }
            >
              {f}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-sm text-zinc-300">
          <span aria-hidden>⌕</span>
          <input
            type="search"
            placeholder="Search posts…"
            className="w-56 bg-transparent outline-none placeholder:text-zinc-500"
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-zinc-900 bg-zinc-900/60">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-zinc-900 text-sm">
            <thead className="bg-zinc-950 text-left text-xs uppercase tracking-wide text-zinc-500">
              <tr>
                <th className="px-5 py-3 font-medium">Title</th>
                <th className="px-5 py-3 font-medium">Author</th>
                <th className="px-5 py-3 font-medium">Category</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium text-right">Views</th>
                <th className="px-5 py-3 font-medium">Updated</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900">
              {posts.map((post) => (
                <tr key={post.id} className="hover:bg-zinc-900/40">
                  <td className="px-5 py-3">
                    <Link
                      href={`/dashboard/posts/${post.id}`}
                      className="font-medium text-zinc-100 hover:underline"
                    >
                      {post.title}
                    </Link>
                  </td>
                  <td className="px-5 py-3 text-zinc-300">{post.author}</td>
                  <td className="px-5 py-3 text-zinc-400">{post.category}</td>
                  <td className="px-5 py-3">
                    <span
                      className={
                        "rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide " +
                        (statusStyle[post.status] ?? "bg-zinc-800 text-zinc-300")
                      }
                    >
                      {post.status}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right tabular-nums text-zinc-300">
                    {post.views.toLocaleString()}
                  </td>
                  <td className="px-5 py-3 text-zinc-400">{post.updated}</td>
                  <td className="px-5 py-3 text-right">
                    <button
                      type="button"
                      aria-label="Row actions"
                      className="rounded-md px-2 py-1 text-zinc-400 hover:bg-zinc-800 hover:text-white"
                    >
                      ⋯
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <footer className="flex items-center justify-between border-t border-zinc-900 px-5 py-3 text-xs text-zinc-400">
          <span>Showing 1–6 of 168</span>
          <div className="flex gap-2">
            <button
              type="button"
              className="rounded-md border border-zinc-800 px-2 py-1 hover:bg-zinc-800"
            >
              Previous
            </button>
            <button
              type="button"
              className="rounded-md border border-zinc-800 px-2 py-1 hover:bg-zinc-800"
            >
              Next
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
