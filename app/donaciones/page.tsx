// app/donaciones/page.tsx
import Image from "next/image";
import prisma from "@/lib/prisma";

export const revalidate = 30; // ISR: refresca cada 30s (ajústalo a gusto)

export const metadata = {
  title: "Donaciones | Adoptapatitas",
  description:
    "Opciones para donar: bancos, CCI y QR (Yape/Plin) para apoyar a Adoptapatitas.",
};

function Row({ label, value }: { label: string; value?: string | null }) {
  if (!value) return null;
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="w-24 shrink-0 text-slate-500">{label}:</span>
      <span className="font-medium break-all">{value}</span>
    </div>
  );
}

export default async function DonacionesPage() {
  const methods = await prisma.donationMethod.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Cómo donar</h1>
      <p className="text-slate-600 mb-10">
        Gracias por apoyar nuestro trabajo 💛. Aquí encuentras las cuentas de
        banco y los códigos QR para donar por Yape o Plin.
      </p>

      {methods.length === 0 && (
        <div className="rounded-xl border p-6 text-center text-slate-500">
          Aún no hay métodos de donación publicados.
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {methods.map((m) => (
          <article
            key={m.id}
            className="rounded-2xl border p-5 shadow-sm bg-white"
          >
            <div className="flex items-center gap-4 mb-4">
              {m.logoUrl ? (
                <div className="relative h-10 w-10 overflow-hidden rounded-lg border">
                  <Image
                    src={
                      m.logoUrl.startsWith("/") ? m.logoUrl : `/${m.logoUrl}`
                    }
                    alt={m.bankName ?? "Banco"}
                    fill
                    sizes="40px"
                    className="object-contain bg-white"
                  />
                </div>
              ) : (
                <div className="h-10 w-10 rounded-lg border grid place-content-center text-slate-400">
                  🏦
                </div>
              )}
              <div>
                <h2 className="text-lg font-semibold leading-tight">
                  {m.bankName || "Banco"}
                </h2>
                <p className="text-xs text-slate-500">
                  Método creado el {new Date(m.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <Row label="Cuenta" value={m.account} />
              <Row label="CCI" value={m.cci} />
            </div>

            {(m.yapeQrUrl || m.plinQrUrl) && (
              <>
                <hr className="my-4" />
                <div className="grid grid-cols-2 gap-4">
                  {m.yapeQrUrl && (
                    <div className="rounded-xl border p-3">
                      <p className="text-sm font-medium mb-2">QR Yape</p>
                      <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-white">
                        <Image
                          src={
                            m.yapeQrUrl.startsWith("/")
                              ? m.yapeQrUrl
                              : `/${m.yapeQrUrl}`
                          }
                          alt="QR Yape"
                          fill
                          sizes="300px"
                          className="object-contain"
                        />
                      </div>
                      <a
                        href={
                          m.yapeQrUrl.startsWith("/")
                            ? m.yapeQrUrl
                            : `/${m.yapeQrUrl}`
                        }
                        download
                        className="mt-2 inline-block text-sm underline text-slate-600 hover:text-slate-900"
                      >
                        Descargar QR
                      </a>
                    </div>
                  )}

                  {m.plinQrUrl && (
                    <div className="rounded-xl border p-3">
                      <p className="text-sm font-medium mb-2">QR Plin</p>
                      <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-white">
                        <Image
                          src={
                            m.plinQrUrl.startsWith("/")
                              ? m.plinQrUrl
                              : `/${m.plinQrUrl}`
                          }
                          alt="QR Plin"
                          fill
                          sizes="300px"
                          className="object-contain"
                        />
                      </div>
                      <a
                        href={
                          m.plinQrUrl.startsWith("/")
                            ? m.plinQrUrl
                            : `/${m.plinQrUrl}`
                        }
                        download
                        className="mt-2 inline-block text-sm underline text-slate-600 hover:text-slate-900"
                      >
                        Descargar QR
                      </a>
                    </div>
                  )}
                </div>
              </>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
