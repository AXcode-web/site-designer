
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Site Designer | Portfólio e Loja Digital",
  description:
    "Portfólio de design, serviços criativos e documentos digitais para designers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
