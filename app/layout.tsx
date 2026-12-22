import type { Metadata } from "next";
import { Courier_Prime, Space_Mono } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageShatter } from "@/components/PageShatter";
import { PatrakomalaBorderStrip, PatrakomalaSvg } from "@/components/PatrakomalaSvg";
import "./globals.css";

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const courierPrime = Courier_Prime({
  variable: "--font-courier-prime",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const SITE_DESCRIPTION = "Portofolio digital Yayang Sahidan, mahasiswa Sistem Informasi ITB STIKOM Bali: karya Project Based dan studi kasus Case Based dengan identitas Batik Patrakomala.";

export const metadata: Metadata = {
  // Alamat situs: dipakai untuk URL lengkap gambar pratinjau (app/opengraph-image.jpg)
  metadataBase: new URL("https://sahidan-yayang-portfolio.vercel.app"),
  title: {
    default: "Yayang Sahidan | Portofolio Digital 2026",
    template: "%s | Yayang Sahidan",
  },
  description: SITE_DESCRIPTION,
  // Kartu pratinjau saat link dibagikan (WhatsApp, LinkedIn, X).
  // Judul kartu mengikuti <title> tiap halaman; gambarnya dari app/opengraph-image.jpg.
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Portofolio Yayang Sahidan",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${spaceMono.variable} ${courierPrime.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-ink font-sans text-cream">
        <a href="#isi" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-coral focus:px-4 focus:py-2 focus:font-bold focus:text-ink">
          Lewati ke isi
        </a>
        <SiteHeader />

        {/* Pilar 1: motif Patrakomala sebagai pita tepi kain (aksen 10% dari aturan 60-30-10) */}
        <div className="bg-coral">
          <PatrakomalaBorderStrip count={40} className="text-ink" />
        </div>

        <main id="isi" className="relative flex-1 overflow-hidden">
          {/* Pilar 1: watermark sudut beropasitas rendah (4–7%) */}
          <PatrakomalaSvg className="pointer-events-none absolute -bottom-10 -right-24 w-[620px] max-w-[90vw] text-coral opacity-[0.05]" strokeWidth={10} />
          <div className="relative mx-auto w-full max-w-[1280px] px-6 py-12 md:px-12 md:py-12">{children}</div>
        </main>

        <SiteFooter />
        {/* Transisi antarhalaman: isi halaman pecah berhamburan, lalu halaman tujuan muncul */}
        <PageShatter />
      </body>
    </html>
  );
}
