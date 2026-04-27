export default function DashboardProfilePage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Profile</h2>
        <p className="text-sm text-zinc-400">
          How you appear across the public site and the dashboard.
        </p>
      </div>

      <section className="grid gap-6 lg:grid-cols-[1fr_2fr]">
        <article className="rounded-xl border border-zinc-900 bg-zinc-900/60 p-6 text-center">
          <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-zinc-800 text-2xl font-semibold text-zinc-100">
            R
          </div>
          <h3 className="mt-4 text-lg font-semibold">Rakesh Kumar</h3>
          <p className="text-sm text-zinc-400">admin@datalearn.test</p>
          <span className="mt-3 inline-block rounded-full bg-violet-500/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-violet-400">
            Admin
          </span>
          <div className="mt-5 flex flex-col gap-2">
            <button
              type="button"
              className="rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm font-medium text-zinc-200 hover:bg-zinc-800"
            >
              Upload new photo
            </button>
            <button
              type="button"
              className="rounded-md border border-zinc-800 bg-transparent px-3 py-2 text-sm text-zinc-400 hover:text-white"
            >
              Remove photo
            </button>
          </div>
        </article>

        <form className="space-y-5 rounded-xl border border-zinc-900 bg-zinc-900/60 p-6">
          <h3 className="text-base font-semibold">Personal information</h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-1.5 text-sm">
              <span className="text-zinc-300">First name</span>
              <input
                type="text"
                defaultValue="Rakesh"
                className="w-full rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm outline-none focus:border-zinc-500 focus:ring-2 focus:ring-zinc-700"
              />
            </label>
            <label className="space-y-1.5 text-sm">
              <span className="text-zinc-300">Last name</span>
              <input
                type="text"
                defaultValue="Kumar"
                className="w-full rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm outline-none focus:border-zinc-500 focus:ring-2 focus:ring-zinc-700"
              />
            </label>
          </div>

          <label className="block space-y-1.5 text-sm">
            <span className="text-zinc-300">Email</span>
            <input
              type="email"
              defaultValue="admin@datalearn.test"
              className="w-full rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm outline-none focus:border-zinc-500 focus:ring-2 focus:ring-zinc-700"
            />
          </label>

          <label className="block space-y-1.5 text-sm">
            <span className="text-zinc-300">Bio</span>
            <textarea
              rows={4}
              defaultValue="Building DataLearn — a small Next.js + MySQL learning project."
              className="w-full resize-y rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm outline-none focus:border-zinc-500 focus:ring-2 focus:ring-zinc-700"
            />
            <span className="text-xs text-zinc-500">
              Shown on the public author page.
            </span>
          </label>

          <div className="flex justify-end gap-2 border-t border-zinc-900 pt-4">
            <button
              type="button"
              className="rounded-md border border-zinc-800 px-4 py-2 text-sm font-medium text-zinc-300 hover:bg-zinc-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-md bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-200"
            >
              Save changes
            </button>
          </div>
        </form>
      </section>

      <section className="rounded-xl border border-zinc-900 bg-zinc-900/60 p-6">
        <h3 className="text-base font-semibold">Change password</h3>
        <p className="mt-1 text-sm text-zinc-400">
          Use a strong password you don&apos;t use anywhere else.
        </p>
        <form className="mt-4 grid gap-4 sm:grid-cols-3">
          <label className="space-y-1.5 text-sm">
            <span className="text-zinc-300">Current</span>
            <input
              type="password"
              className="w-full rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm outline-none focus:border-zinc-500"
            />
          </label>
          <label className="space-y-1.5 text-sm">
            <span className="text-zinc-300">New</span>
            <input
              type="password"
              className="w-full rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm outline-none focus:border-zinc-500"
            />
          </label>
          <label className="space-y-1.5 text-sm">
            <span className="text-zinc-300">Confirm</span>
            <input
              type="password"
              className="w-full rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm outline-none focus:border-zinc-500"
            />
          </label>
          <div className="sm:col-span-3">
            <button
              type="submit"
              className="rounded-md bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-200"
            >
              Update password
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
