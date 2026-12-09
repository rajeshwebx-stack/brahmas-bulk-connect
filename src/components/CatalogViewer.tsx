import { useState } from "react";
import {
  Download,
  FileText,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  CheckCircle2,
  Phone,
  ArrowRight,
  BookOpen,
} from "lucide-react";

import nurseDressImg from "@/assets/catalog-nurse-dress.jpg";
import doctorCoatImg from "@/assets/catalog-doctor-coat.jpg";
import staffCoatImg from "@/assets/catalog-staff-coat.jpg";
import chudidarSetImg from "@/assets/catalog-chudidar-set.jpg";

import ladiesPantShirtImg from "@/assets/catalog-ladies-pant-shirt.jpg";
import gentsPantShirtImg from "@/assets/catalog-gents-pant-shirt.jpg";
import securityUniformImg from "@/assets/catalog-security-uniform.jpg";
import safariSetImg from "@/assets/catalog-safari-set.jpg";

import hospitalBedsheetImg from "@/assets/catalog-hospital-bedsheet.jpg";
import blanketPillowCoverImg from "@/assets/catalog-blanket-pillow-cover.jpg";

const CATALOG_PAGES = [
  {
    id: 1,
    title: "Cover Page",
    category: "Brand Overview",
    eyebrow: "BRAHMAS GARMENTS",
    tagline: "Dressed with care for those who care for others",
    description:
      "Official Product Catalogue for Institutional Uniforms and Hospital Textiles. Custom manufactured in bulk from Erode, Tamil Nadu.",
    previewItems: [
      { name: "Nurse Dress", img: nurseDressImg },
      { name: "Doctor Coat", img: doctorCoatImg },
      { name: "Chudidar Set", img: chudidarSetImg },
    ],
  },
  {
    id: 2,
    title: "Hospital Wear",
    category: "Medical & Nursing",
    eyebrow: "HOSPITAL WEAR · PAGE 2",
    description:
      "Engineered for hygiene, durability, and daily clinical comfort. Tested for hospital laundry and autoclaves.",
    items: [
      {
        name: "Nurse Dress",
        desc: "Belted waist, contrast piping and practical pockets",
        img: nurseDressImg,
        badge: "Institutional Essential",
      },
      {
        name: "Doctor Coat",
        desc: "Full sleeve, notch collar and three pockets",
        img: doctorCoatImg,
        badge: "Classic Lab Cut",
      },
      {
        name: "Staff Coat",
        desc: "Short sleeve, button front, two patch pockets",
        img: staffCoatImg,
        badge: "Clinic & Pharmacy",
      },
      {
        name: "Chudidar Set",
        desc: "Kurta, churidar and dupatta in a matching shade",
        img: chudidarSetImg,
        badge: "Full 3-Piece Set",
      },
    ],
  },
  {
    id: 3,
    title: "Staff & Security",
    category: "Office & Protocol",
    eyebrow: "STAFF, OFFICE & SECURITY WEAR · PAGE 3",
    description:
      "Sharp, professional attire for corporate administrative personnel, security staff, and field supervisors.",
    items: [
      {
        name: "Ladies Pant Shirt",
        desc: "Tailored short sleeve shirt with matching trousers",
        img: ladiesPantShirtImg,
        badge: "Admin & Front Desk",
      },
      {
        name: "Gents Pant Shirt",
        desc: "Full sleeve shirt with formal trousers",
        img: gentsPantShirtImg,
        badge: "Executive Formal",
      },
      {
        name: "Security Uniform",
        desc: "Epaulettes, flap pockets and cargo trousers",
        img: securityUniformImg,
        badge: "Heavy Duty Drill",
      },
      {
        name: "Safari Set",
        desc: "Four-pocket jacket with belt and matching trousers",
        img: safariSetImg,
        badge: "Supervisor Suiting",
      },
    ],
  },
  {
    id: 4,
    title: "Hospital Textiles",
    category: "Linens & Bedding",
    eyebrow: "HOSPITAL TEXTILES · PAGE 4",
    description:
      "High-thread-count hospital bed linens, cellular thermal blankets, and patient gowns woven in Erode's textile mills.",
    items: [
      {
        name: "Hospital Bedsheet",
        desc: "Crisp white with a contrast border",
        img: hospitalBedsheetImg,
        badge: "Percale Cotton",
      },
      {
        name: "Blanket & Pillow Cover",
        desc: "Soft blanket with matching pillow cover",
        img: blanketPillowCoverImg,
        badge: "Thermal Waffle",
      },
    ],
  },
];

