import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Servicio automotriz AlbertCar | Diagnóstico Avanzado con IA",
  description:
    "Taller mecánico en Cerro Navia con diagnóstico avanzado con IA, cambio de aceite, mantención, frenos y atención optimizada para cualquier dispositivo.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
