import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "AXIS - A Solução Definitiva para Cobranças Inteligentes",
  description:
    "Plataforma inteligente que automatiza completamente o processo de cobrança da sua empresa. Aumente seus recebimentos e elimine o estresse de cobrar clientes.",
  keywords: "cobrança, automação, PIX, boleto, WhatsApp, e-mail, SMS, gestão financeira",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${poppins.variable} antialiased`}>{children}</body>
    </html>
  );
}
