const accessCards = [
  {
    title: "Users",
    detail:
      "Store all users in one table and assign a role field such as admin, author, or subscriber.",
  },
  {
    title: "Roles",
    detail:
      "Use roles to control what each user can see and which dashboard actions they can perform.",
  },
  {
    title: "Permissions",
    detail:
      "Map permissions to roles so access is managed by rules instead of separate route folders.",
  },
];

export default function DashboardHomePage() {
  return (
    <section className="space-y-8">
      <div className="space-y-3">
        <p className="text-sm font-medium text-zinc-400">Admin Area</p>
        <h1 className="text-4xl font-semibold">Dashboard lives at `localhost:3000/dashboard`</h1>
        <p className="max-w-3xl text-zinc-400">
          This area is reserved for backend-style admin pages. Instead of separate folders for
          admin, author, and subscriber, the app should use role-based access on shared pages.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {accessCards.map((card) => (
          <article key={card.title} className="rounded-lg border border-zinc-800 bg-zinc-900 p-5">
            <p className="text-sm font-medium text-zinc-500">/dashboard</p>
            <h2 className="mt-2 text-2xl font-semibold">{card.title}</h2>
            <p className="mt-3 text-sm leading-6 text-zinc-400">{card.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
