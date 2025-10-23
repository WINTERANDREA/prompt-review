import "./globals.css";
import type { Metadata } from "next";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://promptreview.example.com"),
  title: {
    default: "Prompt Review — Approva siti via prompt, senza call",
    template: "%s · Prompt Review"
  },
  description:
    "Clienti che descrivono, anteprime che si generano, agenzie che approvano: il ciclo completo di revisione siti senza ticket e senza call.",
  openGraph: {
    type: "website",
    url: "https://promptreview.example.com",
    title: "Prompt Review",
    description:
      "Il modo più rapido per far approvare modifiche ai siti: prompt → preview → OK → deploy.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Prompt Review" }]
  },
  twitter: {
    card: "summary_large_image",
    site: "@youragency",
    title: "Prompt Review",
    description:
      "Prompt → Preview → OK → Deploy. Niente ticket, niente call.",
    images: ["/og.png"]
  },
  alternates: { canonical: "https://promptreview.example.com" }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body>
        <NavBar />
        <main>{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "Prompt Review",
              applicationCategory: "BusinessApplication",
              offers: { "@type": "Offer", price: "79", priceCurrency: "EUR" },
              operatingSystem: "Any",
              description:
                "Piattaforma per revisioni di siti via prompt con anteprima e approvazione",
              url: "https://promptreview.example.com"
            })
          }}
        />
      </body>
    </html>
  );
}
