import Link from "next/link";
import { getSession } from "../_lib/session";
import { getContactsByUserId } from "../api/contact";
import ContactList from "../_components/ ContactList";

export const instant = false;

async function ContactPage() {
  const user = await getSession();

  if (!user) {
    return (
      <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-slate-50 px-4 py-12">
        <section className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-slate-900">Your contacts, all in one place</h1>
          <p className="mt-3 text-slate-600">
            Sign in to view and manage your contacts.
          </p>
          <Link
            href="/login"
            className="mt-6 inline-flex rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Sign in
          </Link>
        </section>
      </main>
    );
  }

  const contacts = await getContactsByUserId(String(user.id));
  if (!contacts || contacts.length === 0) {
    return (
      <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-slate-50 px-4 py-12">
        <section className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-2xl font-semibold text-blue-700">
            +
          </div>
          <h1 className="mt-5 text-2xl font-bold text-slate-900">
            Start building your contact list
          </h1>
          <p className="mt-3 text-slate-600">
            Add your first contact and keep their details organized in one place.
          </p>
          <Link
            href="/contact/new"
            className="mt-6 inline-flex rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Add your first contact
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-slate-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-blue-600">Your network</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
              Your contacts
            </h1>
            <p className="mt-2 text-slate-600">
              Keep your important people and their details organized.
            </p>
          </div>
          <Link
            href="/contact/new"
            className="inline-flex items-center justify-center gap-2 self-start rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 sm:self-auto"
          >
            <span aria-hidden="true">+</span>
            Add contact
          </Link>
        </div>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm sm:p-4">
          <ContactList contacts={contacts} />
        </section>
      </div>
    </main>
  );
}

export default ContactPage;
