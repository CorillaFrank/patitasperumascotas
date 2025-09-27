export default function ComoAdoptar() {
  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-bold">Cómo adoptar</h1>
      <ol className="grid sm:grid-cols-2 gap-4 list-decimal pl-5">
        <li className="rounded-2xl border bg-white p-4">
          Completa el formulario inicial.
        </li>
        <li className="rounded-2xl border bg-white p-4">Entrevista virtual.</li>
        <li className="rounded-2xl border bg-white p-4">
          Evaluación y respuesta (48h).
        </li>
        <li className="rounded-2xl border bg-white p-4">
          Entrega responsable y firma.
        </li>
      </ol>
      <div className="rounded-2xl border bg-white p-4">
        <p className="text-sm text-slate-700">
          Próximamente: formulario integrado.
        </p>
      </div>
    </section>
  );
}
