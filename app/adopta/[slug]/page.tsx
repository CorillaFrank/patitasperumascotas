import { animals, edadHumana } from "@/data/animals";
import type { Animal } from "@/lib/types";
import { notFound } from "next/navigation";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return animals.map((a: Animal) => ({ slug: a.slug }));
}

export default function AnimalDetalle({ params }: Props) {
  const a = animals.find((x: Animal) => x.slug === params.slug);
  if (!a) return notFound();
  const foto =
    a.fotos?.[0] ?? "https://placehold.co/1200x400?text=Adoptapatitas";

  return (
    <article className="space-y-6">
      <img
        src={foto}
        alt={a.nombre}
        className="w-full h-72 object-cover rounded-2xl border bg-white"
      />
      <div className="space-y-3">
        <h1 className="text-2xl font-bold">{a.nombre}</h1>

        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-blue-50 text-blue-700 px-2 py-1">
            {a.especie}
          </span>
          <span className="rounded-full bg-pink-50 text-pink-700 px-2 py-1">
            {a.sexo}
          </span>
          <span className="rounded-full bg-emerald-50 text-emerald-700 px-2 py-1">
            {edadHumana(a.edadMeses)}
          </span>
          <span className="rounded-full bg-amber-50 text-amber-700 px-2 py-1">
            {a.tamanio}
          </span>
          {a.esterilizado && (
            <span className="rounded-full bg-teal-50 text-teal-700 px-2 py-1">
              esterilizado
            </span>
          )}
          {a.vacunado && (
            <span className="rounded-full bg-lime-50 text-lime-700 px-2 py-1">
              vacunado
            </span>
          )}
        </div>

        <p className="text-slate-700">{a.historia}</p>

        <a
          href="/como-adoptar"
          className="inline-block rounded-lg bg-blue-600 text-white px-4 py-2 hover:bg-blue-700"
        >
          Quiero adoptar
        </a>
      </div>
    </article>
  );
}
