import { prisma } from "@/lib/prisma";
import { createPet, deletePet } from "./actions";

export default async function AdminPetsPage() {
  const pets = await prisma.pet.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <>
      <h2 className="text-xl font-semibold mb-4">Mascotas</h2>

      <form
        action={createPet}
        className="grid gap-3 rounded-xl border p-4 mb-6 bg-white"
      >
        <div className="grid gap-2 sm:grid-cols-3">
          <label className="grid gap-1">
            <span className="text-sm text-slate-600">Nombre</span>
            <input name="name" className="rounded border px-3 py-2" />
          </label>
          <label className="grid gap-1">
            <span className="text-sm text-slate-600">Especie</span>
            <select name="species" className="rounded border px-3 py-2">
              <option value="DOG">Perro</option>
              <option value="CAT">Gato</option>
            </select>
          </label>
          <label className="grid gap-1">
            <span className="text-sm text-slate-600">Sexo</span>
            <select name="sex" className="rounded border px-3 py-2">
              <option value="MALE">Macho</option>
              <option value="FEMALE">Hembra</option>
            </select>
          </label>
          <label className="grid gap-1">
            <span className="text-sm text-slate-600">Edad (meses)</span>
            <input
              type="number"
              name="ageMonths"
              min={0}
              className="rounded border px-3 py-2"
            />
          </label>
          <label className="grid gap-1">
            <span className="text-sm text-slate-600">Peso (kg)</span>
            <input
              step="0.1"
              name="weightKg"
              className="rounded border px-3 py-2"
            />
          </label>
          <label className="grid gap-1 sm:col-span-3">
            <span className="text-sm text-slate-600">Descripción</span>
            <textarea
              name="description"
              className="rounded border px-3 py-2"
              rows={3}
            />
          </label>
          <label className="grid gap-1 sm:col-span-3">
            <span className="text-sm text-slate-600">Foto (URL)</span>
            <input
              name="photoUrl"
              className="rounded border px-3 py-2"
              placeholder="https://..."
            />
          </label>
        </div>
        <button className="rounded bg-blue-600 text-white px-4 py-2 w-fit">
          Agregar mascota
        </button>
      </form>

      {pets.length === 0 ? (
        <p className="text-slate-500">No hay mascotas registradas.</p>
      ) : (
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {pets.map((p) => (
            <li key={p.id} className="rounded-xl border p-4 bg-white">
              <div className="font-semibold">{p.name}</div>
              <div className="text-sm text-slate-600">
                {p.species} · {p.sex} · {p.ageMonths}m{" "}
                {p.weightKg ? `· ${p.weightKg}kg` : ""}
              </div>
              {p.description && <p className="text-sm mt-2">{p.description}</p>}
              <div className="mt-3">
                <form action={async () => deletePet(p.id)}>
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
