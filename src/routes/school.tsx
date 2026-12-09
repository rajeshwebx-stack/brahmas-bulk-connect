import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap } from "lucide-react";
import {
  CategoryShowcaseLayout,
  type SampleItem,
} from "@/components/CategoryShowcaseLayout";

import boysUniformImg from "@/assets/school-boys-portfolio.jpg";
import girlsPinaforeImg from "@/assets/school-girls-portfolio.jpg";
import sportsKitImg from "@/assets/school-sports-portfolio.jpg";

export const Route = createFileRoute("/school")({
  head: () => ({
    meta: [
      {
        title: "School Uniforms Stitched Samples — Brahmas Garments, Erode",
      },
      {
        name: "description",
        content:
          "High-durability school uniform sets, pleated pinafores, ties, belts, and sports tracksuits manufactured for educational institutions across India.",
      },
    ],
  }),
  component: SchoolPage,
});

const SAMPLES: SampleItem[] = [
  {
    id: "school-boys-classic",
    title: "Boys Formal Uniform Set",
    subtitle: "Shirt, Shorts / Trousers, Tie & Belt",
    image: boysUniformImg,
    badge: "Most Popular",
    specs: [
      "Crisp collar with stay-flat interlining and school crest pocket",
      "Reinforced knee/crotch area on trousers and shorts for rough daily wear",
      "Adjustable inner elastic waistband for growing students",
      "Custom patterned school ties with jacquard or printed logos",
    ],
    fabric: "High-twist Poly-Viscose / Oxford Weave with anti-pilling treatment",
  },
  {
    id: "school-girls-pinafore",
    title: "Girls Pleated Pinafore Dress Set",
    subtitle: "Pinafore / Skirt with Collared Blouse",
    image: girlsPinaforeImg,
    badge: "Permanent Pleats",
    specs: [
      "Permanent heat-set knife or box pleating that stays sharp after washing",
      "Side concealed zip closure and reinforced buttons",
      "Inner comfort lining preventing transparency and skin irritation",
      "Full range of sizes tailored for kindergarten to high-school grades",
    ],
    fabric: "Colorfast Poly-Viscose Suiting / Shirting blend (non-fading dyes)",
  },
  {
    id: "school-sports-pe",
    title: "House Sports & PE Tracksuit Kit",
    subtitle: "Athletic Polo & Track Pant Set",
    image: sportsKitImg,
    badge: "House Colors",
    specs: [
      "Moisture-wicking breathable dry-fit mesh panels for sports activity",
      "Elasticated track pant with drawcord and secure zippered pockets",
      "Vibrant house color matching (Red, Blue, Green, Yellow, etc.)",
      "Reflective piping and high-density screen printed school emblems",
    ],
    fabric: "Micro-Polyester Dry-Fit / Honeycomb Pique with sweat management",
  },
];

const FEATURES = [
  {
    title: "Colorfast Dye Guarantee",
    desc: "Yarn-dyed and reactive-dyed fabrics that withstand over 100+ intense domestic washes without fading.",
  },
  {
    title: "On-Time Academic Rollout",
    desc: "Strictly aligned with academic calendar deadlines for smooth start-of-term student deliveries.",
  },
  {
    title: "Age-Group Size Grading",
    desc: "Comprehensive size curves graded specifically for primary, middle, and senior school body shapes.",
  },
  {
    title: "Total Uniform Package",
    desc: "Complete sets including shirts, bottoms, ties, belts, socks, and sports house kits under one roof.",
  },
];

function SchoolPage() {
  return (
    <CategoryShowcaseLayout
      categoryId="school"
      categoryTitle="School Uniforms & Academic Wear"
      eyebrow="Educational Institutions"
      description="Tailoring smart, durable school uniform sets for schools, colleges, and educational groups across India. Engineered for maximum comfort, sharp appearance, and year-round durability."
      icon={GraduationCap}
      samples={SAMPLES}
      features={FEATURES}
    />
  );
}
