import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  CheckCircle2,
  Menu,
  X,
  Stethoscope,
  GraduationCap,
  Briefcase,
  Package,
  ShieldCheck,
  Ruler,
  Truck,
  IndianRupee,
  Building2,
  Factory,
  ArrowRight,
} from "lucide-react";

import heroImg from "@/assets/hero-uniforms.jpg";
import catMedical from "@/assets/cat-medical.jpg";
import catSchool from "@/assets/cat-school.jpg";
import catCorporate from "@/assets/cat-corporate.jpg";
import catTextiles from "@/assets/cat-textiles.jpg";
import factoryImg from "@/assets/factory.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Brahmas Garments — Bulk Institutional Uniforms & Textiles Manufacturer, Erode" },
      {
        name: "description",
        content:
          "India's trusted manufacturer of bulk hospital uniforms, school uniforms, corporate wear and hospital textiles. Custom sizing, wholesale rates, delivery across India from Erode, Tamil Nadu.",
      },
      { property: "og:title", content: "Brahmas Garments — Bulk Institutional Uniforms & Textiles" },
      {
        property: "og:description",
        content: "Custom-made uniforms for hospitals, schools and organizations. Wholesale rates. Made in Erode.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Brahmas Garments",
          description:
            "Manufacturer of bulk institutional uniforms and hospital textiles based in Erode, Tamil Nadu.",
          telephone: "+91-9865521313",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Erode",
            addressRegion: "Tamil Nadu",
            addressCountry: "IN",
          },
          areaServed: "IN",
        }),
      },
    ],
  }),
  component: Home,
});

const PHONE = "9865521313";
const PHONE_INTL = "+919865521313";
const WHATSAPP = "https://wa.me/919865521313";

const NAV = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#products" },
  { label: "About Us", href: "#about" },
  { label: "Why Us", href: "#why" },
  { label: "Who We Serve", href: "#serve" },
  { label: "Contact", href: "#contact" },
];

function Home() {
  return (
    <div id="home" className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <Products />
        <WhyUs />
        <WhoWeServe />
        <About />
        <QuoteForm />
        <Contact />
      </main>
      <Footer />
      <MobileCallBar />
    </div>
  );
}

/* ---------- Header ---------- */

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4 md:h-20">
        <a href="#home" className="flex items-center gap-2 shrink-0">
          <div className="grid h-9 w-9 place-items-center rounded-md bg-primary text-primary-foreground font-display font-bold">
            B
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-base font-bold text-primary md:text-lg">Brahmas Garments</span>
            <span className="hidden text-[11px] font-medium uppercase tracking-wider text-muted-foreground md:block">
              Institutional Uniforms · Erode
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`tel:${PHONE_INTL}`}
            className="flex items-center gap-2 text-sm font-semibold text-primary"
          >
            <Phone className="h-4 w-4" /> {PHONE}
          </a>
          <a
            href="#quote"
            className="rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground shadow-sm transition-colors hover:brightness-95"
          >
            Request a Quote
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-md border border-border lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-white lg:hidden">
          <div className="container-page flex flex-col py-3">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="py-2.5 text-sm font-medium text-foreground/80"
              >
                {n.label}
              </a>
            ))}
            <div className="mt-3 flex flex-col gap-2">
              <a
                href={`tel:${PHONE_INTL}`}
                className="flex items-center justify-center gap-2 rounded-md border border-primary px-4 py-2.5 text-sm font-semibold text-primary"
              >
                <Phone className="h-4 w-4" /> Call {PHONE}
              </a>
              <a
                href="#quote"
                onClick={() => setOpen(false)}
                className="rounded-md bg-accent px-4 py-2.5 text-center text-sm font-semibold text-accent-foreground"
              >
                Request a Quote
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------- Hero ---------- */

