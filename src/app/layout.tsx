import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Naranjito Promart · Muro Interactivo del Evento",
  description:
    "Aplicación interactiva del evento corporativo Naranjito de Promart Homecenter. Comparte mensajes en vivo, reacciona y personaliza el evento.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${poppins.variable} ${montserrat.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#FFFFFF] text-[#222222] font-sans selection:bg-[#FF6B00]/20 selection:text-[#222222]">
        {children}
      </body>
    </html>
  );
}
