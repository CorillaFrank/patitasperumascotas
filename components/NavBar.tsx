"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

const nav = [
  { href: "/adopta", label: "Adopta" },
  { href: "/como-adoptar", label: "Cómo adoptar" },
  { href: "/blog", label: "Blog", soon: true },
  { href: "/nosotros", label: "Nosotros", soon: true },
];

export default function NavBar() {
  const { data: session, status } = useSession();
  const role = (session as any)?.role || (session?.user as any)?.role || "USER";

  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center gap-4">
        <Link href="/" className="font-extrabold text-xl tracking-tight">
          Adoptapatitas <span className="text-blue-700">Perú</span>
        </Link>

        <nav className="ml-auto hidden md:flex items-center gap-5 text-sm">
          {nav.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              className="hover:text-blue-700 transition-colors"
            >
              {i.label}
              {i.soon && (
                <sup className="ml-1 text-[10px] text-slate-400">pronto</sup>
              )}
            </Link>
          ))}

          {/* Iniciar sesión / Admin / Salir */}
          {status === "loading" ? null : !session ? (
            <Link
              href="/login"
              className="rounded-full border px-4 py-1.5 font-medium hover:bg-slate-100 transition-colors"
            >
              Iniciar sesión
            </Link>
          ) : (
            <>
              {role === "ADMIN" && (
                <Link
                  href="/admin"
                  className="rounded-full border px-4 py-1.5 font-medium hover:bg-slate-100 transition-colors"
                >
                  Admin
                </Link>
              )}
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="rounded-full border px-4 py-1.5 font-medium hover:bg-slate-100 transition-colors"
              >
                Salir
              </button>
            </>
          )}

          <Link
            href="/donar"
            className="rounded-full bg-yellow-400 px-4 py-1.5 font-semibold text-slate-900 hover:bg-yellow-500 transition-colors"
          >
            💛 AYUDA AQUÍ
          </Link>
        </nav>
      </div>
    </header>
  );
}
