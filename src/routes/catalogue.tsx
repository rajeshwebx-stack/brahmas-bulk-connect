import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Phone, Download, FileText } from "lucide-react";
import { CatalogViewer } from "@/components/CatalogViewer";
import { BrandLogo } from "@/components/BrandLogo";

const PHONE = "9865521313";
const PHONE_INTL = "+919865521313";

export const Route = createFileRoute("/catalogue")({
  head: () => ({
    meta: [
      {
        title: "Official Product Catalogue — Brahmas Garments, Erode",
      },
      {
        name: "description",
        content:
          "Browse Brahmas Garments official product catalogue directly online. High-resolution nurse dresses, doctor coats, corporate uniforms, and hospital textiles manufactured in Erode, Tamil Nadu.",
      },
    ],
  }),
  component: CataloguePage,
});

function CataloguePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur">
        <div className="container-page flex h-16 items-center justify-between gap-4 md:h-20">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-xs font-semibold text-primary transition-colors hover:bg-surface-2 md:text-sm"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Home
            </Link>
            <div className="hidden h-6 w-px bg-border sm:block" />
            <Link to="/" className="hidden items-center sm:flex">
              <BrandLogo size="sm" showSubtitle={false} />
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/Brahmas_Garments_Catalog.pdf"
              download="Brahmas_Garments_Catalog.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-accent px-3 py-2 text-xs font-semibold text-accent-foreground sm:px-4 sm:py-2.5 sm:text-sm"
            >
              <Download className="h-4 w-4" /> Download PDF
            </a>
            <a
              href={`tel:${PHONE_INTL}`}
              className="hidden items-center gap-1.5 text-xs font-semibold text-primary sm:flex sm:text-sm"
            >
              <Phone className="h-4 w-4" /> {PHONE}
            </a>
          </div>
        </div>
      </header>

      {/* Main Catalogue Section */}
      <main>
        <CatalogViewer quoteHref="/#quote" />
      </main>

      {/* Footer */}
      <footer className="bg-[oklch(0.20_0.03_260)] py-8 text-white/80 text-center text-xs">
        <div className="container-page flex flex-col items-center justify-center gap-3">
          <BrandLogo variant="light" size="sm" showSubtitle={false} />
          <p>© {new Date().getFullYear()} Brahmas Garments, Erode, Tamil Nadu. Direct Institutional Manufacturer.</p>
        </div>
      </footer>
    </div>
  );
}
