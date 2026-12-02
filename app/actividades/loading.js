import { CalendarDays } from "lucide-react";

export default function Loading() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[#fffaff] px-6">
      <div className="flex h-20 w-20 animate-bounce items-center justify-center rounded-3xl bg-purple-100 text-purple-500">
        <CalendarDays size={38} />
      </div>
      <h2 className="mt-7 text-2xl font-black text-[#241532]">
        Buscando nuevas experiencias...
      </h2>
      <p className="mt-2 text-gray-500">
        Estamos preparando las actividades.
      </p>
      <div className="mt-6 h-2 w-48 overflow-hidden rounded-full bg-purple-100">
        <div className="h-full w-1/2 animate-pulse rounded-full bg-purple-500" />
      </div>
    </main>
  );
}
