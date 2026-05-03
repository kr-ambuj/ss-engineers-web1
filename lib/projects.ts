export type Sector =
  | "data-center"
  | "workplace"
  | "industrial"
  | "residential"
  | "sports"
  | "retail"
  | "mep"
  | "facade";

export type Project = {
  slug: string;
  client: string;
  site: string;
  location: string;
  area?: string;
  scope: string;
  year: string;
  sectors: Sector[];
  featured: boolean;
  status?: "completed" | "ongoing";
  projectCost?: string;
  /** Primary photo — extracted from company profile PDF (`public/images/brochure/`) */
  imageSrc: string;
  imageAlt: string;
  /** Additional brochure photos for the case-study gallery */
  gallerySrcs?: string[];
};

/** Embedded PDF asset prefix (run `python scripts/extract_brochure_images.py` after replacing the PDF path). */
const B = (name: string) => `/images/brochure/${name}`;

export const sectorLabels: Record<Sector, string> = {
  "data-center": "Data Center",
  workplace: "Workplace",
  industrial: "Industrial / Warehouse",
  residential: "Residential",
  sports: "Sports",
  retail: "Retail / Showroom",
  mep: "MEP & Electrical",
  facade: "Façade",
};

export const projects: Project[] = [
  {
    slug: "blue-star-atrium-site-office",
    client: "Blue Star Limited",
    site: "Atrium Place, Udyog Vihar",
    location: "Gurugram, Haryana",
    area: "1,800 sq.ft.",
    scope:
      "Design and build of a compact corporate site office — coordinated interiors, services routing, and rapid mobilisation for programme-critical teams.",
    year: "2024",
    sectors: ["workplace"],
    featured: false,
    imageSrc: B("page-06-img-01.jpeg"),
    imageAlt: "Blue Star site office at Atrium Place, Udyog Vihar",
    gallerySrcs: [B("page-06-img-02.jpeg"), B("page-06-img-03.png")],
  },
  {
    slug: "icai-bhavan-electrical",
    client: "Dee Vee Projects Limited",
    site: "ICAI Bhavan C1, Sector 1",
    location: "Noida, Uttar Pradesh",
    area: "80,000 sq.ft.",
    scope:
      "Design, supply, installation, testing and commissioning of internal and external electrical works across large-format institutional infrastructure.",
    year: "2023",
    sectors: ["mep"],
    featured: true,
    imageSrc: B("page-08-img-02.jpeg"),
    imageAlt: "ICAI Bhavan Noida — electrical and external works",
    gallerySrcs: [B("page-08-img-01.jpeg"), B("page-08-img-03.jpeg")],
  },
  {
    slug: "modelama-okhla-commercial",
    client: "Modelama Export",
    site: "Commercial Building, Okhla Industrial Area Phase-1 (B-57, Pocket-1)",
    location: "New Delhi",
    area: "21,000 sq.ft.",
    scope:
      "Comprehensive internal and external electrical works for a commercial development — from distribution to final testing and commissioning.",
    year: "2023",
    sectors: ["retail", "mep"],
    featured: false,
    imageSrc: B("page-09-img-01.jpeg"),
    imageAlt: "Modelama Export — Okhla commercial development",
    gallerySrcs: [B("page-09-img-02.jpeg"), B("page-09-img-03.jpeg")],
  },
  {
    slug: "trend-setters-udyog-vihar",
    client: "Trend Setters International",
    site: "Factory Building, Udyog Vihar, Plot No 123, Phase-1",
    location: "Gurugram, Haryana",
    area: "18,000 sq.ft.",
    scope:
      "Design, supply, installation, testing and commissioning of internal and external electrical works, including LV and fire-alarm system works.",
    year: "2022",
    sectors: ["industrial", "mep"],
    featured: false,
    imageSrc: B("page-10-img-01.jpeg"),
    imageAlt: "Trend Setters International — Udyog Vihar factory",
    gallerySrcs: [B("page-10-img-02.jpeg")],
  },
  {
    slug: "ab-mauri-pilibhit",
    client: "Blue Star Limited",
    site: "AB Mauri India Pvt Ltd",
    location: "Pilibhit, Uttar Pradesh",
    area: "40,000 sq.ft.",
    scope:
      "Store and office setup across a large footprint — coordinated civil and interior interfaces for cold-chain adjacent operations.",
    year: "2023",
    sectors: ["industrial", "workplace"],
    featured: false,
    imageSrc: B("page-11-img-00.jpeg"),
    imageAlt: "Blue Star — AB Mauri Pilibhit store and office setup",
  },
  {
    slug: "pramod-singh-residential-bhagalpur",
    client: "Pramod Singh",
    site: "Residential Building",
    location: "Bhagalpur, Bihar",
    area: "4,000 sq.ft.",
    scope:
      "Design and build of a premium residential project — planning, execution, and finishes tuned for long-term comfort.",
    year: "2022",
    sectors: ["residential"],
    featured: false,
    imageSrc: B("page-12-img-00.jpeg"),
    imageAlt: "Residential design and build — Bhagalpur",
  },
  {
    slug: "gypsum-structure-warehouse-facade",
    client: "Gypsum Structure India Pvt Ltd",
    site: "Deepanshu Suneer Warehouse, Touru",
    location: "Haryana",
    area: "—",
    scope: "Specialised façade execution for a logistics warehouse — detailing, interfaces, and installation sequencing.",
    year: "2023",
    sectors: ["facade", "industrial"],
    featured: false,
    imageSrc: B("page-13-img-01.jpeg"),
    imageAlt: "Gypsum Structure India — warehouse façade works",
  },
  {
    slug: "maruti-suzuki-site-store",
    client: "Blue Star Limited",
    site: "Maruti Suzuki Manufacturing Plant",
    location: "India",
    area: "10,000 sq.ft.",
    scope:
      "Site store fabrication and office container execution within an active manufacturing environment — safety-led sequencing and tight coordination.",
    year: "2023",
    sectors: ["industrial", "workplace"],
    featured: true,
    imageSrc: B("page-14-img-01.jpeg"),
    imageAlt: "Maruti Suzuki manufacturing plant — site store and office container",
    gallerySrcs: [B("page-14-img-02.jpeg")],
  },
  {
    slug: "tata-semiconductor-tsat-guwahati",
    client: "Blue Star Limited",
    site: "TSAT — Tata Semiconductor Plant",
    location: "Morigaon, Guwahati, Assam",
    area: "40,000 sq.ft.",
    scope:
      "Store, fabrication yard, equipment foundations, and office area development — programme-critical execution inside a greenfield industrial campus.",
    year: "2025",
    sectors: ["industrial"],
    featured: true,
    status: "ongoing",
    projectCost: "₹2.01 Cr",
    imageSrc: B("page-15-img-02.jpeg"),
    imageAlt: "Tata Semiconductor TSAT — civil and yard works, Guwahati",
  },
  {
    slug: "mvcc-silicon-city-noida",
    client: "MVCC",
    site: "Silicon City",
    location: "Sector 76, Noida, Uttar Pradesh",
    area: "—",
    scope:
      "Hydro pneumatic system installation and LT panel execution — tightly coordinated MEP delivery for high-rise infrastructure.",
    year: "2023",
    sectors: ["mep"],
    featured: false,
    imageSrc: B("page-16-img-02.jpeg"),
    imageAlt: "MVCC Silicon City — hydro pneumatic and LT panels",
  },
  {
    slug: "mercedes-benz-showroom-gurugram",
    client: "Global Star (Mercedes Benz)",
    site: "Mercedes Benz Showroom & Workshop",
    location: "88, Phase 1, Udyog Vihar, Gurugram",
    area: "80,000 sq.ft.",
    scope:
      "Large-scale structural renovation, plumbing, roads, fire tank, interior and façade works — executed within an operational automotive retail environment.",
    year: "2024",
    sectors: ["retail", "workplace", "facade", "mep"],
    featured: true,
    imageSrc: B("page-17-img-02.jpeg"),
    imageAlt: "Mercedes-Benz showroom and workshop — Udyog Vihar",
    gallerySrcs: [B("page-17-img-00.jpeg")],
  },
  {
    slug: "adani-google-datacenter-noida",
    client: "Listenlights Pvt Ltd",
    site: "Adani (Google) Data Center",
    location: "Sector 62, Noida, Uttar Pradesh",
    area: "—",
    scope:
      "MS fabrication, equipment foundations, HSD pump room, fire-rated finishes, sandwich panels, and mission-critical interfaces for data centre infrastructure.",
    year: "2025",
    sectors: ["data-center", "industrial"],
    featured: true,
    status: "ongoing",
    imageSrc: B("page-18-img-00.jpeg"),
    imageAlt: "Adani (Google) data centre — civil and specialist interfaces",
  },
  {
    slug: "sal-buildtech-office-noida",
    client: "Listenlights Pvt Ltd",
    site: "SAL Buildtech Office Building",
    location: "Sector 62, Noida, Uttar Pradesh",
    area: "6,500 sq.ft.",
    scope:
      "Corporate office fit-out inclusive of interiors and MEP — coordinated services routing for agile workplace layouts.",
    year: "2024",
    sectors: ["workplace", "mep"],
    featured: false,
    imageSrc: B("page-19-img-03.jpeg"),
    imageAlt: "SAL Buildtech office fit-out — Sector 62 Noida",
    gallerySrcs: [B("page-19-img-02.jpeg")],
  },
  {
    slug: "open-cricket-stadium-guwahati",
    client: "Ahluwalia Contracts (India) Ltd",
    site: "Open Cricket Stadium",
    location: "Amingaon, Guwahati, Assam",
    area: "100,000 sq.ft.",
    scope:
      "Large-format bitumen road works supporting stadium infrastructure — coordinated logistics for phased civil delivery.",
    year: "2023",
    sectors: ["sports"],
    featured: true,
    imageSrc: B("page-20-img-04.jpeg"),
    imageAlt: "Open cricket stadium — Amingaon, Guwahati",
    gallerySrcs: [B("page-20-img-02.jpeg"), B("page-20-img-03.jpeg")],
  },
];

/** Up to three brochure photos for the case-study gallery */
export function getCaseStudyGallery(p: Project): string[] {
  const extras = p.gallerySrcs ?? [];
  const ordered = [p.imageSrc, ...extras];
  const unique = ordered.filter((src, idx) => ordered.indexOf(src) === idx);
  return [
    unique[0] ?? p.imageSrc,
    unique[1] ?? unique[0] ?? p.imageSrc,
    unique[2] ?? unique[1] ?? unique[0] ?? p.imageSrc,
  ];
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getRelatedProjects(slug: string, limit = 3): Project[] {
  const current = getProjectBySlug(slug);
  if (!current) return [];
  const others = projects.filter((p) => p.slug !== slug);
  const scored = others.map((p) => {
    const overlap = p.sectors.filter((s) => current.sectors.includes(s)).length;
    return { p, score: overlap };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((x) => x.p);
}
