import { createFileRoute } from "@tanstack/react-router";
import { Stethoscope } from "lucide-react";
import {
  CategoryShowcaseLayout,
  type SampleItem,
} from "@/components/CategoryShowcaseLayout";

import nurseDressImg from "@/assets/catalog-nurse-dress.jpg";
import doctorCoatImg from "@/assets/catalog-doctor-coat.jpg";
import staffCoatImg from "@/assets/catalog-staff-coat.jpg";
import chudidarSetImg from "@/assets/catalog-chudidar-set.jpg";

export const Route = createFileRoute("/medical")({
  head: () => ({
    meta: [
      {
        title:
          "Hospital & Medical Uniforms Catalogue — Brahmas Garments, Erode",
      },
      {
        name: "description",
        content:
          "Official catalogue of nurse dresses, doctor coats, clinic staff coats, and chudidar sets manufactured in bulk for hospitals by Brahmas Garments, Erode.",
      },
    ],
  }),
  component: MedicalPage,
});

const SAMPLES: SampleItem[] = [
  {
    id: "med-nurse-dress",
    title: "Nurse Dress",
    subtitle: "Belted waist, contrast piping and practical pockets",
    image: nurseDressImg,
    badge: "Official Catalogue",
    specs: [
      "Belted waist with elegant contrast light-blue piping on collar, placket and cuffs",
      "Concealed front zip/button closure for neat appearance and quick donning",
      "Spacious practical side pockets designed for daily nursing instruments",
      "Tested for high-temperature hospital laundry, autoclave, and chlorine wash",
    ],
    fabric: "Hospital-Grade Poly-Cotton Twill (65/35), 190 GSM with soft anti-wrinkle finish",
  },
  {
    id: "med-doctor-coat",
    title: "Doctor Coat",
    subtitle: "Full sleeve, notch collar and three pockets",
    image: doctorCoatImg,
    badge: "Bestseller",
    specs: [
      "Full sleeve tailored silhouette with sharp formal notch collar",
      "Three reinforced pockets: one chest pen/badge pocket, two deep lower hip pockets",
      "Back mobility vent for comfortable sitting during consultations and rounds",
      "Stain-resistant fabric finish, bleach-safe and industrial hospital laundry tested",
    ],
    fabric: "High-grade Polyester-Cotton Blend (65/35), 210 GSM with wrinkle-free weave",
  },
  {
    id: "med-staff-coat",
    title: "Staff Coat",
    subtitle: "Short sleeve, button front, two patch pockets",
    image: staffCoatImg,
    badge: "Clinic & Lab",
    specs: [
      "Short sleeve cut tailored for clinic attendants, lab technicians and pharmacy staff",
      "Reinforced front placket with durable heat-resistant institutional buttons",
      "Two spacious lower patch pockets for pads, pens and medical devices",
      "Breathable, lightweight construction for active full-day hospital shifts",
    ],
    fabric: "Lightweight Breathable Cotton-Poly Blend (180 GSM), pastel clinical blue tint",
  },
  {
    id: "med-chudidar-set",
    title: "Chudidar Set",
    subtitle: "Kurta, churidar and dupatta in a matching shade",
    image: chudidarSetImg,
    badge: "Staff Uniform",
    specs: [
      "Complete 3-piece institutional set: straight-cut kurta, fitted churidar, and matching dupatta",
      "Calf-length kurta with comfortable side slits and neat neck piping",
      "Pleated churidar with flexible adjustable waist for all-day mobility",
      "Available in institutional colors: Teal Blue, Deep Navy, Medical Green, and Maroon",
    ],
    fabric: "High-Durability Cotton-Rich Blend with reactive color-locking dye technology",
  },
];

const FEATURES = [
  {
    title: "Anti-Microbial & Fluid Resistant",
    desc: "Optional specialized fabric finishes for operation theaters, ICUs, and sterile clinical environments.",
  },
  {
    title: "Hospital Wash Durability",
    desc: "Colors stay vibrant and seams stay intact through repeated high-temperature industrial laundry cycles.",
  },
  {
    title: "Precision Sizing Matrix",
    desc: "Standardized size grading ensures consistent fit across 50 to 5,000+ staff members.",
  },
  {
    title: "Direct Erode Manufacturer",
    desc: "Wholesale pricing directly from our textile production hub without intermediary margins.",
  },
];

function MedicalPage() {
  return (
    <CategoryShowcaseLayout
      categoryId="medical"
      categoryTitle="Hospital & Medical Uniforms"
      eyebrow="Medical & Healthcare Apparel"
      description="Manufactured with surgical precision in Erode. We produce high-durability doctor aprons, nurse dresses, ICU/OT scrubs, and hospital support staff uniforms for multi-speciality healthcare facilities across India."
      icon={Stethoscope}
      samples={SAMPLES}
      features={FEATURES}
    />
  );
}
