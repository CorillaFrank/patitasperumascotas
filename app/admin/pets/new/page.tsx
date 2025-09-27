import { createPet } from "../actions";

export default function NewPetPage() {
  return (
    <form action={createPet} className="max-w-xl space-y-3">
      <h3 className="text-lg font-semibold mb-2">Nueva mascota</h3>

      <input
        name="name"
        placeholder="Nombre"
        className="border rounded w-full p-2"
        required
      />
      <select name="species" className="border rounded w-full p-2">
        <option value="DOG">Perro</option>
        <option value="CAT">Gato</option>
      </select>
      <select name="sex" className="border rounded w-full p-2">
        <option value="MALE">Macho</option>
        <option value="FEMALE">Hembra</option>
      </select>
      <input
        type="number"
        name="ageMonths"
        placeholder="Edad (meses)"
        className="border rounded w-full p-2"
      />
      <input
        type="number"
        step="0.1"
        name="weightKg"
        placeholder="Peso (kg)"
        className="border rounded w-full p-2"
      />
      <input
        name="photoUrl"
        placeholder="URL de foto"
        className="border rounded w-full p-2"
      />
      <textarea
        name="description"
        placeholder="Descripción"
        className="border rounded w-full p-2"
        rows={4}
      />

      <button className="rounded px-3 py-2 bg-green-600 text-white">
        Guardar
      </button>
    </form>
  );
}
