"use client";

import Image from "next/image";

export default function DonarPage() {
  async function handleVisa() {
    // Aquí luego rediriges a tu pasarela real.
    // Si creaste el mock en /api/donations/checkout, lo usamos:
    try {
      const res = await fetch("/api/donations/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          frequency: "once",
          amount: 50,
          currency: "PEN",
          source: "visa-button",
        }),
      });
      const data = await res.json();
      if (data?.url) window.location.href = data.url;
      else alert("Gracias por tu donación ❤️ (simulación)");
    } catch {
      alert("No se pudo iniciar el pago. Inténtalo de nuevo.");
    }
  }

  return (
    <section className="space-y-10">
      {/* Banner */}
      <div className="relative overflow-hidden rounded-3xl border bg-teal-500 text-white">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(currentColor 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
        />
        <div className="relative grid md:grid-cols-[1fr,280px] items-center gap-6 p-8">
          <div>
            <p className="uppercase tracking-widest text-sm/5">
              Ayúdanos a ayudar
            </p>
            <h1 className="text-4xl font-extrabold">DONACIONES</h1>
          </div>
          <div className="hidden md:block justify-self-end">
            {/* Imagen opcional de perrito en el banner */}
            <Image
              src="/dog.png"
              alt=""
              width={280}
              height={180}
              className="rounded-2xl object-cover"
              onError={(e) =>
                ((e.target as HTMLImageElement).style.display = "none")
              }
            />
          </div>
        </div>
      </div>

      {/* Mensaje */}
      <div className="text-center">
        <h2 className="text-xl font-bold">Gracias a tus donaciones</h2>
        <p className="text-slate-600 mt-2">
          Podemos seguir ayudando a más animalitos a salir del abandono y
          maltrato.
        </p>
      </div>

      {/* Dos columnas: VISA y BCP */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* VISA */}
        <div className="rounded-3xl border bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 h-12 w-24 relative">
            <Image
              src="/visa.svg"
              alt="VISA"
              fill
              className="object-contain"
              onError={(e) =>
                ((e.target as HTMLImageElement).style.display = "none")
              }
            />
          </div>
          <p className="text-slate-600 max-w-sm mx-auto">
            Puedes hacer tu donación voluntaria con tu tarjeta en el siguiente
            enlace.
          </p>
          <div className="mt-6">
            <button
              onClick={handleVisa}
              className="mx-auto inline-block rounded-full bg-slate-400 hover:bg-slate-500 text-white px-8 py-3 text-sm font-medium transition-colors"
            >
              DONA CON VISA
            </button>
          </div>
        </div>

        {/* BCP */}
        <div className="rounded-3xl border bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 h-12 w-28 relative">
            <Image
              src="/bcp.svg"
              alt="BCP"
              fill
              className="object-contain"
              onError={(e) =>
                ((e.target as HTMLImageElement).style.display = "none")
              }
            />
          </div>
          <p className="text-slate-600 max-w-sm mx-auto">
            Si deseas, puedes donar voluntariamente en nuestra cuenta en soles:
          </p>

          <div className="mt-5 inline-block rounded-2xl border px-5 py-4 text-left">
            <p className="text-sm text-slate-500">Cuenta BCP</p>
            <p className="font-semibold tracking-wide">193-2222486-0-52</p>

            <p className="text-sm text-slate-500 mt-3">Interbancario (CCI)</p>
            <p className="font-semibold tracking-wide">
              002-1930002222486052-12
            </p>
          </div>

          <p className="text-xs text-slate-500 mt-4">
            * Reemplaza estos números por los oficiales de Adoptapatitas Perú.
          </p>
        </div>
      </div>
    </section>
  );
}
