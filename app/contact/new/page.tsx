import Link from "next/link";
import ContactForm from '@/app/_components/ContactForm'
import { createContactAction } from '@/app/actions/contact'

function NewContactPage() {
  return (
    <main className="min-h-[calc(100vh-4rem)] bg-slate-50 px-4 py-10 sm:px-6 sm:py-14">
      <section className="mx-auto max-w-5xl">
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-blue-700"
        >
          <span aria-hidden="true">←</span>
          Back to contacts
        </Link>

        <div className="mt-8 grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-start">
          <div className="pt-2">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl font-semibold text-blue-700">
              <span aria-hidden="true">+</span>
            </div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-blue-700">
              Your network
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Add a new contact
            </h1>
            <p className="mt-4 max-w-md leading-7 text-slate-600">
              Save someone’s details so you can find and update them whenever
              you need.
            </p>
            <p className="mt-6 text-sm text-slate-500">
              You can edit these details later.
            </p>
          </div>

          <div>
            <ContactForm action={createContactAction} />
          </div>
        </div>
      </section>
    </main>
  );
}

export default NewContactPage;