const frontendPages = [
  { title: "Blog", path: "/blog", detail: "Public blog listing and single post pages." },
  { title: "Login", path: "/login", detail: "Authentication entry for admin, author, and subscriber users." },
  { title: "About", path: "/about", detail: "Project notes, learning content, and database examples." },
];

export default function HomePage() {
  return (
    <section className="grid w-full gap-8 lg:grid-cols-[1.4fr_0.9fr]">
      <div className="space-y-6">
        <div className="space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
            Public Site
          </p>
          <h2 className="text-4xl font-semibold">Frontend routes live at `localhost:3000`</h2>
          <p className="max-w-2xl text-lg text-zinc-600">
            This side is for your blog, home page, login page, and other public-facing
            screens. Keep presentation logic here and database access inside server code.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {frontendPages.map((page) => (
            <article key={page.path} className="rounded-lg border border-zinc-200 bg-white p-5">
              <p className="text-sm font-medium text-zinc-500">{page.path}</p>
              <h3 className="mt-2 text-xl font-semibold">{page.title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600">{page.detail}</p>
            </article>
          ))}
        </div>
      </div>

      <aside className="rounded-lg border border-zinc-200 bg-white p-6">
        <p className="text-sm font-medium text-zinc-500">Next step</p>
        <h3 className="mt-2 text-2xl font-semibold">Admin routes are under `/dashboard`</h3>
        <p className="mt-3 text-sm leading-6 text-zinc-600">
          You now have a clean split between frontend pages and dashboard pages. After this,
          we can add MySQL connection code, user tables, and basic CRUD queries.
        </p>
      </aside>
    </section>
  );
}
