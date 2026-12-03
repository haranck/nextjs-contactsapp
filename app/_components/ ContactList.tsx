'use client"'
import React from "react";
import Link from "next/link";
import { ContactType } from "../_types/contact";
import { FiEdit } from "react-icons/fi";
import DeleteButton from "./DeleteButton";
import { deleteContactAction } from "../actions/contact";

const ContactList = ({ contacts }: { contacts: ContactType[] }) => {
  return (
    <div className="p-4 space-y-4">
      {contacts.map((contact) => (
        <div
          key={contact.id}
          className="p-4 border rounded-lg shadow-sm"
        >
          <h3 className="text-lg font-semibold">
            {contact.name}
          </h3>

          <p className="text-gray-600">
            {contact.email}
          </p>

          <div className="flex space-x-2">
            <Link href={`/contact/edit/${contact.id}`} className="flex items-center space-x-1 text-blue-500 hover:text-blue-700">
              <FiEdit className="text-blue-500 hover:text-blue-700" /> 
              Edit
            </Link>
            <DeleteButton action={deleteContactAction} contact={contact} />
          </div>
        </div>
      ))}
    </div>
  );
    };

export default ContactList;
