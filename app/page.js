
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Music2,
  Sparkles,
  MoveUpRight,
} from "lucide-react";
import { getDanceStyles } from "@/lib/supabase/queries";

export default async function Home() {
  const styles = await getDanceStyles();
  const featuredStyles = styles.slice(0, 3);

  return (
    <main className="overflow-hidden">
      {/* HERO */}
      <section className="relative bg-[#fffaff] px-6 pb-20 pt-16 md:pb-28 md:pt-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
          <div className="relative z-10">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-pink-100 px-4 py-2 text-sm font-bold text-pink-600">
              <Sparkles size={16} />
              Tu espacio para descubrir la danza
            </span>

            <h1 className="max-w-2xl text-6xl font-black leading-[0.98] tracking-tight text-[#241532] md:text-7xl lg:text-8xl">
              Encuentra tu
              <span className="block text-[#ff4f87]">movimiento.</span>
            </h1>

            <p className="mt-7 max-w-lg text-lg leading-relaxed text-gray-600">
              Desde los primeros pasos hasta nuevas formas de expresión.
              Explora estilos, descubre actividades y encuentra tu ritmo.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/estilos"
                className="inline-flex items-center gap-3 rounded-full bg-[#ff4f87] px-7 py-4 font-bold text-white shadow-lg shadow-pink-200 transition hover:-translate-y-1 hover:bg-[#e83d76]"
              >
                Explorar estilos
                <ArrowRight size={19} />
              </Link>

              <Link
                href="/actividades"
                className="inline-flex items-center gap-2 rounded-full border-2 border-purple-200 px-7 py-4 font-bold text-purple-700 transition hover:border-purple-500 hover:bg-purple-50"
              >
                Ver actividades
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-3">
              <div className="flex -space-x-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-yellow-300 text-lg">💃</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-purple-200 text-lg">🩰</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-teal-200 text-lg">🕺</span>
              </div>
              <p className="text-sm font-medium text-gray-500">
                Un mundo de estilos por descubrir
              </p>
            </div>
          </div>

          {/* COMPOSICIÓN VISUAL CON FOTOGRAFÍA */}
          <div className="relative mx-auto flex h-[420px] w-full max-w-lg items-center justify-center md:h-[520px]">
            <div className="absolute right-5 top-4 h-24 w-24 rounded-full bg-[#ffca48]" />
            <div className="absolute bottom-5 left-0 h-32 w-32 rounded-full bg-[#a997ff]" />
            <div className="absolute left-10 top-16 h-14 w-14 rotate-12 rounded-2xl bg-[#45d5c1]" />

            <div className="relative h-[330px] w-[280px] rotate-[-5deg] overflow-hidden rounded-[3rem] border-8 border-white shadow-2xl shadow-pink-200 md:h-[410px] md:w-[350px]">
              {featuredStyles[0]?.image_url && (
                <Image
                  src={featuredStyles[0].image_url}
                  alt={`Bailarines de ${featuredStyles[0].name}`}
                  fill
                  sizes="(max-width: 768px) 80vw, 350px"
                  priority
                  className="object-cover"
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-[#241532]/75 via-transparent to-transparent" />

              <div className="absolute bottom-7 left-0 right-0 text-center text-white">
                <p className="text-4xl font-black tracking-tight md:text-5xl">
                  MOVE
                </p>
                <p className="mt-2 text-xs font-bold uppercase tracking-[0.3em]">
                  Feel the rhythm
                </p>
              </div>
            </div>

            <div className="absolute -left-1 top-24 rotate-[-8deg] rounded-2xl bg-white px-5 py-4 shadow-xl">
              <p className="text-xs font-bold uppercase tracking-wider text-purple-500">
                Exprésate
              </p>
              <p className="text-lg font-black text-[#241532]">A tu manera.</p>
            </div>

            <div className="absolute -bottom-1 right-0 rotate-[7deg] rounded-2xl bg-[#ffca48] px-5 py-4 shadow-xl">
              <p className="text-sm font-black text-[#241532]">
                ¡Siente la música!
              </p>
            </div>

            <div className="absolute right-2 top-28 rounded-full bg-white p-4 text-purple-600 shadow-lg">
              <Sparkles size={25} />
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCCIÓN */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-2 md:items-end">
            <div>
              <p className="mb-3 font-bold uppercase tracking-[0.2em] text-[#ff4f87]">
                Explora sin límites
              </p>
              <h2 className="text-4xl font-black leading-tight text-[#241532] md:text-5xl">
                Hay un estilo
                <span className="text-purple-500"> para cada historia.</span>
              </h2>
            </div>

            <p className="max-w-lg text-gray-600 md:justify-self-end">
              La danza es movimiento, creatividad y expresión.
              Conoce diferentes disciplinas y descubre nuevas formas
              de conectar contigo y con los demás.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl bg-[#fff0f5] p-8">
              <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ff4f87] text-white">
                <Music2 size={27} />
              </span>
              <h3 className="mb-3 text-xl font-black text-[#241532]">
                Descubre estilos
              </h3>
              <p className="text-sm leading-relaxed text-gray-600">
                Explora diferentes disciplinas, sus características y
                lo que las hace únicas.
              </p>
            </div>

            <div className="rounded-3xl bg-[#f1edff] p-8">
              <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#7357f6] text-white">
                <Sparkles size={27} />
              </span>
              <h3 className="mb-3 text-xl font-black text-[#241532]">
                Encuentra actividades
              </h3>
              <p className="text-sm leading-relaxed text-gray-600">
                Conoce oportunidades para aprender, practicar y
                compartir tu pasión.
              </p>
            </div>

            <div className="rounded-3xl bg-[#e8fbf7] p-8">
              <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#28bfae] text-white">
                <MoveUpRight size={27} />
              </span>
              <h3 className="mb-3 text-xl font-black text-[#241532]">
                Vive el movimiento
              </h3>
              <p className="text-sm leading-relaxed text-gray-600">
                Encuentra inspiración para expresarte y descubrir
                nuevas experiencias.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ESTILOS DESTACADOS */}
      <section className="bg-[#fffaff] px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="mb-3 font-bold uppercase tracking-[0.2em] text-[#ff4f87]">
                Empieza a explorar
              </p>
              <h2 className="text-4xl font-black text-[#241532] md:text-5xl">
                Estilos que inspiran.
              </h2>
            </div>

            <Link
              href="/estilos"
              className="inline-flex items-center gap-2 font-bold text-purple-600 transition hover:text-pink-500"
            >
              Ver todos los estilos
              <ArrowUpRight size={19} />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredStyles.map((style) => (
              <Link
                key={style.id}
                href={`/estilos/${style.slug}`}
                className="group overflow-hidden rounded-3xl border border-gray-100 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative h-56 overflow-hidden bg-pink-50">
                  {style.image_url ? (
                    <Image
                      src={style.image_url}
                      alt={`Bailarines practicando ${style.name}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <Music2 size={58} className="text-purple-500" />
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                  <span className="absolute bottom-4 left-5 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-pink-600">
                    {style.category}
                  </span>
                </div>

                <div className="p-7">
                  <h3 className="mb-2 text-2xl font-black text-[#241532] transition group-hover:text-pink-500">
                    {style.name}
                  </h3>

                  <p className="line-clamp-2 text-sm leading-relaxed text-gray-500">
                    {style.description}
                  </p>

                  <span className="mt-6 inline-flex items-center gap-2 font-bold text-purple-600">
                    Conocer más
                    <ArrowRight
                      size={17}
                      className="transition group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* NOSOTROS */}
      <section id="nosotros" className="bg-[#241532] px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl text-center">
          <Sparkles className="mx-auto mb-5 text-[#ffca48]" size={34} />
          <h2 className="text-4xl font-black md:text-6xl">
            Tu ritmo. Tu espacio. Tu danza.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-purple-100">
            DANZA! es un espacio para acercarte al mundo de la danza,
            explorar sus posibilidades y encontrar nuevas formas de
            expresarte a través del movimiento.
          </p>
          <Link
            href="/estilos"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#ffca48] px-8 py-4 font-black text-[#241532] transition hover:-translate-y-1 hover:bg-white"
          >
            Encuentra tu estilo
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>
    </main>
  );
}
