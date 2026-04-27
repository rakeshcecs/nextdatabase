const users = [
  {
    id: 1,
    name: "Rakesh Kumar",
    email: "rakesh@datalearn.test",
    role: "Admin",
    status: "Active",
    joined: "Jan 12, 2025",
  },
  {
    id: 2,
    name: "Priya Shah",
    email: "priya@datalearn.test",
    role: "Author",
    status: "Active",
    joined: "Feb 03, 2025",
  },
  {
    id: 3,
    name: "Arjun Mehta",
    email: "arjun@datalearn.test",
    role: "Author",
    status: "Active",
    joined: "Feb 28, 2025",
  },
  {
    id: 4,
    name: "Aisha Khan",
    email: "aisha@datalearn.test",
    role: "Subscriber",
    status: "Active",
    joined: "Mar 15, 2025",
  },
  {
    id: 5,
    name: "Vikram Rao",
    email: "vikram@datalearn.test",
    role: "Subscriber",
    status: "Invited",
    joined: "Apr 02, 2026",
  },
  {
    id: 6,
    name: "Neha Patel",
    email: "neha@datalearn.test",
    role: "Author",
    status: "Suspended",
    joined: "Mar 20, 2025",
  },
];

const roleStyle: Record<string, string> = {
  Admin: "bg-violet-500/15 text-violet-400",
  Author: "bg-sky-500/15 text-sky-400",
  Subscriber: "bg-zinc-700/40 text-zinc-300",
};

const statusStyle: Record<string, string> = {
  Active: "bg-emerald-500/15 text-emerald-400",
  Invited: "bg-amber-500/15 text-amber-400",
  Suspended: "bg-rose-500/15 text-rose-400",
};

const tabs = [
  { label: "All users", count: 1284 },
  { label: "Admins", count: 3 },
  { label: "Authors", count: 32 },
  { label: "Subscribers", count: 1249 },
];

export default function DashboardUsersPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Users</h2>
          <p className="text-sm text-zinc-400">
            Manage accounts, roles, and access for everyone in the system.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="rounded-md border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-200 hover:bg-zinc-800"
          >
            Export CSV
          </button>
          <button
            type="button"
            className="rounded-md bg-white px-4 py-2 text-sm font-medium text-zinc-900 hover:bg-zinc-200"
          >
            + Invite user
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-b border-zinc-900 pb-3">
        {tabs.map((tab, idx) => (
          <button
            key={tab.label}
            type="button"
            className={
              "flex items-center gap-2 rounded-md px-3 py-1.5 text-sm transition-colors " +
              (idx === 0
                ? "bg-zinc-800 text-white"
                : "text-zinc-400 hover:bg-zinc-900 hover:text-white")
            }
          >
            {tab.label}
            <span className="rounded-full bg-zinc-950 px-2 py-0.5 text-[10px] font-semibold text-zinc-400">
              {tab.count.toLocaleString()}
            </span>
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-zinc-900 bg-zinc-900/60">
        <div className="flex flex-col gap-3 border-b border-zinc-900 px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 rounded-md border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-sm text-zinc-300">
            <span aria-hidden>⌕</span>
            <input
              type="search"
              placeholder="Search by name or email…"
              className="w-64 bg-transparent outline-none placeholder:text-zinc-500"
            />
          </div>
          <div className="flex gap-2 text-sm">
            <select
              className="rounded-md border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-zinc-300 outline-none"
              defaultValue=""
            >
              <option value="" disabled>
                Role
              </option>
              <option>Any role</option>
              <option>Admin</option>
              <option>Author</option>
              <option>Subscriber</option>
            </select>
            <select
              className="rounded-md border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-zinc-300 outline-none"
              defaultValue=""
            >
              <option value="" disabled>
                Status
              </option>
              <option>Any status</option>
              <option>Active</option>
              <option>Invited</option>
              <option>Suspended</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-zinc-900 text-sm">
            <thead className="bg-zinc-950 text-left text-xs uppercase tracking-wide text-zinc-500">
              <tr>
                <th className="w-10 px-5 py-3">
                  <input type="checkbox" className="h-4 w-4 rounded border-zinc-700 bg-zinc-900" />
                </th>
                <th className="px-5 py-3 font-medium">User</th>
                <th className="px-5 py-3 font-medium">Role</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Joined</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-zinc-900/40">
                  <td className="px-5 py-3">
                    <input type="checkbox" className="h-4 w-4 rounded border-zinc-700 bg-zinc-900" />
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-zinc-800 text-sm font-semibold text-zinc-100">
                        {u.name
                          .split(" ")
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join("")}
                      </span>
                      <div className="min-w-0">
                        <p className="font-medium text-zinc-100">{u.name}</p>
                        <p className="text-xs text-zinc-500">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={
                        "rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide " +
                        (roleStyle[u.role] ?? "bg-zinc-800 text-zinc-300")
                      }
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={
                        "rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide " +
                        (statusStyle[u.status] ?? "bg-zinc-800 text-zinc-300")
                      }
                    >
                      {u.status}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-zinc-400">{u.joined}</td>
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
          <span>Showing 1–6 of 1,284</span>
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
