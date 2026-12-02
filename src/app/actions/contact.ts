"use server";

import { revalidatePath } from "next/cache";
import { createContact, deleteContact, getContactById, updateContact } from "../api/contact";
import { getSession } from "../_lib/session";
import { ContactType } from "../_types/contact";

export const createContactAction = async (
  prevState: any,
  formData: FormData
) => {
  if (!formData.get("name")) {
    return { error: " name is missing" };
  }
  const user = await getSession();
  if (!user) return { error: "You must be logged in" };

  const newContact: ContactType = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    userId: user?.id,
  };
  try {
    await createContact(newContact);
    revalidatePath("/contact");
    return { success: true };
  } catch (error) {
    console.log("Error creating Contact:", error);
    return { error: "Failed to create Contact" };
  }
};

export const updateContactAction = async (
  prevState: any,
  formData: FormData
) => {
  const id = formData.get("id") as string;
  const user = await getSession();
  if (!user || !id) return { error: "You must be logged in" };

  try {
    const existingContact = await getContactById(id);
    if (existingContact.userId !== user.id) return { error: "Contact not found" };

    const updatedContact: ContactType = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      userId: user.id,
    };
    await updateContact(id, updatedContact);
    revalidatePath("/contact");
    return { success: true };
  } catch (error) {
    console.log("Error updating Contact:", error);
    return { error: "Failed to update Contact" };
  }
};

export const deleteContactAction = async (
  prevState: any,
  formData: FormData
) => {
  const id = formData.get("id") as string;
  const user = await getSession();
  if (!user || !id) return { error: "You must be logged in" };

  try {
    const existingContact = await getContactById(id);
    if (existingContact.userId !== user.id) return { error: "Contact not found" };
    await deleteContact(id);
    revalidatePath("/contact");
    return { success: true };
  } catch (error) {
    console.log("Error deleting Contact:", error);
    return { error: "Failed to delete Contact" };
  }
};
