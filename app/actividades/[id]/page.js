import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  MapPin,
  Music2,
  Sparkles,
} from "lucide-react";
import { getDanceActivityById } from "@/lib/supabase/queries";

export default async function ActivityDetailPage({ params }) {
  const { id } = await params;
  const activity = await getDanceActivityById(id);

  if (!activity) {
    notFound();
  }

  const formattedDate = new Date(
    `${activity.date}T12:00:00`
  ).toLocaleDateString("es-SV", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const styleImage = activity.dance_styles?.image_url;

  return (
    <main className="min-h-screen bg-[#fffaff] px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/actividades"
          className="mb-10 inline-flex items-center gap-2 font-semibold text-purple-600 transition hover:text-pink-500"
        >
          <ArrowLeft size={18} />
          Volver a actividades
        </Link>

        <section className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-pink-100 px-4 py-2 text-sm font-bold text-pink-600">
              <Sparkles size={16} />
              {activity.activity_type}
            </span>

            <h1 className="mt-6 text-5xl font-black leading-tight text-[#241532] md:text-6xl">
              {activity.title}
              <span className="text-[#ff4f87]">.</span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-gray-600">
              {activity.description}
            </p>

            <div className="mt-8 space-y-4 rounded-3xl bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <span className="rounded-xl bg-pink-100 p-3 text-pink-500">
                  <CalendarDays size={22} />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                    Fecha
                  </p>
                  <p className="mt-1 font-bold capitalize text-[#241532]">
                    {formattedDate}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="rounded-xl bg-purple-100 p-3 text-purple-500">
                  <MapPin size={22} />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                    Ubicación
                  </p>
                  <p className="mt-1 font-bold text-[#241532]">
                    {activity.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="rounded-xl bg-teal-100 p-3 text-teal-600">
                  <Music2 size={22} />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                    Estilo de danza
                  </p>
                  <p className="mt-1 font-bold text-[#241532]">
                    {activity.dance_styles?.name || "Danza"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative min-h-[400px] overflow-hidden rounded-[2.5rem] bg-[#e9e4ff] shadow-lg">
            {styleImage ? (
              <Image
                src={styleImage}
                alt={`Bailarines practicando ${activity.dance_styles?.name || "danza"}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            ) : (
              <div className="flex min-h-[400px] items-center justify-center">
                <Music2 size={80} className="text-purple-500" />
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

            <div className="absolute bottom-8 left-8 z-10">
              <p className="text-3xl font-black text-white">
                ¡Nos vemos en la pista!
              </p>
              <p className="mt-2 font-medium text-white/90">
                La próxima experiencia comienza aquí.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-16 rounded-3xl bg-[#241532] p-8 text-white md:p-12">
          <p className="mb-3 font-bold uppercase tracking-widest text-[#ffca48]">
            Sigue descubriendo
          </p>
          <h2 className="text-3xl font-black md:text-4xl">
            ¡El movimiento no termina aquí!
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-purple-100">
            Explora más actividades y encuentra nuevas oportunidades
            para disfrutar de la danza.
          </p>
          <Link
            href="/actividades"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#ff4f87] px-6 py-3 font-bold text-white transition hover:bg-[#e83d76]"
          >
            Ver más actividades
            <ArrowRight size={18} />
          </Link>
        </section>
      </div>
    </main>
  );
}
