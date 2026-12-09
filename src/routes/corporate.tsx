import { createFileRoute } from "@tanstack/react-router";
import { Briefcase } from "lucide-react";
import {
  CategoryShowcaseLayout,
  type SampleItem,
} from "@/components/CategoryShowcaseLayout";

import ladiesPantShirtImg from "@/assets/catalog-ladies-pant-shirt.jpg";
import gentsPantShirtImg from "@/assets/catalog-gents-pant-shirt.jpg";
import securityUniformImg from "@/assets/catalog-security-uniform.jpg";
import safariSetImg from "@/assets/catalog-safari-set.jpg";

export const Route = createFileRoute("/corporate")({
  head: () => ({
    meta: [
      {
        title: "Staff, Office & Security Wear Catalogue — Brahmas Garments, Erode",
      },
      {
        name: "description",
        content:
          "Official catalogue of ladies pant shirts, gents formal pant shirts, security uniforms, and safari sets manufactured in bulk by Brahmas Garments, Erode.",
      },
    ],
  }),
  component: CorporatePage,
});

const SAMPLES: SampleItem[] = [
  {
    id: "corp-ladies-pant-shirt",
    title: "Ladies Pant Shirt",
    subtitle: "Tailored short sleeve shirt with matching trousers",
    image: ladiesPantShirtImg,
    badge: "Office & Admin",
    specs: [
      "Tailored short-sleeve shirt with neat pointed collar and front placket",
      "Reinforced chest pocket and structured side seam shaping for a professional look",
      "Matching flat-front formal trousers with deep pockets and durable waistband",
      "Wrinkle-resistant fabric blend designed for comfortable 8-to-10 hour workdays",
    ],
    fabric: "Premium Poly-Cotton Shirting (160 GSM) & Poly-Viscose Formal Suiting (240 GSM)",
  },
  {
    id: "corp-gents-pant-shirt",
    title: "Gents Pant Shirt",
    subtitle: "Full sleeve shirt with formal trousers",
    image: gentsPantShirtImg,
    badge: "Corporate Formal",
    specs: [
      "Full sleeve executive shirt with stiffened fused collar and double-button cuffs",
      "Chest pocket with neat pen division and reinforced bar-tack stitching",
      "Tailored navy formal trousers with reinforced belt loops and secure zip closure",
      "Vibrant colorfast reactive dye that maintains crisp appearance across washes",
    ],
    fabric: "Fine Cotton-Poly Executive Shirting & High-Twist Poly-Viscose Suiting (250 GSM)",
  },
  {
    id: "corp-security-uniform",
    title: "Security Uniform",
    subtitle: "Epaulettes, flap pockets and cargo trousers",
    image: securityUniformImg,
    badge: "Security & Guard",
    specs: [
      "Shoulder epaulettes with button anchor for institutional badge or lanyard slides",
      "Twin pleated chest pockets with reinforced button-down flap closures",
      "Computerized institutional security embroidery patch on left sleeve",
      "Heavy-duty utility cargo trousers with reinforced stress points and side pockets",
    ],
    fabric: "High-Tensile Poly-Cotton Drill (240 GSM), tear-resistant and fade-proof",
  },
  {
    id: "corp-safari-set",
    title: "Safari Set",
    subtitle: "Four-pocket jacket with belt and matching trousers",
    image: safariSetImg,
    badge: "Executive & Protocol",
    specs: [
      "Classic short-sleeve safari jacket with spread collar and tailored waist belt",
      "Four roomy bellows front pockets with scalloped button-down flaps",
      "Back mobility pleats ensuring ease of movement for supervisors and officers",
      "Matching formal trousers tailored for high durability and sharp formal drape",
    ],
    fabric: "Heavyweight Khaki/Beige Poly-Viscose Suiting (260 GSM), easy-care finish",
  },
];

const FEATURES = [
  {
    title: "Corporate Brand Consistency",
    desc: "Pantone-exact color matching to maintain strict brand identity across all business locations.",
  },
  {
    title: "Executive Cut & Fit",
    desc: "Modern slim and regular silhouettes designed to elevate your company's professional image.",
  },
  {
    title: "Computerized Embroidery",
    desc: "Ultra-sharp embroidery machinery capable of rendering intricate corporate logos flawlessly.",
  },
  {
    title: "Multi-Location Dispatch",
    desc: "Individually packed and size-tagged orders ready for direct distribution to regional offices.",
  },
];

function CorporatePage() {
  return (
    <CategoryShowcaseLayout
      categoryId="corporate"
      categoryTitle="Group Dresses & Corporate Wear"
      eyebrow="Corporate & Enterprise Uniforms"
      description="Outfit your executive teams, customer-facing staff, and field personnel with sharp, consistent corporate apparel. Tailored in bulk from Erode's best shirting and suiting mills."
      icon={Briefcase}
      samples={SAMPLES}
      features={FEATURES}
    />
  );
}
