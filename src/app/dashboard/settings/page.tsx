const sections = [
  { id: "general", label: "General" },
  { id: "notifications", label: "Notifications" },
  { id: "security", label: "Security" },
  { id: "danger", label: "Danger zone" },
];

export default function DashboardSettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Settings</h2>
        <p className="text-sm text-zinc-400">
          Workspace preferences, notifications, and account controls.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[200px_1fr]">
        <nav className="hidden lg:block">
          <ul className="sticky top-24 space-y-1 text-sm">
            {sections.map((s, idx) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className={
                    "block rounded-md px-3 py-2 transition-colors " +
                    (idx === 0
                      ? "bg-zinc-800 text-white"
                      : "text-zinc-400 hover:bg-zinc-900 hover:text-white")
                  }
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-6">
          <section
            id="general"
            className="space-y-4 rounded-xl border border-zinc-900 bg-zinc-900/60 p-6"
          >
            <header>
              <h3 className="text-base font-semibold">General</h3>
              <p className="text-sm text-zinc-400">
                Site name, default language, and timezone.
              </p>
            </header>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-1.5 text-sm">
                <span className="text-zinc-300">Site name</span>
                <input
                  type="text"
                  defaultValue="DataLearn"
                  className="w-full rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm outline-none focus:border-zinc-500"
                />
              </label>
              <label className="space-y-1.5 text-sm">
                <span className="text-zinc-300">Tagline</span>
                <input
                  type="text"
                  defaultValue="MySQL · Next.js learning project"
                  className="w-full rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm outline-none focus:border-zinc-500"
                />
              </label>
              <label className="space-y-1.5 text-sm">
                <span className="text-zinc-300">Language</span>
                <select
                  className="w-full rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm outline-none focus:border-zinc-500"
                  defaultValue="en"
                >
                  <option value="en">English</option>
                  <option value="hi">Hindi</option>
                </select>
              </label>
              <label className="space-y-1.5 text-sm">
                <span className="text-zinc-300">Timezone</span>
                <select
                  className="w-full rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm outline-none focus:border-zinc-500"
                  defaultValue="IST"
                >
                  <option>IST (UTC+5:30)</option>
                  <option>UTC</option>
                  <option>PST (UTC−8)</option>
                </select>
              </label>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                className="rounded-md bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-200"
              >
                Save
              </button>
            </div>
          </section>

          <section
            id="notifications"
            className="space-y-4 rounded-xl border border-zinc-900 bg-zinc-900/60 p-6"
          >
            <header>
              <h3 className="text-base font-semibold">Notifications</h3>
              <p className="text-sm text-zinc-400">
                Decide what you want to hear about and how.
              </p>
            </header>
            <ul className="divide-y divide-zinc-900">
              {[
                {
                  title: "New post submissions",
                  detail: "Email me when an author submits a post for review.",
                  on: true,
                },
                {
                  title: "New user signups",
                  detail: "Email me when someone creates an account.",
                  on: false,
                },
                {
                  title: "Weekly digest",
                  detail: "A summary of activity every Monday morning.",
                  on: true,
                },
              ].map((n) => (
                <li
                  key={n.title}
                  className="flex items-start justify-between gap-4 py-3"
                >
                  <div>
                    <p className="text-sm font-medium text-zinc-100">{n.title}</p>
                    <p className="text-xs text-zinc-500">{n.detail}</p>
                  </div>
                  <label className="relative inline-flex shrink-0 cursor-pointer items-center">
                    <input
                      type="checkbox"
                      defaultChecked={n.on}
                      className="peer sr-only"
                    />
                    <span className="block h-5 w-9 rounded-full bg-zinc-700 peer-checked:bg-emerald-500" />
                    <span className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white transition peer-checked:translate-x-4" />
                  </label>
                </li>
              ))}
            </ul>
          </section>

          <section
            id="security"
            className="space-y-4 rounded-xl border border-zinc-900 bg-zinc-900/60 p-6"
          >
            <header>
              <h3 className="text-base font-semibold">Security</h3>
              <p className="text-sm text-zinc-400">
                Two-factor authentication and active sessions.
              </p>
            </header>
            <div className="flex items-center justify-between rounded-md border border-zinc-800 bg-zinc-950 p-4">
              <div>
                <p className="text-sm font-medium">Two-factor authentication</p>
                <p className="text-xs text-zinc-500">
                  Off — secure your account with an authenticator app.
                </p>
              </div>
              <button
                type="button"
                className="rounded-md bg-white px-3 py-1.5 text-sm font-medium text-zinc-900 hover:bg-zinc-200"
              >
                Enable
              </button>
            </div>
            <div className="rounded-md border border-zinc-800 bg-zinc-950 p-4 text-sm">
              <p className="font-medium">Active sessions</p>
              <ul className="mt-3 space-y-2 text-zinc-400">
                <li className="flex justify-between">
                  <span>Chrome · Windows · Pune, IN</span>
                  <span className="text-xs text-emerald-400">This device</span>
                </li>
                <li className="flex justify-between">
                  <span>Safari · iPhone · Mumbai, IN</span>
                  <button
                    type="button"
                    className="text-xs text-rose-400 hover:underline"
                  >
                    Sign out
                  </button>
                </li>
              </ul>
            </div>
          </section>

          <section
            id="danger"
            className="space-y-4 rounded-xl border border-rose-500/30 bg-rose-500/5 p-6"
          >
            <header>
              <h3 className="text-base font-semibold text-rose-300">Danger zone</h3>
              <p className="text-sm text-rose-200/80">
                These actions can&apos;t be undone. Be certain.
              </p>
            </header>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium text-rose-100">Delete account</p>
                <p className="text-xs text-rose-200/70">
                  Permanently remove your account and all associated content.
                </p>
              </div>
              <button
                type="button"
                className="rounded-md border border-rose-500/40 bg-rose-500/10 px-4 py-2 text-sm font-medium text-rose-200 hover:bg-rose-500/20"
              >
                Delete account
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
