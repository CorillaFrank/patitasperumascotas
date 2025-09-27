import { prisma } from "@/lib/prisma";
import { updatePet, deletePet } from "../actions";

export default async function EditPetPage({
  params,
}: {
  params: { id: string };
}) {
  const pet = await prisma.pet.findUnique({ where: { id: params.id } });
  if (!pet) return <p>No encontrada</p>;

  return (
    <div className="max-w-xl space-y-3">
      <h3 className="text-lg font-semibold mb-2">Editar mascota</h3>
      <form
        action={(formData) => updatePet(pet.id, formData)}
        className="space-y-3"
      >
        <input
          name="name"
          defaultValue={pet.name}
          className="border rounded w-full p-2"
          required
        />
        <select
          name="species"
          defaultValue={pet.species}
          className="border rounded w-full p-2"
        >
          <option value="DOG">Perro</option>
          <option value="CAT">Gato</option>
        </select>
        <select
          name="sex"
          defaultValue={pet.sex}
          className="border rounded w-full p-2"
        >
          <option value="MALE">Macho</option>
          <option value="FEMALE">Hembra</option>
        </select>
        <input
          type="number"
          name="ageMonths"
          defaultValue={pet.ageMonths ?? 0}
          className="border rounded w-full p-2"
        />
        <input
          type="number"
          step="0.1"
          name="weightKg"
          defaultValue={pet.weightKg ?? ""}
          className="border rounded w-full p-2"
        />
        <input
          name="photoUrl"
          defaultValue={pet.photoUrl ?? ""}
          className="border rounded w-full p-2"
        />
        <textarea
          name="description"
          defaultValue={pet.description ?? ""}
          className="border rounded w-full p-2"
          rows={4}
        />
        <div className="flex gap-2">
          <button className="rounded px-3 py-2 bg-blue-600 text-white">
            Guardar cambios
          </button>
        </div>
      </form>

      <form
        action={async () => {
          "use server";
          await deletePet(pet.id);
        }}
        className="pt-2"
      >
        <button className="rounded px-3 py-2 bg-red-600 text-white">
          Eliminar
        </button>
      </form>
    </div>
  );
}