function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="container-page relative grid gap-10 py-14 md:grid-cols-2 md:items-center md:py-20 lg:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
            <MapPin className="h-3.5 w-3.5" /> Made in Erode, Tamil Nadu
          </span>
          <h1 className="mt-5 font-display text-3xl font-bold leading-[1.1] sm:text-4xl md:text-5xl lg:text-[3.25rem]">
            India's Trusted Partner for Bulk Institutional Uniforms & Textiles.
          </h1>
          <p className="mt-5 max-w-xl text-base text-white/85 md:text-lg">
            Custom-made, high-quality garments for Hospitals, Schools and Organizations —
            manufactured at scale with reliable delivery across India.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#quote"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-lg shadow-black/10 transition hover:brightness-95"
            >
              Get a Free Quote <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={`tel:${PHONE_INTL}`}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              <Phone className="h-4 w-4" /> Call {PHONE}
            </a>
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-3 text-sm text-white/90 sm:grid-cols-3">
            {["Bulk Orders Welcome", "Custom Sizing", "Wholesale Rates"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-accent" /> {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-2xl bg-accent/25 blur-2xl" />
          <img
            src={heroImg}
            alt="Range of professionally stitched hospital, school and corporate uniforms manufactured by Brahmas Garments"
            width={1600}
            height={1100}
            className="relative w-full rounded-xl border border-white/10 shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}

/* ---------- Trust strip ---------- */

function TrustStrip() {
  const items = [
    { icon: Package, label: "Bulk Orders Welcome" },
    { icon: Ruler, label: "Custom Sizing Available" },
    { icon: IndianRupee, label: "Wholesale Rates" },
    { icon: MapPin, label: "Made in Erode, India" },
  ];
  return (
    <section className="border-b border-border bg-surface">
      <div className="container-page grid grid-cols-2 gap-6 py-6 md:grid-cols-4 md:py-8">
        {items.map((it) => (
          <div key={it.label} className="flex items-center gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
              <it.icon className="h-5 w-5" />
            </div>
            <span className="text-sm font-semibold text-foreground">{it.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Products ---------- */

const PRODUCTS = [
  {
    icon: Stethoscope,
    title: "Hospital & Medical Uniforms",
    img: catMedical,
    items: [
      "Nurse dresses — custom sizing, multiple colors & fabrics",
      "Doctor coats — classic white, professional fit",
      "Hospital support staff uniforms & scrubs",
      "Court staff uniforms",
    ],
    tag: "Custom sizing · Durable institutional fabrics",
  },
  {
    icon: GraduationCap,
    title: "School Uniforms",
    img: catSchool,
    items: [
      "Full school uniform sets tailored to school designs",
      "Accurate bulk sizing across age groups",
      "Colorfast, wash-durable fabrics",
      "On-time academic-year delivery",
    ],
    tag: "Bulk stitching · School-specific colors",
  },
  {
    icon: Briefcase,
    title: "Group Dresses & Corporate Wear",
    img: catCorporate,
    items: [
      "Uniform sets for organizations & events",
      "Team color matching & custom branding",
      "Formal shirts, blazers and polos in bulk",
      "Consistent finish across every unit",
    ],
    tag: "Custom design · Bulk quantities",
  },
  {
    icon: Package,
    title: "Hospital Textiles & Supplies",
    img: catTextiles,
    items: [
      "Blankets in institutional sizes",
      "Pillow covers — standard hospital sizes",
      "Thread & allied supplies (Type 17.2)",
      "Reliable repeat supply for facilities",
    ],
    tag: "Institutional grade · Wholesale supply",
  },
];

function Products() {
  return (
    <section id="products" className="py-16 md:py-24">
      <div className="container-page">
        <SectionHeader
          eyebrow="Products & Services"
          title="Manufactured for institutions, at scale"
          subtitle="Custom-stitched uniforms and textiles for hospitals, schools, corporate teams and hospitality — priced only on request via wholesale quote."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {PRODUCTS.map((p) => (
            <article
              key={p.title}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition hover:shadow-md"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  width={900}
                  height={700}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-md bg-primary text-primary-foreground shadow-md">
                  <p.icon className="h-5 w-5" />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold text-primary">{p.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {p.items.map((li) => (
                    <li key={li} className="flex gap-2.5 text-sm text-foreground/85">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{li}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-border pt-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {p.tag}
                </p>
                <a
                  href="#quote"
                  className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark"
                >
                  Request quote for this category <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Why Us ---------- */

const WHY = [
  { icon: Package, title: "Bulk Order Capability", text: "Equipped to handle large-volume institutional orders without compromising on consistency." },
  { icon: Ruler, title: "Custom Sizing Available", text: "Precision size grading for every uniform — ensuring a perfect fit across all personnel." },
  { icon: Truck, title: "Reliable, On-Time Delivery", text: "Structured production schedules and dispatch across India, aligned with your rollout." },
  { icon: IndianRupee, title: "Competitive Wholesale Pricing", text: "Direct-from-manufacturer wholesale rates, quoted transparently to your requirement." },
  { icon: ShieldCheck, title: "Trusted by Institutions", text: "Preferred partner for hospitals, schools and corporate clients across the country." },
  { icon: Factory, title: "Based in Erode, Tamil Nadu", text: "Manufactured in India's premier textile hub — quality fabrics, sourced and stitched in-house." },
];

function WhyUs() {
  return (
    <section id="why" className="bg-surface py-16 md:py-24">
      <div className="container-page">
        <SectionHeader
          eyebrow="Why Choose Us"
          title="Built for institutional buyers"
          subtitle="Reliability, scale and consistency — the three things that matter most when uniforming a hospital, a school or a corporate team."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w) => (
            <div key={w.title} className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <div className="grid h-11 w-11 place-items-center rounded-md bg-primary text-primary-foreground">
                <w.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-primary">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Who We Serve ---------- */

const SERVE = [
  { icon: Stethoscope, title: "Hospitals & Medical Centers", text: "Nurse, doctor and support-staff uniforms, plus blankets and pillow covers." },
  { icon: GraduationCap, title: "Schools & Educational Institutions", text: "Full school uniform sets tailored to institution designs and colors." },
  { icon: Building2, title: "Corporate Offices & Businesses", text: "Team wear, formal shirts and branded uniform programs." },
  { icon: ShieldCheck, title: "Security Agencies", text: "Durable, professional institutional uniforms for on-duty personnel." },
  { icon: Briefcase, title: "Hotels & Hostels", text: "Staff uniforms, linens and textiles for hospitality operations." },
];

function WhoWeServe() {
  return (
    <section id="serve" className="py-16 md:py-24">
      <div className="container-page">
        <SectionHeader
          eyebrow="Who We Serve"
          title="Institutional clients across India"
          subtitle="From single-hospital orders to multi-branch school networks and corporate rollouts."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SERVE.map((s) => (
            <div
              key={s.title}
              className="flex gap-4 rounded-xl border border-border bg-card p-5"
            >
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-accent/15 text-accent">
                <s.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-base font-bold text-primary">{s.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- About ---------- */

function About() {
  return (
    <section id="about" className="bg-surface py-16 md:py-24">
      <div className="container-page grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <img
            src={factoryImg}
            alt="Brahmas Garments manufacturing floor in Erode, Tamil Nadu"
            loading="lazy"
            width={1400}
            height={900}
            className="w-full rounded-xl border border-border shadow-md"
          />
        </div>
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">About Us</span>
          <h2 className="mt-3 font-display text-3xl font-bold text-primary md:text-4xl">
            Manufactured in Erode. Trusted across India.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-foreground/80">
            Brahmas Garments is an institutional uniform and textile manufacturer based in Erode,
            Tamil Nadu — India's premier textile hub. We specialise in bulk stitching of hospital
            uniforms, school uniforms, corporate wear and hospital textiles for organizations that
            need consistent quality at scale.
          </p>
          <p className="mt-3 text-base leading-relaxed text-foreground/80">
            Every order is produced to your specifications — from fabric selection and colorfast
            dyeing to precision size grading and quality-checked stitching — and dispatched on
            schedule, anywhere in India.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-4">
            {[
              { k: "10,000+", v: "Units stitched monthly" },
              { k: "Pan-India", v: "Delivery network" },
              { k: "Erode", v: "In-house manufacturing" },
            ].map((s) => (
              <div key={s.v} className="rounded-lg border border-border bg-card p-4">
                <div className="font-display text-lg font-bold text-primary">{s.k}</div>
                <div className="mt-1 text-xs text-muted-foreground">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Quote Form ---------- */

function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="quote" className="relative overflow-hidden bg-primary py-16 text-primary-foreground md:py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="container-page relative grid gap-10 md:grid-cols-2 md:items-start">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">Bulk Enquiry</span>
          <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
            Request a Wholesale Quote
          </h2>
          <p className="mt-4 max-w-md text-white/85">
            Share your requirement — product category, approximate quantity and timeline — and our
            team will get back with wholesale pricing and options within 24 hours.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-white/90">
            {[
              "Response within 24 hours",
              "Custom sizing and fabric options",
              "Direct manufacturer wholesale rates",
            ].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-accent" /> {t}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={`tel:${PHONE_INTL}`}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
            >
              <Phone className="h-4 w-4" /> {PHONE}
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 text-foreground shadow-2xl md:p-8">
          {submitted ? (
            <div className="flex flex-col items-center py-10 text-center">
              <div className="grid h-14 w-14 place-items-center rounded-full bg-accent/15 text-accent">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-primary">Thank you!</h3>
              <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                We've received your enquiry and will respond within 24 hours with wholesale pricing.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Full Name" name="name" required />
                <Field label="Company / Organization" name="company" required />
                <Field label="Phone" name="phone" type="tel" required />
                <Field label="Email" name="email" type="email" required />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <label className="text-sm font-semibold text-foreground">
                    Interested Product <span className="text-destructive">*</span>
                  </label>
                  <select
                    name="product"
                    required
                    className="h-11 rounded-md border border-input bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    defaultValue=""
                  >
                    <option value="" disabled>Select category</option>
                    <option>Medical / Hospital Uniforms</option>
                    <option>School Uniforms</option>
                    <option>Corporate / Group Wear</option>
                    <option>Hospital Textiles & Supplies</option>
                    <option>Multiple Categories</option>
                  </select>
                </div>
                <Field label="Approximate Quantity" name="quantity" placeholder="e.g. 500 units" required />
              </div>

              <div className="grid gap-1.5">
                <label className="text-sm font-semibold text-foreground">Message</label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell us about your requirement — sizes, fabrics, timeline, delivery location…"
                  className="rounded-md border border-input bg-white px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-md hover:brightness-95"
              >
                Submit Quote Request <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-center text-xs text-muted-foreground">
                We respond to all inquiries within 24 hours.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div className="grid gap-1.5">
      <label className="text-sm font-semibold text-foreground">
        {label} {required && <span className="text-destructive">*</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="h-11 rounded-md border border-input bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}

/* ---------- Contact ---------- */

function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="container-page">
        <SectionHeader
          eyebrow="Contact"
          title="Get in touch with our team"
          subtitle="Speak with us directly for bulk orders, custom requirements or product samples."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <ContactCard
            icon={Phone}
            title="Call Us"
            lines={[PHONE, "Mon – Sat, 9am – 7pm"]}
            action={{ label: "Call Now", href: `tel:${PHONE_INTL}` }}
          />
          <ContactCard
            icon={MessageCircle}
            title="WhatsApp"
            lines={["Quick response for enquiries", "Send product requirements"]}
            action={{ label: "Chat on WhatsApp", href: WHATSAPP, external: true }}
          />
          <ContactCard
            icon={Mail}
            title="Email"
            lines={["info@brahmasgarments.com", "For detailed RFQs & tenders"]}
            action={{ label: "Send Email", href: "mailto:info@brahmasgarments.com" }}
          />
        </div>

        <div className="mt-10 grid gap-6 overflow-hidden rounded-xl border border-border md:grid-cols-2">
          <div className="bg-surface p-6 md:p-8">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 text-primary" />
              <div>
                <h3 className="font-display text-lg font-bold text-primary">Visit Our Facility</h3>
                <p className="mt-2 text-sm text-foreground/80">
                  Brahmas Garments<br />
                  Erode, Tamil Nadu, India
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={`tel:${PHONE_INTL}`}
                    className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-dark"
                  >
                    <Phone className="h-4 w-4" /> Call {PHONE}
                  </a>
                  <a
                    href="#quote"
                    className="inline-flex items-center gap-2 rounded-md border border-border bg-white px-4 py-2.5 text-sm font-semibold text-primary hover:bg-surface"
                  >
                    Request Quote
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="min-h-[280px] bg-surface-2">
            <iframe
              title="Brahmas Garments location"
              src="https://www.google.com/maps?q=Erode,Tamil+Nadu,India&output=embed"
              className="h-full min-h-[280px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  icon: Icon,
  title,
  lines,
  action,
}: {
  icon: typeof Phone;
  title: string;
  lines: string[];
  action: { label: string; href: string; external?: boolean };
}) {
  return (
    <div className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-sm">
      <div className="grid h-11 w-11 place-items-center rounded-md bg-primary text-primary-foreground">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-4 font-display text-lg font-bold text-primary">{title}</h3>
      <div className="mt-2 space-y-0.5 text-sm text-muted-foreground">
        {lines.map((l) => (
          <p key={l}>{l}</p>
        ))}
      </div>
      <a
        href={action.href}
        target={action.external ? "_blank" : undefined}
        rel={action.external ? "noreferrer" : undefined}
        className="mt-4 inline-flex w-fit items-center gap-2 text-sm font-semibold text-accent hover:brightness-90"
      >
        {action.label} <ArrowRight className="h-4 w-4" />
      </a>
    </div>
  );
}

/* ---------- Footer ---------- */

function Footer() {
  return (
    <footer className="bg-[oklch(0.20_0.03_260)] py-12 text-white/80">
      <div className="container-page grid gap-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-md bg-accent font-display font-bold text-accent-foreground">
              B
            </div>
            <span className="font-display text-lg font-bold text-white">Brahmas Garments</span>
          </div>
          <p className="mt-4 max-w-md text-sm text-white/70">
            Bulk manufacturer of institutional uniforms and hospital textiles. Custom sizing,
            wholesale rates, delivery across India — made in Erode, Tamil Nadu.
          </p>
        </div>
        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
            Quick Links
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:text-accent">{n.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
            Contact
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li className="flex items-start gap-2"><Phone className="mt-0.5 h-4 w-4 text-accent" /> {PHONE}</li>
            <li className="flex items-start gap-2"><Mail className="mt-0.5 h-4 w-4 text-accent" /> info@brahmasgarments.com</li>
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 text-accent" /> Erode, Tamil Nadu, India</li>
          </ul>
        </div>
      </div>
      <div className="container-page mt-10 border-t border-white/10 pt-6 text-xs text-white/50">
        © {new Date().getFullYear()} Brahmas Garments. All rights reserved.
      </div>
    </footer>
  );
}

/* ---------- Sticky mobile call bar ---------- */

function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-border bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.06)] md:hidden">
      <a
        href={`tel:${PHONE_INTL}`}
        className="flex items-center justify-center gap-2 py-3.5 text-sm font-semibold text-primary"
      >
        <Phone className="h-4 w-4" /> Call
      </a>
      <a
        href={WHATSAPP}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center gap-2 bg-accent py-3.5 text-sm font-semibold text-accent-foreground"
      >
        <MessageCircle className="h-4 w-4" /> WhatsApp
      </a>
    </div>
  );
}

/* ---------- Shared ---------- */

function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="max-w-2xl">
      <span className="text-xs font-semibold uppercase tracking-widest text-accent">{eyebrow}</span>
      <h2 className="mt-3 font-display text-3xl font-bold text-primary md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 text-base text-muted-foreground md:text-lg">{subtitle}</p>}
    </div>
  );
}
