"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createDonationMethod(formData: FormData) {
  const bankName = String(formData.get("bankName") || "").trim();
  const account = String(formData.get("account") || "").trim();
  const cci = String(formData.get("cci") || "").trim() || null;
  const logoUrl = String(formData.get("logoUrl") || "").trim() || null;
  const yapeQrUrl = String(formData.get("yapeQrUrl") || "").trim() || null;
  const plinQrUrl = String(formData.get("plinQrUrl") || "").trim() || null;

  if (!bankName || !account) throw new Error("Banco y cuenta son obligatorios");

  await prisma.donationMethod.create({
    data: { bankName, account, cci, logoUrl, yapeQrUrl, plinQrUrl },
  });
  revalidatePath("/admin/donations");
}

export async function deleteDonationMethod(id: string) {
  await prisma.donationMethod.delete({ where: { id } });
  revalidatePath("/admin/donations");
}
