// app/admin/page.tsx
import { prisma } from "@/lib/prisma";

export default async function AdminHome() {
  const [users, pets, events, methods] = await Promise.all([
    prisma.user.count(),
    prisma.pet.count(),
    prisma.event.count(),
    prisma.donationMethod.count(),
  ]);

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Card title="Usuarios" value={users} />
      <Card title="Mascotas" value={pets} />
      <Card title="Eventos" value={events} />
      <Card title="Donaciones" value={methods} />
    </div>
  );
}

function Card({ title, value }: { title: string; value: number }) {
  return (
    <div className="rounded-xl border p-5 bg-white">
      <div className="text-slate-500 text-sm">{title}</div>
      <div className="text-3xl font-semibold">{value}</div>
    </div>
  );
}
