import Link from "next/link";

const contacts = [
  { name: "Olivia Rhye", email: "olivia@example.com", company: "Layers", initials: "OR", color: "bg-violet-100 text-violet-700" },
  { name: "Phoenix Baker", email: "phoenix@example.com", company: "Catalog", initials: "PB", color: "bg-sky-100 text-sky-700" },
  { name: "Lana Steiner", email: "lana@example.com", company: "Circooles", initials: "LS", color: "bg-amber-100 text-amber-700" },
];

const stats = [
  { label: "Total contacts", value: "128", detail: "Your address book" },
  { label: "Companies", value: "24", detail: "Across your network" },
  { label: "Recently added", value: "8", detail: "This month" },
];

export default function Home() {
  return (
    <main className="min-h-[calc(100vh-4rem)] bg-slate-50">
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-blue-600">
              Your people, organized
            </p>
            <h1 className="max-w-xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Make every connection count.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-8 text-slate-600">
              Keep your contacts in one simple place. Find the people you need,
              update their details, and stay on top of your network.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                View contacts
              </Link>
              <Link
                href="/contact/new"
                className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Add a contact
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60 sm:p-7">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-slate-900">Your overview</h2>
                <p className="mt-1 text-sm text-slate-500">A quick look at your network</p>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                All contacts
              </span>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-xl bg-slate-50 p-3 sm:p-4">
                  <p className="text-xl font-bold text-slate-900 sm:text-2xl">{stat.value}</p>
                  <p className="mt-1 text-xs font-medium text-slate-700">{stat.label}</p>
                  <p className="mt-1 hidden text-xs text-slate-500 sm:block">{stat.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-7">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900">Recent contacts</h3>
                <Link href="/contact" className="text-sm font-medium text-blue-600 hover:text-blue-700">
                  See all
                </Link>
              </div>
              <ul className="divide-y divide-slate-100">
                {contacts.map((contact) => (
                  <li key={contact.email} className="flex items-center gap-3 py-3">
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${contact.color}`}>
                      {contact.initials}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-slate-900">{contact.name}</p>
                      <p className="truncate text-xs text-slate-500">{contact.email}</p>
                    </div>
                    <span className="hidden text-sm text-slate-500 sm:block">{contact.company}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-slate-200 pt-6 text-center text-sm text-slate-500">
          A simple home for all your important connections.
        </div>
      </section>
    </main>
  );
}