export function CatalogViewer({ quoteHref = "#quote" }: { quoteHref?: string }) {
  const [activeTab, setActiveTab] = useState<number>(0); // 0 = Interactive Catalog, 1 = Page 1, 2 = Page 2, 3 = Page 3, 4 = Page 4, 5 = PDF Embed
  const [activePage, setActivePage] = useState<number>(1);

  return (
    <section id="catalogue" className="border-t border-border bg-surface-2 py-16 md:py-24">
      <div className="container-page flex flex-col gap-10">
        {/* Section Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-widest text-accent">
                Interactive Catalogue
              </span>
              <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                Official Document
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold text-primary md:text-4xl">
              Browse Brahmas Garments Catalogue Inside Website
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Inspect our full 4-page institutional product catalogue directly on this page. View high-resolution dress photos, stitching specifications, and institutional textiles.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/Brahmas_Garments_Catalog.pdf"
              download="Brahmas_Garments_Catalog.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground shadow-sm transition hover:brightness-95"
            >
              <Download className="h-4 w-4" /> Download PDF (870 KB)
            </a>
            <a
              href="/Brahmas_Garments_Catalog.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-4 py-2.5 text-sm font-semibold text-primary transition hover:bg-surface"
            >
              <ExternalLink className="h-4 w-4" /> Open Fullscreen
            </a>
          </div>
        </div>

        {/* View Mode Selector Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto border-b border-border pb-3">
          <button
            type="button"
            onClick={() => setActiveTab(0)}
            className={`shrink-0 rounded-lg px-4 py-2 text-xs font-bold transition sm:text-sm ${
              activeTab === 0
                ? "bg-primary text-primary-foreground shadow-sm"
                : "bg-white text-foreground/80 hover:bg-surface hover:text-primary"
            }`}
          >
            📖 Interactive Page Viewer
          </button>
          <button
            type="button"
            onClick={() => setActiveTab(5)}
            className={`shrink-0 rounded-lg px-4 py-2 text-xs font-bold transition sm:text-sm ${
              activeTab === 5
                ? "bg-primary text-primary-foreground shadow-sm"
                : "bg-white text-foreground/80 hover:bg-surface hover:text-primary"
            }`}
          >
            📄 Embedded PDF Document
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab(0);
              setActivePage(2);
            }}
            className="shrink-0 rounded-lg border border-border bg-white px-3 py-2 text-xs font-semibold text-foreground/80 hover:text-primary sm:text-sm"
          >
            Hospital Wear (Pg 2)
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab(0);
              setActivePage(3);
            }}
            className="shrink-0 rounded-lg border border-border bg-white px-3 py-2 text-xs font-semibold text-foreground/80 hover:text-primary sm:text-sm"
          >
            Staff & Security (Pg 3)
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab(0);
              setActivePage(4);
            }}
            className="shrink-0 rounded-lg border border-border bg-white px-3 py-2 text-xs font-semibold text-foreground/80 hover:text-primary sm:text-sm"
          >
            Hospital Textiles (Pg 4)
          </button>
        </div>

        {/* TAB 0: INTERACTIVE PAGE VIEWER */}
        {activeTab === 0 && (
          <div className="flex flex-col gap-8 rounded-2xl border border-border bg-white p-6 shadow-md md:p-8">
            {/* Page Navigation Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
              <div className="flex items-center gap-3">
                <span className="font-display text-lg font-bold text-primary sm:text-xl">
                  {CATALOG_PAGES[activePage - 1].eyebrow}
                </span>
                <span className="rounded-md bg-accent/15 px-2.5 py-0.5 text-xs font-bold text-accent">
                  Page {activePage} of 4
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={activePage === 1}
                  onClick={() => setActivePage((p) => Math.max(1, p - 1))}
                  className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-foreground transition hover:bg-surface-2 disabled:opacity-40"
                >
                  <ChevronLeft className="h-4 w-4" /> Previous
                </button>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4].map((pageNum) => (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => setActivePage(pageNum)}
                      className={`grid h-8 w-8 place-items-center rounded-md text-xs font-bold transition ${
                        activePage === pageNum
                          ? "bg-primary text-primary-foreground"
                          : "bg-surface hover:bg-surface-2 text-foreground"
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  disabled={activePage === 4}
                  onClick={() => setActivePage((p) => Math.min(4, p + 1))}
                  className="inline-flex items-center gap-1 rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-foreground transition hover:bg-surface-2 disabled:opacity-40"
                >
                  Next <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* PAGE 1: COVER */}
            {activePage === 1 && (
              <div className="flex flex-col gap-8">
                <div className="flex flex-col items-center justify-center gap-3 py-6 text-center">
                  <span className="font-display text-sm font-semibold tracking-widest text-accent uppercase">
                    Uniforms · Hospital Textiles
                  </span>
                  <h3 className="font-display text-3xl font-extrabold tracking-tight text-primary sm:text-5xl">
                    BRAHMAS GARMENTS
                  </h3>
                  <p className="font-serif italic text-base text-muted-foreground sm:text-xl">
                    "Dressed with care for those who care for others"
                  </p>
                  <span className="mt-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                    Product Catalogue · A4 Edition
                  </span>
                </div>

                <div className="grid gap-6 sm:grid-cols-3">
                  {CATALOG_PAGES[0].previewItems?.map((item) => (
                    <div
                      key={item.name}
                      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition hover:shadow-md"
                    >
                      <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-2">
                        <img
                          src={item.img}
                          alt={item.name}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="flex items-center justify-between p-4">
                        <span className="font-display text-sm font-bold text-primary">{item.name}</span>
                        <a
                          href={quoteHref}
                          className="text-xs font-semibold text-accent hover:underline flex items-center gap-1"
                        >
                          Quote <ArrowRight className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col items-center justify-between gap-4 rounded-xl border border-border bg-surface p-4 text-center sm:flex-row sm:text-left">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-primary">Brahmas Garments Manufacturing Hub</span>
                    <span className="text-xs text-muted-foreground">Erode, Tamil Nadu · Direct Wholesale Facility</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActivePage(2)}
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary-dark"
                  >
                    View Page 2 (Hospital Wear) <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* PAGE 2: HOSPITAL WEAR */}
            {activePage === 2 && (
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-2xl font-bold text-primary">
                    Hospital & Nursing Wear
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Custom sizing, contrast piping, durable fabrics, and reinforced pocket construction.
                  </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {CATALOG_PAGES[1].items?.map((item) => (
                    <article
                      key={item.name}
                      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition hover:shadow-md"
                    >
                      <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-2">
                        <img
                          src={item.img}
                          alt={item.name}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                        <span className="absolute right-2 top-2 rounded-full bg-primary/90 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur">
                          {item.badge}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                        <div className="flex flex-col gap-1">
                          <h4 className="font-display text-base font-bold text-primary">{item.name}</h4>
                          <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                        </div>
                        <a
                          href={quoteHref}
                          className="inline-flex items-center justify-center gap-1.5 rounded-md bg-surface px-3 py-2 text-xs font-semibold text-primary hover:bg-surface-2 transition"
                        >
                          Request Pricing <ArrowRight className="h-3.5 w-3.5 text-accent" />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* PAGE 3: STAFF & SECURITY */}
            {activePage === 3 && (
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-2xl font-bold text-primary">
                    Staff, Office & Security Wear
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Professional corporate shirts, matching trousers, heavy-duty security cargo sets, and executive safari suits.
                  </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {CATALOG_PAGES[2].items?.map((item) => (
                    <article
                      key={item.name}
                      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition hover:shadow-md"
                    >
                      <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-2">
                        <img
                          src={item.img}
                          alt={item.name}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                        <span className="absolute right-2 top-2 rounded-full bg-primary/90 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur">
                          {item.badge}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                        <div className="flex flex-col gap-1">
                          <h4 className="font-display text-base font-bold text-primary">{item.name}</h4>
                          <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                        </div>
                        <a
                          href={quoteHref}
                          className="inline-flex items-center justify-center gap-1.5 rounded-md bg-surface px-3 py-2 text-xs font-semibold text-primary hover:bg-surface-2 transition"
                        >
                          Request Pricing <ArrowRight className="h-3.5 w-3.5 text-accent" />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* PAGE 4: HOSPITAL TEXTILES */}
            {activePage === 4 && (
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-2xl font-bold text-primary">
                    Hospital Textiles & Bedding
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Crisp white institutional bedsheets with border hem, snag-resistant waffle blankets, and matching pillow covers.
                  </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  {CATALOG_PAGES[3].items?.map((item) => (
                    <article
                      key={item.name}
                      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition hover:shadow-md"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-2">
                        <img
                          src={item.img}
                          alt={item.name}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                        <span className="absolute right-3 top-3 rounded-full bg-primary/90 px-3 py-1 text-xs font-bold text-white backdrop-blur">
                          {item.badge}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col justify-between gap-3 p-5">
                        <div className="flex flex-col gap-1">
                          <h4 className="font-display text-lg font-bold text-primary">{item.name}</h4>
                          <p className="text-xs text-muted-foreground leading-relaxed sm:text-sm">{item.desc}</p>
                        </div>
                        <a
                          href={quoteHref}
                          className="inline-flex items-center justify-center gap-2 rounded-md bg-primary py-2.5 text-xs font-semibold text-primary-foreground hover:bg-primary-dark transition"
                        >
                          Inquire Wholesale Bulk Supply <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Team Callout Banner from Page 4 */}
                <div className="overflow-hidden rounded-xl bg-primary p-6 text-primary-foreground md:p-8">
                  <div className="flex flex-col items-center gap-3 text-center">
                    <span className="font-serif italic text-base text-accent">Let us dress your team</span>
                    <h4 className="font-display text-xl font-bold text-white sm:text-2xl">
                      Hospital & nursing uniforms · School uniforms · Group dresses
                    </h4>
                    <p className="text-xs text-white/80 sm:text-sm">
                      Bulk orders · Custom sizes · Your colours and logo · Direct from Erode, Tamil Nadu
                    </p>
                    <a
                      href={quoteHref}
                      className="mt-2 inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-xs font-bold text-accent-foreground hover:brightness-95"
                    >
                      Get Bulk Quote Within 24 Hours <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 5: EMBEDDED PDF DOCUMENT VIEWER */}
        {activeTab === 5 && (
          <div className="flex flex-col gap-4 rounded-2xl border border-border bg-white p-4 shadow-md md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-accent" />
                <span className="font-display text-sm font-bold text-primary sm:text-base">
                  Brahmas_Garments_Catalog_A4.pdf (Direct In-Browser Document)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="/Brahmas_Garments_Catalog.pdf"
                  download="Brahmas_Garments_Catalog.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground"
                >
                  <Download className="h-3.5 w-3.5" /> Download
                </a>
                <a
                  href="/Brahmas_Garments_Catalog.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-semibold text-primary hover:bg-surface"
                >
                  <Maximize2 className="h-3.5 w-3.5" /> Open Full
                </a>
              </div>
            </div>

            {/* Embedded PDF iframe */}
            <div className="relative w-full overflow-hidden rounded-xl border border-border bg-surface shadow-inner">
              <iframe
                src="/Brahmas_Garments_Catalog.pdf#toolbar=1&navpanes=1&scrollbar=1"
                title="Brahmas Garments Official Product Catalogue"
                className="h-[650px] w-full md:h-[800px]"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
