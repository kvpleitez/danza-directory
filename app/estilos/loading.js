import { Music2 } from "lucide-react";

export default function Loading() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[#fffaff] px-6">
      <div className="flex h-20 w-20 animate-bounce items-center justify-center rounded-3xl bg-pink-100 text-pink-500">
        <Music2 size={38} />
      </div>
      <h2 className="mt-7 text-2xl font-black text-[#241532]">
        Preparando el ritmo...
      </h2>
      <p className="mt-2 text-gray-500">
        Estamos cargando los estilos para ti.
      </p>
      <div className="mt-6 h-2 w-48 overflow-hidden rounded-full bg-pink-100">
        <div className="h-full w-1/2 animate-pulse rounded-full bg-pink-500" />
      </div>
    </main>
  );
}
