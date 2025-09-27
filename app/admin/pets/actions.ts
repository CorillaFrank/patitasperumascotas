"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createPet(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  const species = String(formData.get("species") || "").trim(); // "DOG" | "CAT"
  const sex = String(formData.get("sex") || "").trim(); // "MALE" | "FEMALE"
  const ageMonths = Number(formData.get("ageMonths") || 0);
  const weightKgRaw = String(formData.get("weightKg") || "").trim();
  const weightKg = weightKgRaw ? Number(weightKgRaw) : null;
  const description = String(formData.get("description") || "").trim() || null;
  const photoUrl = String(formData.get("photoUrl") || "").trim() || null;

  if (!name || !species || !sex)
    throw new Error("Nombre, especie y sexo son obligatorios");

  await prisma.pet.create({
    data: {
      name,
      species: species as any,
      sex: sex as any,
      ageMonths,
      weightKg,
      description,
      photoUrl,
    },
  });

  revalidatePath("/admin/pets");
}

export async function deletePet(id: string) {
  await prisma.pet.delete({ where: { id } });
  revalidatePath("/admin/pets");
}
