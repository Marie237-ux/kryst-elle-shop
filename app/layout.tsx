import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from '@/components/Providers'

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kryst&Elle Skincare - Beauté Naturelle Sans Compromis",
  description: "Produits de beauté importés, 100% sans hydroquinone. Laboratoires certifiés internationaux pour votre peau.",
  keywords: "beauté, cosmétiques, soins de la peau, sans hydroquinone, produits importés, Kryst&Elle",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Kryst&Elle Skincare - Beauté Naturelle Sans Compromis" />
        <meta property="og:description" content="Produits de beauté importés, 100% sans hydroquinone. Laboratoires certifiés internationaux pour votre peau." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
