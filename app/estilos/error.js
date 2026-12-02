"use client";

import Link from "next/link";
import { RefreshCw, AlertCircle } from "lucide-react";

export default function Error({ reset }) {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[#fffaff] px-6 text-center">
      <AlertCircle size={55} className="text-pink-500" />
      <h2 className="mt-6 text-3xl font-black text-[#241532]">
        ¡Ups! Algo salió mal.
      </h2>
      <p className="mt-3 max-w-md text-gray-500">
        No pudimos cargar los estilos de danza. Inténtalo nuevamente.
      </p>
      <button
        onClick={() => reset()}
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-pink-500 px-7 py-3 font-bold text-white transition hover:bg-purple-600"
      >
        <RefreshCw size={18} />
        Intentar de nuevo
      </button>
      <Link href="/" className="mt-5 font-semibold text-purple-600">
        Volver al inicio
      </Link>
    </main>
  );
}
