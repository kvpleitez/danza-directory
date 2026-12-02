
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "DANZA! | Descubre tu movimiento",
  description:
    "Explora estilos de danza, descubre nuevas disciplinas y encuentra actividades para conectar con el movimiento.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
