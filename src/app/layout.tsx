import type { Metadata } from "next";
import { Merriweather } from "next/font/google";
import "@/styles/globals.css";
import WhatsappButton from "@/components/WhatsappButton";

const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

export const metadata: Metadata = {
  title:
    "Lima, Silva e Sant'Anna Advogados | Advocacia Sapiranga, Vale dos Sinos e Paranhana",
  description:
    "Lima, Silva e Sant'Anna Advogados oferece serviços jurídicos especializados em Direito Civil, Família, Trabalhista, Previdenciário, Criminal e mais, em Sapiranga e Vale dos Sinos.",
  keywords:
    "advocacia Sapiranga, Vale dos Sinos, direito civil, direito de família, direito trabalhista, direito previdenciário, escritório de advocacia, consultoria jurídica",
  openGraph: {
    title:
      "Lima, Silva e Sant'Anna Advogados | Advocacia Sapiranga e Vale dos Sinos",
    description:
      "Atuamos com excelência em diversas áreas do Direito, oferecendo consultoria jurídica especializada em Sapiranga e Vale dos Sinos.",
    url: "https://www.lsadvassociados.com",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <link rel="canonical" href="https://www.lsadvassociados.com" />
      <link rel="shortcut icon" href="favicon.png" type="image/x-icon" />
      <body className={`${merriweather.variable} antialiased scroll-smooth`}>
        <WhatsappButton />
        {children}
      </body>
    </html>
  );
}
