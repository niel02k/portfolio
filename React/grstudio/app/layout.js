import "@fontsource-variable/inter";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/800.css";
import "./globals.css";
import { negocio } from "@/lib/config";

export const metadata = {
  title: `${negocio.nome} | Estética automotiva em Tupã`,
  description: `Estética automotiva em Tupã/SP: lavagem detalhada, higienização interna, polimento e proteção de pintura. Peça um orçamento pelo WhatsApp.`,
};

export const viewport = { themeColor: "#0b0c0e" };

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
