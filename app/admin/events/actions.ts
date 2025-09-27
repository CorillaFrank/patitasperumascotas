"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createEvent(formData: FormData) {
  const title = String(formData.get("title") || "").trim();
  const dateStr = String(formData.get("date") || "");
  const location = String(formData.get("location") || "").trim() || null;
  const description = String(formData.get("description") || "").trim() || null;
  const bannerUrl = String(formData.get("bannerUrl") || "").trim() || null;

  if (!title || !dateStr) throw new Error("Título y fecha son obligatorios");

  await prisma.event.create({
    data: {
      title,
      date: new Date(dateStr),
      location,
      description,
      bannerUrl,
      published: true,
    },
  });
  revalidatePath("/admin/events");
}

export async function toggleEventPublish(id: string, published: boolean) {
  await prisma.event.update({ where: { id }, data: { published } });
  revalidatePath("/admin/events");
}

export async function deleteEvent(id: string) {
  await prisma.event.delete({ where: { id } });
  revalidatePath("/admin/events");
}
