// app/admin/layout.tsx
import Link from "next/link";
import { ReactNode } from "react";
import { requireAdmin } from "@/lib/auth";

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireAdmin(); // <- protección

  return (
    <section className="mx-auto max-w-6xl px-4 py-6">
      <h1 className="text-2xl font-bold mb-4">Panel de administración</h1>

      <nav className="mb-6 flex gap-2 flex-wrap">
        <Link
          className="rounded-full border px-3 py-1 hover:bg-slate-50"
          href="/admin"
        >
          Dashboard
        </Link>
        <Link
          className="rounded-full border px-3 py-1 hover:bg-slate-50"
          href="/admin/donations"
        >
          Donaciones
        </Link>
        <Link
          className="rounded-full border px-3 py-1 hover:bg-slate-50"
          href="/admin/events"
        >
          Eventos
        </Link>
        <Link
          className="rounded-full border px-3 py-1 hover:bg-slate-50"
          href="/admin/pets"
        >
          Mascotas
        </Link>
        <Link
          className="rounded-full border px-3 py-1 hover:bg-slate-50"
          href="/admin/followups"
        >
          Seguimientos
        </Link>
        <Link
          className="rounded-full border px-3 py-1 hover:bg-slate-50"
          href="/admin/images"
        >
          Imágenes
        </Link>
      </nav>

      {children}
    </section>
  );
}
