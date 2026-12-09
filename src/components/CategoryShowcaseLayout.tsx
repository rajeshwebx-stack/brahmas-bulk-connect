import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { BrandLogo } from "./BrandLogo";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Ruler,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from "lucide-react";

export interface SampleItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  specs: string[];
  fabric: string;
  badge?: string;
}

export interface CategoryShowcaseProps {
  categoryId: string;
  categoryTitle: string;
  eyebrow: string;
  description: string;
  icon: LucideIcon;
  samples: SampleItem[];
  features: { title: string; desc: string }[];
}

const PHONE = "9865521313";
const PHONE_INTL = "+919865521313";
const WHATSAPP = "https://wa.me/919865521313";
const WEB3FORMS_ACCESS_KEY = "86ceff84-3d47-4509-8713-21b70ead3994";

const ALL_CATEGORIES = [
  { id: "medical", label: "Hospital & Medical", href: "/medical" },
  { id: "school", label: "School Uniforms", href: "/school" },
  { id: "corporate", label: "Corporate & Group Wear", href: "/corporate" },
  { id: "textiles", label: "Hospital Textiles", href: "/textiles" },
  { id: "catalogue", label: "📖 View Full Catalogue", href: "/catalogue" },
];

export function CategoryShowcaseLayout({
  categoryId,
  categoryTitle,
  eyebrow,
  description,
  icon: Icon,
  samples,
  features,
}: CategoryShowcaseProps) {
  const [selectedItem, setSelectedItem] = useState<string>(samples[0]?.title || "");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    formData.append("subject", `New Bulk Quote Request: ${categoryTitle} - Brahmas Garments`);
    formData.append("from_name", "Brahmas Garments Quote Portal");

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitted(true);
        form.reset();
      } else {
        const msg = data.message || "Submission failed. Please try again or contact us directly.";
        setErrorMessage(msg);
        alert("Error: " + msg);
      }
    } catch (error) {
      setErrorMessage("Something went wrong while submitting. Please call or WhatsApp us directly.");
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Header */}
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

          <div className="flex items-center gap-2 sm:gap-4">
            <a
              href="/Brahmas_Garments_Catalog.pdf"
              download="Brahmas_Garments_Catalog.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-2 text-xs font-semibold text-primary transition hover:bg-surface-2 md:flex"
            >
              <FileText className="h-4 w-4 text-accent" /> PDF Catalogue
            </a>
            <a
              href={`tel:${PHONE_INTL}`}
              className="hidden items-center gap-2 text-xs font-semibold text-primary sm:flex sm:text-sm"
            >
              <Phone className="h-4 w-4" /> {PHONE}
            </a>
            <a
              href="#quote-section"
              className="rounded-md bg-accent px-3 py-2 text-xs font-semibold text-accent-foreground shadow-sm transition hover:brightness-95 sm:px-4 sm:py-2.5 sm:text-sm"
            >
              Request Wholesale Quote
            </a>
          </div>
        </div>

        {/* Category Navigation Bar */}
        <div className="border-t border-border bg-surface">
          <div className="container-page flex items-center gap-2 overflow-x-auto py-2.5">
            <span className="shrink-0 text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Categories:
            </span>
            <div className="flex items-center gap-2">
              {ALL_CATEGORIES.map((cat) => {
                const isActive = cat.id === categoryId;
                return (
                  <Link
                    key={cat.id}
                    to={cat.href}
                    className={`shrink-0 rounded-full px-3.5 py-1 text-xs font-semibold transition-all ${
                      isActive
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "bg-white text-foreground/80 hover:bg-surface-2 hover:text-primary"
                    }`}
                  >
                    {cat.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Category Hero Section */}
        <section className="relative overflow-hidden bg-primary py-12 text-primary-foreground md:py-16">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="container-page relative flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                <Icon className="h-3.5 w-3.5" /> {eyebrow}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium text-white/90">
                <MapPin className="h-3.5 w-3.5" /> Made in Erode, Tamil Nadu
              </span>
            </div>

            <div className="flex flex-col gap-4 md:max-w-3xl">
              <h1 className="font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
                {categoryTitle}
              </h1>
              <p className="text-base leading-relaxed text-white/85 sm:text-lg">
                {description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#quote-section"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-xs font-semibold text-accent-foreground shadow-md transition hover:brightness-95 sm:text-sm"
              >
                Request Wholesale Quote <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="/Brahmas_Garments_Catalog.pdf"
                download="Brahmas_Garments_Catalog.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/20 sm:text-sm"
              >
                <Download className="h-4 w-4 text-accent" /> Download Official PDF Catalogue
              </a>
            </div>

            <div className="flex flex-wrap gap-4 pt-1">
              <div className="flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold sm:text-sm">
                <CheckCircle2 className="h-4 w-4 text-accent" /> Institutional Wholesale Rates
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold sm:text-sm">
                <Ruler className="h-4 w-4 text-accent" /> Custom Sizing & Size Grading
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold sm:text-sm">
                <Truck className="h-4 w-4 text-accent" /> Pan-India Bulk Delivery
              </div>
            </div>
          </div>
        </section>

        {/* What We Stitched Before - Samples Section */}
        <section className="py-14 md:py-20">
          <div className="container-page flex flex-col gap-10">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-widest text-accent">
                  Portfolio & Stitched Samples
                </span>
                <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-bold text-accent">
                  Official Catalogue
                </span>
              </div>
              <h2 className="font-display text-2xl font-bold text-primary sm:text-3xl md:text-4xl">
                What We Stitched Before
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Explore actual stitched samples manufactured by Brahmas Garments. Every garment is
                precision-graded for institutional bulk orders with colorfast fabrics, reinforced seams,
                and high-durability finishing.
              </p>
            </div>

            {/* Samples Grid */}
            <div className={`grid gap-6 ${samples.length >= 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
              {samples.map((sample) => (
                <article
                  key={sample.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition hover:shadow-md"
                >
                  {/* Sample Image */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-2">
                    <img
                      src={sample.image}
                      alt={sample.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                    {sample.badge && (
                      <div className="absolute right-3 top-3 rounded-full bg-primary/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground backdrop-blur shadow-sm">
                        {sample.badge}
                      </div>
                    )}
                  </div>

                  {/* Sample Details */}
                  <div className="flex flex-1 flex-col justify-between gap-6 p-6">
                    <div className="flex flex-col gap-4">
                      <div className="flex flex-col gap-1">
                        <h3 className="font-display text-xl font-bold text-primary">
                          {sample.title}
                        </h3>
                        <p className="text-xs font-semibold text-accent">{sample.subtitle}</p>
                      </div>

                      {/* Specs */}
                      <div className="flex flex-col gap-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                          Stitching & Specifications:
                        </span>
                        <ul className="flex flex-col gap-2 text-xs text-foreground/85 sm:text-sm">
                          {sample.specs.map((spec, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                              <span>{spec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Fabric Info */}
                      <div className="rounded-lg border border-border bg-surface p-3 text-xs">
                        <span className="font-bold text-foreground">Fabric & Dye: </span>
                        <span className="text-muted-foreground">{sample.fabric}</span>
                      </div>
                    </div>

                    {/* Inquiry CTA */}
                    <a
                      href="#quote-section"
                      onClick={() => setSelectedItem(sample.title)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-xs font-semibold text-primary-foreground transition hover:bg-primary-dark sm:text-sm"
                    >
                      Inquire Wholesale Pricing <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {/* Official PDF Catalogue Callout Banner */}
            <div className="overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-primary to-primary-dark p-6 text-primary-foreground shadow-lg sm:p-8">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-col gap-2 max-w-xl">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-accent/20 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-accent">
                      Official A4 Document
                    </span>
                    <span className="text-xs text-white/70">· Updated Catalogue</span>
                  </div>
                  <h3 className="font-display text-xl font-bold sm:text-2xl text-white">
                    Need an offline copy? Download our Printable Product Catalogue
                  </h3>
                  <p className="text-sm text-white/80 leading-relaxed">
                    Download the complete official 4-page catalogue with all institutional uniforms, hospital wear, textiles, and facility specifications.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row shrink-0">
                  <a
                    href="/Brahmas_Garments_Catalog.pdf"
                    download="Brahmas_Garments_Catalog.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-md transition hover:brightness-95"
                  >
                    <Download className="h-4 w-4" /> Download PDF (870 KB)
                  </a>
                  <a
                    href="/Brahmas_Garments_Catalog.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
                  >
                    <FileText className="h-4 w-4" /> Open In Browser
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Manufacturing Capabilities Strip */}
        <section className="border-y border-border bg-surface py-12 md:py-16">
          <div className="container-page flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold uppercase tracking-widest text-accent">
                Erode Manufacturing Facility
              </span>
              <h2 className="font-display text-2xl font-bold text-primary sm:text-3xl">
                Why Institutions Source From Brahmas Garments
              </h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feat, i) => (
                <div
                  key={i}
                  className="flex flex-col gap-2 rounded-xl border border-border bg-card p-5 shadow-sm"
                >
                  <div className="grid h-9 w-9 place-items-center rounded-md bg-primary/10 text-primary">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-bold text-primary">{feat.title}</h3>
                  <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {feat.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Dedicated Category Quote Form */}
        <section
          id="quote-section"
          className="relative overflow-hidden bg-primary py-16 text-primary-foreground md:py-20"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          />
          <div className="container-page relative grid gap-10 md:grid-cols-2 md:items-start">
            <div className="flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-accent">
                Wholesale Lead Form
              </span>
              <h2 className="font-display text-3xl font-bold sm:text-4xl">
                Request a Quote for {categoryTitle}
              </h2>
              <p className="text-sm leading-relaxed text-white/85 sm:text-base">
                Get manufacturer direct pricing from our Erode production unit. Tell us your volume,
                stitching requirements, and target timeline.
              </p>

              <div className="flex flex-col gap-3 pt-2 text-sm text-white/90">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-accent" /> Sample fabric swatches provided on request
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-accent" /> Custom logo embroidery & branding
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-accent" /> Transparent wholesale tier pricing
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-4 sm:flex-row">
                <a
                  href={`tel:${PHONE_INTL}`}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
                >
                  <Phone className="h-4 w-4" /> Call {PHONE}
                </a>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp Us
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 text-foreground shadow-2xl md:p-8">
              {submitted ? (
                <div className="flex flex-col items-center py-10 text-center">
                  <div className="grid h-14 w-14 place-items-center rounded-full bg-accent/15 text-accent">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-primary">
                    Quote Request Received!
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                    Thank you! Your quote request has been sent to our institutional sales team. We will
                    contact you within 24 hours with tailored wholesale pricing.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 rounded-md bg-surface px-4 py-2 text-xs font-semibold text-primary transition hover:bg-surface-2"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
                  {errorMessage && (
                    <div className="rounded-md bg-destructive/10 p-3 text-xs font-medium text-destructive">
                      {errorMessage}
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-foreground">
                        Full Name <span className="text-destructive">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="Dr. / Mr. / Ms. Name"
                        className="h-10 rounded-md border border-input bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-foreground">
                        Organization / Hospital / School <span className="text-destructive">*</span>
                      </label>
                      <input
                        type="text"
                        name="organization"
                        required
                        placeholder="Institution Name"
                        className="h-10 rounded-md border border-input bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-foreground">
                        Phone Number <span className="text-destructive">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="e.g. 9876543210"
                        className="h-10 rounded-md border border-input bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-foreground">
                        Email Address <span className="text-destructive">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="name@institution.com"
                        className="h-10 rounded-md border border-input bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-foreground">
                        Selected Product / Category
                      </label>
                      <input
                        type="text"
                        name="product_category"
                        defaultValue={selectedItem || categoryTitle}
                        className="h-10 rounded-md border border-input bg-surface px-3 text-sm font-medium outline-none"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-foreground">
                        Approximate Quantity <span className="text-destructive">*</span>
                      </label>
                      <input
                        type="text"
                        name="quantity"
                        required
                        placeholder="e.g. 200 units"
                        className="h-10 rounded-md border border-input bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-foreground">
                      Requirement Details & Custom Sizing
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      placeholder="Specify sizes, fabric preferences, embroidery/logo needs, delivery location..."
                      className="rounded-md border border-input bg-white px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-md transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <span>Sending Quote Request...</span>
                    ) : (
                      <>
                        <span>Submit Quote Request</span> <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs text-muted-foreground">
                    Direct delivery from Erode manufacturing unit. 24-hour response guarantee.
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[oklch(0.20_0.03_260)] py-12 text-white/80">
        <div className="container-page grid gap-8 md:grid-cols-4">
          <div className="flex flex-col gap-4 md:col-span-2">
            <BrandLogo variant="light" size="lg" showSubtitle={false} />
            <p className="max-w-md text-sm text-white/70">
              Bulk manufacturer of institutional uniforms and hospital textiles. Custom sizing,
              wholesale rates, delivery across India — made in Erode, Tamil Nadu.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              All Categories
            </h4>
            <ul className="flex flex-col gap-2 text-sm">
              {ALL_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link to={cat.href} className="hover:text-accent">
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Contact Facility
            </h4>
            <ul className="flex flex-col gap-2 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 text-accent" /> {PHONE}
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 text-accent" /> info@brahmasgarments.com
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 text-accent" /> Erode, Tamil Nadu, India
              </li>
            </ul>
          </div>
        </div>

        <div className="container-page mt-10 border-t border-white/10 pt-6 text-xs text-white/50">
          © {new Date().getFullYear()} Brahmas Garments. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
