import Link from "next/link";

const related = [
  { slug: "indexes-explained", title: "Indexes explained with three example queries" },
  { slug: "password-storage-basics", title: "Password storage basics every junior should know" },
  { slug: "role-based-access-without-magic", title: "Role-based access without folder gymnastics" },
];

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const title = slug
    .split("-")
    .map((s) => s[0]?.toUpperCase() + s.slice(1))
    .join(" ");

  return (
    <article className="mx-auto w-full max-w-3xl space-y-10">
      <nav className="text-sm text-zinc-500">
        <Link href="/blog" className="hover:text-zinc-900">
          ← All posts
        </Link>
      </nav>

      <header className="space-y-4">
        <div className="flex items-center gap-3 text-xs uppercase tracking-wide text-zinc-500">
          <span className="rounded-full bg-zinc-100 px-2 py-0.5 font-medium text-zinc-700">
            MySQL
          </span>
          <span>6 min read</span>
          <span>·</span>
          <span>Apr 22, 2026</span>
        </div>
        <h1 className="text-4xl font-semibold leading-tight tracking-tight">{title}</h1>
        <div className="flex items-center gap-3 pt-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-zinc-200 text-sm font-semibold text-zinc-700">
            R
          </span>
          <div className="text-sm">
            <p className="font-semibold text-zinc-900">Rakesh</p>
            <p className="text-zinc-500">Author · DataLearn</p>
          </div>
        </div>
      </header>

      <div className="aspect-[16/8] w-full rounded-2xl bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-700" />

      <div className="prose prose-zinc max-w-none space-y-5 text-zinc-700">
        <p className="text-lg leading-relaxed">
          This is a placeholder body for <strong>{title}</strong>. Replace it with the
          real article content once your posts table is wired up.
        </p>
        <p>
          A good <code className="rounded bg-zinc-100 px-1 py-0.5 text-sm">users</code>{" "}
          table starts with a few sturdy columns: a primary key, an email with a unique
          index, a hashed password, a role reference, and timestamps. Don&apos;t over-engineer
          it. You can always add columns; you can&apos;t easily drop one that already has
          billions of rows pointing at it.
        </p>
        <h2 className="text-2xl font-semibold text-zinc-900">A starter shape</h2>
        <pre className="overflow-x-auto rounded-lg bg-zinc-950 p-4 text-xs leading-relaxed text-zinc-100">
{`CREATE TABLE users (
  id            BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  email         VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  name          VARCHAR(120) NOT NULL,
  role_id       BIGINT UNSIGNED NOT NULL,
  is_active     TINYINT(1)   NOT NULL DEFAULT 1,
  created_at    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP
                              ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_users_role FOREIGN KEY (role_id) REFERENCES roles(id)
);`}
        </pre>
        <p>
          From here you can add password reset tokens, login history, two-factor secrets,
          or anything else — but as separate tables, not extra columns on{" "}
          <code className="rounded bg-zinc-100 px-1 py-0.5 text-sm">users</code>.
        </p>
      </div>

      <section className="space-y-4 border-t border-zinc-200 pt-8">
        <h2 className="text-lg font-semibold">Related posts</h2>
        <ul className="grid gap-3 sm:grid-cols-3">
          {related.map((post) => (
            <li
              key={post.slug}
              className="rounded-xl border border-zinc-200 bg-white p-4 text-sm"
            >
              <Link href={`/blog/${post.slug}`} className="font-medium hover:underline">
                {post.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
