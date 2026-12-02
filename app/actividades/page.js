import Link from "next/link";
import Image from "next/image";
import {
  CalendarDays,
  MapPin,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { getDanceActivities } from "@/lib/supabase/queries";

export default async function ActivitiesPage() {
  const activities = await getDanceActivities();

  return (
    <main className="min-h-screen bg-[#fffaff] px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2 text-sm font-bold text-purple-600">
            <Sparkles size={16} />
            Vive nuevas experiencias
          </span>

          <h1 className="mt-6 text-5xl font-black leading-tight text-[#241532] md:text-7xl">
            La danza se
            <span className="block text-[#ff4f87]">vive en movimiento.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-600">
            Descubre talleres, clases y eventos para aprender,
            practicar y compartir tu pasión por la danza.
          </p>
        </div>

        <div className="mb-8 flex items-center justify-between gap-4">
          <h2 className="text-2xl font-black text-[#241532]">
            Próximas actividades
          </h2>

          <span className="rounded-full bg-yellow-100 px-4 py-2 text-sm font-bold text-yellow-700">
            {activities.length} actividades
          </span>
        </div>

        {activities.length === 0 ? (
          <div className="rounded-3xl bg-white p-12 text-center">
            <CalendarDays
              className="mx-auto mb-4 text-purple-400"
              size={42}
            />

            <h3 className="text-xl font-bold text-[#241532]">
              ¡Pronto tendremos novedades!
            </h3>

            <p className="mt-2 text-gray-500">
              Estamos preparando nuevas actividades para ti.
            </p>
          </div>
        ) : (
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {activities.map((activity) => (
              <article
                key={activity.id}
                className="group overflow-hidden rounded-3xl border border-gray-100 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative h-56 overflow-hidden bg-pink-50">
                  {activity.dance_styles?.image_url ? (
                    <Image
                      src={activity.dance_styles.image_url}
                      alt={`Actividad de ${activity.dance_styles.name}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-[#e9e4ff]">
                      <CalendarDays
                        size={55}
                        className="text-purple-500"
                        strokeWidth={1.4}
                      />
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                  <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-2 text-xs font-bold uppercase tracking-wider text-pink-600">
                    {activity.activity_type}
                  </span>
                </div>

                <div className="p-7">
                  <h3 className="mb-3 text-2xl font-black text-[#241532] transition group-hover:text-pink-500">
                    {activity.title}
                  </h3>

                  <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-gray-500">
                    {activity.description}
                  </p>

                  <div className="mb-3 flex items-center gap-2 text-sm text-gray-500">
                    <CalendarDays size={17} className="shrink-0 text-pink-500" />
                    {new Date(`${activity.date}T12:00:00`).toLocaleDateString(
                      "es-SV",
                      {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      }
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <MapPin size={17} className="shrink-0 text-purple-500" />
                    {activity.location}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-gray-100 pt-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-purple-500">
                      {activity.dance_styles?.name || "Danza"}
                    </p>

                    <Link
                      href={`/actividades/${activity.id}`}
                      className="inline-flex items-center gap-2 font-bold text-pink-500 transition hover:text-purple-600"
                    >
                      Ver detalles
                      <ArrowRight
                        size={17}
                        className="transition group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
