
"use client";

import { useState } from "react";
import Link from "next/link";
import { Music2, Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const links = [
    { href: "/", label: "Inicio" },
    { href: "/estilos", label: "Estilos" },
    { href: "/actividades", label: "Actividades" },
    { href: "/#nosotros", label: "Nosotros" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-pink-100 bg-white/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          onClick={closeMenu}
          className="flex items-center gap-2"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-danza text-white">
            <Music2 size={23} />
          </span>
          <span className="text-2xl font-black tracking-tight text-purple-danza">
            DANZA<span className="text-pink-danza">!</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 text-sm font-semibold text-gray-700 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-pink-danza"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:block">
          <Link
            href="/estilos"
            className="rounded-full bg-pink-danza px-5 py-2.5 text-sm font-bold text-white transition hover:bg-purple-danza"
          >
            Explorar →
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          className="flex h-11 w-11 items-center justify-center rounded-xl bg-pink-50 text-purple-danza transition hover:bg-pink-100 md:hidden"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-pink-100 bg-white px-6 py-5 shadow-lg md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-xl px-4 py-3 font-semibold text-gray-700 transition hover:bg-pink-50 hover:text-pink-danza"
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/estilos"
              onClick={closeMenu}
              className="mt-2 rounded-full bg-pink-danza px-5 py-3 text-center font-bold text-white transition hover:bg-purple-danza"
            >
              Explorar estilos →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
