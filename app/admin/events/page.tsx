import { prisma } from "@/lib/prisma";
import { createEvent, deleteEvent, toggleEventPublish } from "./actions";

export default async function AdminEventsPage() {
  const events = await prisma.event.findMany({ orderBy: { date: "desc" } });

  return (
    <>
      <h2 className="text-xl font-semibold mb-4">Eventos</h2>

      <form
        action={createEvent}
        className="grid gap-3 rounded-xl border p-4 mb-6 bg-white"
      >
        <div className="grid gap-2 sm:grid-cols-2">
          <label className="grid gap-1">
            <span className="text-sm text-slate-600">Título</span>
            <input
              name="title"
              className="rounded border px-3 py-2"
              placeholder="Campaña de esterilización..."
            />
          </label>
          <label className="grid gap-1">
            <span className="text-sm text-slate-600">Fecha</span>
            <input
              type="datetime-local"
              name="date"
              className="rounded border px-3 py-2"
            />
          </label>
          <label className="grid gap-1">
            <span className="text-sm text-slate-600">Lugar</span>
            <input
              name="location"
              className="rounded border px-3 py-2"
              placeholder="Distrito, parque, vet..."
            />
          </label>
          <label className="grid gap-1 sm:col-span-2">
            <span className="text-sm text-slate-600">Descripción</span>
            <textarea
              name="description"
              className="rounded border px-3 py-2"
              rows={3}
            />
          </label>
          <label className="grid gap-1 sm:col-span-2">
            <span className="text-sm text-slate-600">Banner (URL)</span>
            <input
              name="bannerUrl"
              className="rounded border px-3 py-2"
              placeholder="https://..."
            />
          </label>
        </div>
        <button className="rounded bg-blue-600 text-white px-4 py-2 w-fit">
          Crear evento
        </button>
      </form>

      {events.length === 0 ? (
        <p className="text-slate-500">No hay eventos.</p>
      ) : (
        <ul className="grid gap-4">
          {events.map((e) => (
            <li
              key={e.id}
              className="rounded-xl border p-4 bg-white flex items-start justify-between gap-4"
            >
              <div>
                <div className="font-semibold">{e.title}</div>
                <div className="text-sm text-slate-600">
                  {new Date(e.date).toLocaleString()}{" "}
                  {e.location ? `· ${e.location}` : ""}
                </div>
                {e.description && (
                  <p className="text-sm mt-2">{e.description}</p>
                )}
                <div className="text-xs mt-2">
                  Publicado: {e.published ? "Sí" : "No"}
                </div>
              </div>
              <div className="flex gap-2">
                <form
                  action={async () => toggleEventPublish(e.id, !e.published)}
                >
                  <button className="rounded border px-3 py-1">
                    {e.published ? "Ocultar" : "Publicar"}
                  </button>
                </form>
                <form action={async () => deleteEvent(e.id)}>
                  <button className="rounded border px-3 py-1 hover:bg-red-50">
                    Eliminar
                  </button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
