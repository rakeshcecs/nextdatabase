import Link from "next/link";

const features = [
  {
    title: "Role-based dashboard",
    detail:
      "One admin area for admins, authors, and subscribers — access controlled by user role, not by separate folders.",
  },
  {
    title: "MySQL backed",
    detail:
      "Built on top of mysql2 with simple query helpers. Learn schemas, joins, and migrations as you go.",
  },
  {
    title: "Server Components first",
    detail:
      "Database calls happen in server code, not the browser. Pages stay fast and credentials stay safe.",
  },
  {
    title: "Clean public site",
    detail:
      "Marketing, blog, and login routes live under a route group, separate from the dashboard.",
  },
];

const stats = [
  { value: "Next.js 16", label: "App Router" },
  { value: "React 19", label: "Server Components" },
  { value: "MySQL", label: "via mysql2" },
  { value: "Tailwind 4", label: "Design system" },
];

export default function HomePage() {
  return (
    <div className="flex w-full flex-col gap-16">
      <section className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-600">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Learning project · Next.js + MySQL
          </span>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Build a real database-driven app, one query at a time.
          </h1>
          <p className="max-w-xl text-lg text-zinc-600">
            DataLearn is a clean starting point for practicing MySQL with Next.js. It splits
            the public site from a role-based dashboard and keeps SQL where it belongs — on
            the server.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/register"
              className="rounded-md bg-zinc-900 px-5 py-3 text-sm font-medium text-white hover:bg-zinc-800"
            >
              Create an account
            </Link>
            <Link
              href="/blog"
              className="rounded-md border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-800 hover:bg-zinc-100"
            >
              Read the blog
            </Link>
          </div>

          <dl className="grid grid-cols-2 gap-4 pt-6 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-xs uppercase tracking-wide text-zinc-500">{stat.label}</dt>
                <dd className="mt-1 text-base font-semibold text-zinc-900">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Sample query</p>
          <pre className="mt-4 overflow-x-auto rounded-lg bg-zinc-950 p-4 text-xs leading-relaxed text-zinc-100">
{`SELECT u.id, u.name, u.email, r.name AS role
FROM users u
JOIN roles r ON r.id = u.role_id
WHERE u.is_active = 1
ORDER BY u.created_at DESC
LIMIT 10;`}
          </pre>
          <p className="mt-4 text-sm text-zinc-600">
            Run queries like this in <code className="rounded bg-zinc-100 px-1 py-0.5 text-xs">src/lib/queries</code>
            {" "}and surface the data through Server Components in the dashboard.
          </p>
        </div>
      </section>

      <section className="space-y-6">
        <div className="space-y-2">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-zinc-500">
            What&apos;s inside
          </p>
          <h2 className="text-3xl font-semibold">A small, well-shaped foundation</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-xl border border-zinc-200 bg-white p-6"
            >
              <h3 className="text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600">{feature.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-zinc-200 bg-zinc-900 px-6 py-10 text-zinc-50 sm:px-10">
        <div className="grid gap-6 sm:grid-cols-[1.4fr_1fr] sm:items-center">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold">Ready to explore the dashboard?</h2>
            <p className="text-sm text-zinc-300">
              Sign in as admin, author, or subscriber and see how role-based access changes
              what you can do on the same set of pages.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 sm:justify-end">
            <Link
              href="/login"
              className="rounded-md bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-200"
            >
              Sign in
            </Link>
            <Link
              href="/dashboard"
              className="rounded-md border border-zinc-700 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
            >
              View dashboard
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
