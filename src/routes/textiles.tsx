import { createFileRoute } from "@tanstack/react-router";
import { Package } from "lucide-react";
import {
  CategoryShowcaseLayout,
  type SampleItem,
} from "@/components/CategoryShowcaseLayout";

import hospitalBedsheetImg from "@/assets/catalog-hospital-bedsheet.jpg";
import blanketPillowCoverImg from "@/assets/catalog-blanket-pillow-cover.jpg";
import patientGownImg from "@/assets/textiles-patient-gown-portfolio.jpg";

export const Route = createFileRoute("/textiles")({
  head: () => ({
    meta: [
      {
        title:
          "Hospital Textiles & Supplies Catalogue — Brahmas Garments, Erode",
      },
      {
        name: "description",
        content:
          "Official catalogue of bulk hospital bedsheets with contrast border, thermal blankets and matching pillow covers, and patient gowns manufactured in Erode, Tamil Nadu.",
      },
    ],
  }),
  component: TextilesPage,
});

const SAMPLES: SampleItem[] = [
  {
    id: "tex-hospital-bedsheet",
    title: "Hospital Bedsheet",
    subtitle: "Crisp white with a contrast border",
    image: hospitalBedsheetImg,
    badge: "Official Catalogue",
    specs: [
      "Crisp white institutional sheeting with distinct pastel blue contrast border hem",
      "Reinforced four-side lock-stitch hem to prevent unravelling during heavy laundry cycles",
      "Manufactured in standard single bed (60x90 in), semi-fowler and custom ICU mattress sizes",
      "Bleach-tolerant reactive dyeing and minimal shrinkage after repeated autoclaves",
    ],
    fabric: "100% Pure Ring-Spun Cotton Percale (200-240 Thread Count), Institutional Grade",
  },
  {
    id: "tex-blanket-pillow-cover",
    title: "Blanket & Pillow Cover",
    subtitle: "Soft blanket with matching pillow cover",
    image: blanketPillowCoverImg,
    badge: "Patient Comfort",
    specs: [
      "Soft all-season thermal cellular waffle blanket paired with crisp hospital pillow cover",
      "Open breathable knit regulates patient temperature without excessive heavy weight",
      "Envelope flap closure on pillow cover for fast hygienic turnaround during bedding changes",
      "Snag-resistant weave engineered for rigorous commercial hospital laundry cycles",
    ],
    fabric: "100% Carded Pure Cotton Cellular Waffle (360 GSM) & High-Count Sheeting Cotton",
  },
  {
    id: "tex-patient-gown",
    title: "Hospital Patient Gown",
    subtitle: "Comfortable overlap back closure with tie cords",
    image: patientGownImg,
    badge: "Clinical Hygiene",
    specs: [
      "Comfortable overlap back closure with secure fabric ties",
      "Raglan wide sleeves for effortless IV access and blood pressure monitoring",
      "All stress seams reinforced with double-needle bar-tack stitching",
      "Fade-proof soothing pastel prints and solid institutional tints",
    ],
    fabric: "Lightweight Breathable Cotton-Poly Sheeting (140 GSM)",
  },
];

const FEATURES = [
  {
    title: "Direct Erode Weaving Mills",
    desc: "Sourced and woven in India's leading powerloom cluster for unbeatable bulk volume pricing.",
  },
  {
    title: "Chlorine Bleach Resistance",
    desc: "Engineered specifically to endure harsh institutional autoclaves and hypochlorite wash routines.",
  },
  {
    title: "Allied Thread & Raw Supplies",
    desc: "Direct supplier of Type 17.2 high-tenacity stitching threads and institutional haberdashery.",
  },
  {
    title: "Consistent Repeat Batches",
    desc: "Guaranteed fabric specs, shade continuity, and GSM consistency across monthly restocking orders.",
  },
];

function TextilesPage() {
  return (
    <CategoryShowcaseLayout
      categoryId="textiles"
      categoryTitle="Hospital Textiles & Supplies"
      eyebrow="Healthcare Linens & Supplies"
      description="Reliable institutional supply of hospital bed linens, pillow covers, thermal blankets, and patient gowns. Manufactured in Erode to satisfy the rigorous hygiene and laundry standards of premier hospitals."
      icon={Package}
      samples={SAMPLES}
      features={FEATURES}
    />
  );
}
