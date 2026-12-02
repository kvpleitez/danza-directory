
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Music2, Sparkles } from "lucide-react";
import { getDanceStyleBySlug } from "@/lib/supabase/queries";

export default async function DanceStylePage({ params }) {
  const { slug } = await params;
  const style = await getDanceStyleBySlug(slug);

  if (!style) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#fffaff] px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/estilos"
          className="mb-10 inline-flex items-center gap-2 font-semibold text-purple-600 transition hover:text-pink-500"
        >
          <ArrowLeft size={18} />
          Volver a estilos
        </Link>

        <section className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-pink-100 px-4 py-2 text-sm font-bold text-pink-600">
              <Sparkles size={16} />
              {style.category}
            </span>

            <h1 className="mt-6 text-5xl font-black leading-tight text-[#241532] md:text-7xl">
              {style.name}
              <span className="text-[#ff4f87]">.</span>
            </h1>

            <p className="mt-7 text-lg leading-relaxed text-gray-600">
              {style.description}
            </p>

            {style.origin && (
              <div className="mt-8 rounded-2xl bg-white p-5 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-widest text-pink-500">
                  Origen
                </p>
                <p className="mt-2 text-lg font-bold text-[#241532]">
                  {style.origin}
                </p>
              </div>
            )}
          </div>

          <div className="relative min-h-[350px] overflow-hidden rounded-[2.5rem] bg-[#ffe5ee] shadow-lg md:min-h-[480px]">
            {style.image_url ? (
              <Image
                src={style.image_url}
                alt={`Bailarines practicando ${style.name}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            ) : (
              <div className="flex min-h-[350px] items-center justify-center">
                <Music2 size={80} className="text-[#ff4f87]" />
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

            <p className="absolute bottom-7 left-7 z-10 text-2xl font-black text-white">
              ¡Siente el ritmo!
            </p>
          </div>
        </section>

        <section className="mt-16 rounded-3xl bg-[#241532] p-8 text-white md:p-12">
          <p className="mb-3 font-bold uppercase tracking-widest text-[#ffca48]">
            Sigue explorando
          </p>

          <h2 className="text-3xl font-black md:text-4xl">
            Hay mucho más por descubrir.
          </h2>

          <p className="mt-4 max-w-xl leading-relaxed text-purple-100">
            Conoce otras disciplinas y encuentra nuevas formas de
            disfrutar el movimiento.
          </p>

          <Link
            href="/estilos"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#ff4f87] px-6 py-3 font-bold text-white transition hover:bg-[#e83d76]"
          >
            Explorar otros estilos
            <ArrowRight size={18} />
          </Link>
        </section>
      </div>
    </main>
  );
}
