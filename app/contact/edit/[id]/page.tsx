import { Suspense } from "react";
import ContactForm from "@/app/_components/ContactForm";
import { updateContactAction } from "@/app/actions/contact";
import { getContactById } from "@/app/api/contact";

type EditContactPageProps = {
  params: Promise<{ id: string }>;
};

function EditContactPage({ params }: EditContactPageProps) {
  return (
    <Suspense
      fallback={
        <main className="min-h-[calc(100vh-4rem)] bg-slate-50 px-4 py-10 sm:px-6">
          <div className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-slate-500">
            Loading contact...
          </div>
        </main>
      }
    >
      <EditContact params={params} />
    </Suspense>
  );
}

async function EditContact({ params }: EditContactPageProps) {
  const { id } = await params;
  const contact = await getContactById(id);

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-slate-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-md">
        <h1 className="mb-6 text-2xl font-bold text-slate-900">Edit Contact</h1>
        <ContactForm
          key={contact.id}
          action={updateContactAction}
          contact={contact}
        />
      </div>
    </main>
  );
}

export default EditContactPage;