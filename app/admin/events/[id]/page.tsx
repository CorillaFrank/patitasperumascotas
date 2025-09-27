import { prisma } from "@/lib/prisma";
import { deleteEvent, togglePublish, updateEvent } from "../actions";

function toLocalInputValue(date: Date) {
  const d = new Date(date);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
}

export default async function EditEventPage({
  params,
}: {
  params: { id: string };
}) {
  const row = await prisma.event.findUnique({ where: { id: params.id } });
  if (!row) return <p>No encontrado</p>;

  return (
    <div className="max-w-xl space-y-4">
      <h3 className="text-lg font-semibold">Editar evento</h3>

      <form action={(form) => updateEvent(row.id, form)} className="space-y-3">
        <input
          name="title"
          defaultValue={row.title}
          className="border rounded w-full p-2"
          required
        />
        <input
          type="datetime-local"
          name="date"
          defaultValue={toLocalInputValue(row.date)}
          className="border rounded w-full p-2"
          required
        />
        <input
          name="location"
          defaultValue={row.location ?? ""}
          className="border rounded w-full p-2"
        />
        <textarea
          name="description"
          defaultValue={row.description ?? ""}
          className="border rounded w-full p-2 min-h-28"
        />
        <input
          name="bannerUrl"
          defaultValue={row.bannerUrl ?? ""}
          className="border rounded w-full p-2"
        />

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="published"
            defaultChecked={row.published}
          />
          Publicado
        </label>

        <div className="flex gap-2">
          <button className="rounded px-3 py-2 bg-blue-600 text-white">
            Guardar
          </button>
          <form
            action={async () => {
              "use server";
              await deleteEvent(row.id);
            }}
          >
            <button className="rounded px-3 py-2 bg-red-600 text-white">
              Eliminar
            </button>
          </form>
          <form
            action={async () => {
              "use server";
              await togglePublish(row.id, !row.published);
            }}
          >
            <button className="rounded px-3 py-2 bg-gray-700 text-white">
              {row.published ? "Pasar a borrador" : "Publicar"}
            </button>
          </form>
        </div>
      </form>
    </div>
  );
}
