import Link from "next/link";
import Image from "next/image";
import { getDanceStyles } from "@/lib/supabase/queries";
import { ArrowUpRight } from "lucide-react";

export default async function EstilosPage() {
  const styles = await getDanceStyles();

  return (
    <main className="min-h-screen bg-[#fffaff] px-6 py-12">
      <div className="mx-auto max-w-6xl">

        <p className="mb-3 font-semibold uppercase tracking-widest text-pink-500">
          Explora el movimiento
        </p>

        <h1 className="mb-4 text-4xl font-black text-[#241532] md:text-6xl">
          Encuentra tu estilo.
        </h1>

        <p className="mb-12 max-w-2xl text-gray-600">
          Descubre diferentes disciplinas de danza y encuentra
          aquella que conecte contigo. Hay un ritmo esperando por ti.
        </p>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {styles.map((style) => (
            <Link
              key={style.id}
              href={`/estilos/${style.slug}`}
              className="group overflow-hidden rounded-3xl border border-pink-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:border-pink-300 hover:shadow-xl"
            >
              <div className="relative h-64 overflow-hidden bg-pink-50">
                {style.image_url ? (
                  <Image
                    src={style.image_url}
                    alt={`Bailarines practicando ${style.name}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-110"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-pink-400">
                    <span className="text-lg font-bold">
                      {style.name}
                    </span>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-pink-600 shadow-sm">
                  {style.category}
                </span>
              </div>

              <div className="p-6">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h2 className="text-2xl font-black text-[#241532] transition group-hover:text-pink-500">
                    {style.name}
                  </h2>

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pink-50 text-pink-500 transition group-hover:bg-pink-500 group-hover:text-white">
                    <ArrowUpRight size={19} />
                  </span>
                </div>

                <p className="mb-5 text-sm leading-relaxed text-gray-600">
                  {style.description}
                </p>

                <span className="font-bold text-purple-600 transition group-hover:text-pink-500">
                  Descubrir estilo →
                </span>
              </div>
            </Link>
          ))}
        </div>

        <section className="mt-16 rounded-3xl bg-[#241532] p-8 text-white md:p-12">
          <p className="mb-3 font-bold uppercase tracking-widest text-[#ffca48]">
            Tu próximo movimiento
          </p>

          <h2 className="text-3xl font-black md:text-4xl">
            No hay una sola forma de bailar.
          </h2>

          <p className="mt-4 max-w-xl leading-relaxed text-purple-100">
            Cada estilo tiene su propia esencia. Explora, experimenta
            y encuentra aquel que te haga sentir libre.
          </p>
        </section>

      </div>
    </main>
  );
}
