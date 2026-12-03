"use client";
import React, { useActionState } from "react";
import { ContactType } from "../_types/contact";
import { FiTrash } from "react-icons/fi";

type DeleteButtonProps = {
  action: (prevState: any, formData: FormData) => Promise<any>;
  contact?: ContactType;
};

const DeleteButton = ({ action ,contact }: DeleteButtonProps) => {
  const [state,formAction] = useActionState(action, null);
  return (
    <form action={formAction} className="inline-flex">
      <input type="hidden" name="id" value={contact?.id} />
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700 transition-colors hover:border-red-300 hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 active:bg-red-200"
        onClick={(e) => {
          if (!confirm("Are you sure you want to delete this contact ? ")) {
            e.preventDefault();
          }
        }}
      >
        <FiTrash aria-hidden="true" className="h-4 w-4" />
        Delete
      </button>
    </form>
  );
};

export default DeleteButton;
