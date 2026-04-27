const principles = [
  {
    title: "Server-first data access",
    detail:
      "All MySQL calls happen in Server Components or route handlers. The browser never sees a raw query.",
  },
  {
    title: "Roles over folders",
    detail:
      "One dashboard, many roles. Pages render different controls based on who is signed in.",
  },
  {
    title: "Plain SQL, no ORM",
    detail:
      "We use mysql2 directly so you can read, debug, and own the SQL that drives every page.",
  },
];

const timeline = [
  {
    step: "Step 1",
    title: "Project scaffold",
    detail: "Public site, dashboard, and database folders are wired up.",
  },
  {
    step: "Step 2",
    title: "MySQL connection",
    detail: "Set up a connection pool inside src/lib/database.",
  },
  {
    step: "Step 3",
    title: "Users & roles",
    detail: "Create the first tables and seed an admin account.",
  },
  {
    step: "Step 4",
    title: "Auth & sessions",
    detail: "Add login, password hashing, and a session cookie.",
  },
  {
    step: "Step 5",
    title: "Posts CRUD",
    detail: "Authors create posts, admins moderate, the public reads them.",
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-12">
      <header className="space-y-3">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-zinc-500">
          About
        </p>
        <h1 className="text-4xl font-semibold tracking-tight">
          A small project to learn MySQL, the right way.
        </h1>
        <p className="max-w-3xl text-lg text-zinc-600">
          DataLearn isn&apos;t trying to be a CMS. It&apos;s a teaching ground: real
          schema design, real queries, and a clear split between a public site and an
          admin dashboard.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        {principles.map((p) => (
          <article
            key={p.title}
            className="rounded-xl border border-zinc-200 bg-white p-6"
          >
            <h2 className="text-lg font-semibold">{p.title}</h2>
            <p className="mt-2 text-sm leading-6 text-zinc-600">{p.detail}</p>
          </article>
        ))}
      </section>

      <section className="space-y-6">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-zinc-500">
            Roadmap
          </p>
          <h2 className="text-2xl font-semibold">From empty database to working app</h2>
        </div>
        <ol className="space-y-4">
          {timeline.map((item) => (
            <li
              key={item.title}
              className="flex gap-4 rounded-xl border border-zinc-200 bg-white p-5"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-zinc-100 text-xs font-semibold text-zinc-700">
                {item.step.replace("Step ", "")}
              </span>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                  {item.step}
                </p>
                <h3 className="text-base font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-zinc-600">{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
