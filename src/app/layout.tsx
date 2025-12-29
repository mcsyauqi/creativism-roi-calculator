import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ROI Calculator SEO | Creativism Digital Marketing",
  description:
    "Hitung potensi ROI investasi SEO Anda dengan kalkulator interaktif dari Creativism. Lihat proyeksi traffic, konversi, dan revenue bisnis Anda.",
  keywords: [
    "ROI Calculator",
    "SEO ROI",
    "Kalkulator SEO",
    "Digital Marketing",
    "Creativism",
    "Jasa SEO Indonesia",
  ],
  authors: [{ name: "Creativism Digital Marketing" }],
  creator: "Creativism",
  openGraph: {
    title: "ROI Calculator SEO | Creativism Digital Marketing",
    description:
      "Hitung potensi ROI investasi SEO Anda dengan kalkulator interaktif dari Creativism",
    url: "https://creativism.id",
    siteName: "Creativism ROI Calculator",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ROI Calculator SEO | Creativism",
    description: "Hitung potensi ROI investasi SEO Anda",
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
    <html lang="id">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-gray-50">{children}</body>
    </html>
  );
}
