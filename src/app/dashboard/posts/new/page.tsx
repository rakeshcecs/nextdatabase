import Link from "next/link";

export default function NewPostPage() {
  return (
    <div className="space-y-6">
      <nav className="text-sm text-zinc-500">
        <Link href="/dashboard/posts" className="hover:text-white">
          ← Back to posts
        </Link>
      </nav>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold">New post</h2>
          <p className="text-sm text-zinc-400">
            Draft a new article. Save when you&apos;re happy with it.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="rounded-md border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-200 hover:bg-zinc-800"
          >
            Save draft
          </button>
          <button
            type="button"
            className="rounded-md bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-200"
          >
            Publish
          </button>
        </div>
      </div>

      <form className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-6">
          <div className="space-y-2 rounded-xl border border-zinc-900 bg-zinc-900/60 p-5">
            <label htmlFor="title" className="text-sm font-medium text-zinc-300">
              Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              placeholder="A clear, specific title"
              className="w-full rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-base shadow-sm outline-none transition focus:border-zinc-500 focus:ring-2 focus:ring-zinc-700"
            />
          </div>

          <div className="space-y-2 rounded-xl border border-zinc-900 bg-zinc-900/60 p-5">
            <label htmlFor="excerpt" className="text-sm font-medium text-zinc-300">
              Excerpt
            </label>
            <textarea
              id="excerpt"
              name="excerpt"
              rows={3}
              placeholder="A one or two sentence summary used on listings."
              className="w-full resize-y rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm outline-none transition focus:border-zinc-500 focus:ring-2 focus:ring-zinc-700"
            />
          </div>

          <div className="space-y-2 rounded-xl border border-zinc-900 bg-zinc-900/60 p-5">
            <label htmlFor="body" className="text-sm font-medium text-zinc-300">
              Body
            </label>
            <div className="flex flex-wrap gap-1 rounded-md border border-zinc-800 bg-zinc-950 px-2 py-1 text-xs text-zinc-400">
              {["B", "I", "U", "H1", "H2", "•", "1.", "{ }", "↗"].map((b) => (
                <button
                  key={b}
                  type="button"
                  className="rounded px-2 py-1 hover:bg-zinc-800 hover:text-white"
                >
                  {b}
                </button>
              ))}
            </div>
            <textarea
              id="body"
              name="body"
              rows={16}
              placeholder="Write your post in Markdown…"
              className="w-full resize-y rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 font-mono text-sm leading-6 outline-none transition focus:border-zinc-500 focus:ring-2 focus:ring-zinc-700"
            />
          </div>
        </div>

        <aside className="space-y-6">
          <div className="space-y-3 rounded-xl border border-zinc-900 bg-zinc-900/60 p-5">
            <h3 className="text-sm font-semibold">Publishing</h3>
            <div className="space-y-2 text-sm">
              <label className="flex flex-col gap-1">
                <span className="text-xs text-zinc-400">Status</span>
                <select
                  className="rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm outline-none focus:border-zinc-500"
                  defaultValue="Draft"
                >
                  <option>Draft</option>
                  <option>Review</option>
                  <option>Published</option>
                </select>
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-xs text-zinc-400">Visibility</span>
                <select
                  className="rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm outline-none focus:border-zinc-500"
                  defaultValue="Public"
                >
                  <option>Public</option>
                  <option>Members only</option>
                  <option>Private</option>
                </select>
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-xs text-zinc-400">Publish date</span>
                <input
                  type="date"
                  className="rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm outline-none focus:border-zinc-500"
                />
              </label>
            </div>
          </div>

          <div className="space-y-3 rounded-xl border border-zinc-900 bg-zinc-900/60 p-5">
            <h3 className="text-sm font-semibold">Taxonomy</h3>
            <label className="flex flex-col gap-1 text-sm">
              <span className="text-xs text-zinc-400">Category</span>
              <select
                className="rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm outline-none focus:border-zinc-500"
                defaultValue="MySQL"
              >
                <option>MySQL</option>
                <option>Next.js</option>
                <option>Auth</option>
                <option>Patterns</option>
              </select>
            </label>
            <label className="flex flex-col gap-1 text-sm">
              <span className="text-xs text-zinc-400">Tags</span>
              <input
                type="text"
                placeholder="indexes, joins, performance"
                className="rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm outline-none focus:border-zinc-500"
              />
              <span className="text-xs text-zinc-500">Comma-separated.</span>
            </label>
          </div>

          <div className="space-y-3 rounded-xl border border-zinc-900 bg-zinc-900/60 p-5">
            <h3 className="text-sm font-semibold">Cover image</h3>
            <div className="grid h-32 place-items-center rounded-md border border-dashed border-zinc-800 bg-zinc-950 text-sm text-zinc-500">
              Drop image or click to upload
            </div>
          </div>
        </aside>
      </form>
    </div>
  );
}
