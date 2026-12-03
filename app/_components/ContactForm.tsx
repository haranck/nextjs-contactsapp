"use client";
import React, { useActionState } from "react";
import { ContactType } from "../_types/contact";

type ContactFormState = { error?: string; success?: boolean } | null;

type ContactFormProps = {
  action: (
    prevState: ContactFormState,
    formData: FormData,
  ) => Promise<ContactFormState>;
  contact?: ContactType;
};

const ContactForm = ({ action, contact }: ContactFormProps) => {
  const [state, formAction, isPending] = useActionState(action, null);
  return (
    <form
      action={formAction}
      className="w-full max-w-md space-y-5 rounded-2xl border border-gray-200 bg-white px-6 py-8 shadow-xl sm:px-8"
    >
        <input type="hidden" name="id" value={contact?.id} />
      <div>
        <label
          className="mb-2 block text-sm font-medium text-gray-700"
          htmlFor="name"
        >
          Name
        </label>
        <input
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          id="name"
          name="name"
          defaultValue={contact?.name || ""}
          type="text"
          placeholder="Enter your name"
        />
      </div>
      <div>
        <label
          className="mb-2 block text-sm font-medium text-gray-700"
          htmlFor="email"
        >
          Email
        </label>
        <input
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          id="email"
          name="email"
          type="email"
          defaultValue={contact?.email || ""}
          placeholder="you@example.com"
        />
      </div>
      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
      <button
        disabled={isPending}
        className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        type="submit"
      >
        {isPending ? "Saving..." : "Save Contact"}
      </button>
    </form>
  );
};

export default ContactForm;
