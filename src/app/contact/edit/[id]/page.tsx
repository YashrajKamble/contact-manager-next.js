import ContactForm from "@/app/_components/ContactForm";
import { updateContactAction } from "@/app/actions/contact";
import { getContactById } from "@/app/api/contact";
import { getSession } from "@/app/_lib/session";
import { notFound } from "next/navigation";
import React from "react";

const EditPages = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const user = await getSession();
  if (!user) notFound();
  const contact = await getContactById(id);
  if (!contact || contact.userId !== user.id) notFound();

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadows-md">
      <h1 className="text-2xl font-bold mb-6">Edit Contact</h1>
      <ContactForm action={updateContactAction} contact={contact} />
    </div>
  );
};

export default EditPages;
