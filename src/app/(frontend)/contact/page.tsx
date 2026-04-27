const contactInfo = [
  {
    label: "Email",
    value: "hello@datalearn.test",
    detail: "We reply within one working day.",
  },
  {
    label: "GitHub",
    value: "github.com/your-handle/database",
    detail: "Issues and pull requests welcome.",
  },
  {
    label: "Location",
    value: "Remote · IST (UTC+5:30)",
    detail: "Based in India, working asynchronously.",
  },
];

export default function ContactPage() {
  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-zinc-500">
          Contact
        </p>
        <h1 className="text-4xl font-semibold tracking-tight">Get in touch</h1>
        <p className="max-w-2xl text-lg text-zinc-600">
          Questions about the project, suggestions for the next post, or want to pair on a
          MySQL problem? Drop a note below.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
        <form className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="name" className="text-sm font-medium text-zinc-700">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm shadow-sm outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-200"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-sm font-medium text-zinc-700">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm shadow-sm outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-200"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="subject" className="text-sm font-medium text-zinc-700">
              Subject
            </label>
            <select
              id="subject"
              name="subject"
              className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm shadow-sm outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-200"
              defaultValue=""
            >
              <option value="" disabled>
                Choose a topic
              </option>
              <option>General question</option>
              <option>Bug or feedback</option>
              <option>Collaboration</option>
              <option>Something else</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="message" className="text-sm font-medium text-zinc-700">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              placeholder="Tell us a bit more…"
              className="w-full resize-y rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm shadow-sm outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-200"
            />
          </div>

          <button
            type="submit"
            className="rounded-md bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
          >
            Send message
          </button>
        </form>

        <aside className="space-y-4">
          {contactInfo.map((info) => (
            <div
              key={info.label}
              className="rounded-2xl border border-zinc-200 bg-white p-5"
            >
              <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                {info.label}
              </p>
              <p className="mt-1 text-base font-semibold text-zinc-900">{info.value}</p>
              <p className="mt-1 text-sm text-zinc-600">{info.detail}</p>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}
