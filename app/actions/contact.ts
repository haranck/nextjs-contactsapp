"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createContact, deleteContact, updateContact } from "../api/contact";
import { getSession } from "../_lib/session";
import { ContactType } from "../_types/contact";

export const createContactAction = async (
  prevState: any,
  formData: FormData,
) => {
  if (!formData) {
    return { error: "Form data is missing" };
  }
  const user = await getSession();

  const newContact: ContactType = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    userId: String(user?.id),
  };

  try {
    await createContact(newContact);
  } catch (error) {
    console.log("error creating contact:", error);
    return { error: "Failed to create contact" };
  }

  revalidatePath("/contact");
  redirect("/contact");
};

export const updateContactAction = async (
  prevState: any,
  formData: FormData,
) => {
  const id = formData.get("id");
  if (!id) {
    return { error: "Contact ID is missing" };
  }
  const user = await getSession();

  const updatedContact: ContactType = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    userId: String(user?.id),
  };

  try {
    await updateContact(id as string, updatedContact);
  } catch (error) {
    console.log("error updating contact:", error);
    return { error: "Failed to update contact" };
  }

  revalidatePath("/contact");
  redirect("/contact");
};

export const deleteContactAction = async (
  prevState: any,
  formData: FormData,
) => {
  const id = formData.get("id") as string;
  try {
    await deleteContact(id);
    revalidatePath("/contact");
    return { success: true };
  } catch (error) {
    console.log("error deleting contact:", error);
    return { error: "Failed to delete contact" };
  }
};
