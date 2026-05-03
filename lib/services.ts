import type { LucideIcon } from "lucide-react";
import {
  Building2,
  Cable,
  Container,
  DraftingCompass,
  Home,
  Layers3,
  PanelTop,
  Server,
  Store,
  Wrench,
} from "lucide-react";

export type ServiceGroup = "Construction" | "Interiors" | "Specialised";

export type Service = {
  id: string;
  title: string;
  blurb: string;
  description: string;
  group: ServiceGroup;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    id: "new-construction",
    title: "New Construction",
    blurb: "Greenfield builds engineered for speed, safety, and durability.",
    description:
      "From foundations to finishing, we execute new construction with disciplined planning, strong subcontractor coordination, and rigorous quality checks — ideal for industrial, commercial, and institutional footprints.",
    group: "Construction",
    icon: Building2,
  },
  {
    id: "warehouse-construction",
    title: "Warehouse Construction",
    blurb: "Efficient, durable warehouses built for logistics and scale.",
    description:
      "We specialise in efficient warehouse structures designed for operational throughput — layouts that optimise movement, storage density, and future expansion across India.",
    group: "Construction",
    icon: Container,
  },
  {
    id: "turnkey-projects",
    title: "Turnkey Projects",
    blurb: "One partner for the entire construction lifecycle.",
    description:
      "True turnkey delivery covering planning, procurement, execution, testing, and handover — the convenience of a single responsible contractor for complex programmes.",
    group: "Specialised",
    icon: Layers3,
  },
  {
    id: "residential-interior",
    title: "Residential Interior",
    blurb: "Design-led homes that balance luxury with everyday practicality.",
    description:
      "End-to-end residential interiors — material selection, execution, and finishing — aligned to lifestyle needs and long-term maintenance expectations.",
    group: "Interiors",
    icon: Home,
  },
  {
    id: "office-interior",
    title: "Office Interior",
    blurb: "Workplaces that elevate collaboration, focus, and brand presence.",
    description:
      "Corporate interior fit-outs delivering ergonomic layouts, branded environments, and productive workplace experiences — from collaboration zones to executive suites.",
    group: "Interiors",
    icon: Store,
  },
  {
    id: "data-center-civil-interior",
    title: "Data Center Civil & Interior",
    blurb: "Precision environments for mission-critical infrastructure.",
    description:
      "Specialised civil and interior execution for data centre environments — coordinated interfaces with equipment, vibration-sensitive slabs, and stringent fire-safety integration.",
    group: "Interiors",
    icon: Server,
  },
  {
    id: "mep-works",
    title: "MEP Works",
    blurb: "Electrical, HVAC, plumbing, and fire systems built to spec.",
    description:
      "Mechanical, electrical, and plumbing packages executed with tested commissioning — LV systems, panels, hydro-pneumatic setups, and tight coordination with OEM vendors.",
    group: "Specialised",
    icon: Cable,
  },
  {
    id: "facade-works",
    title: "Façade Works",
    blurb: "High-performance envelopes that define architectural identity.",
    description:
      "Façade engineering and installation for durability, weather resistance, and visual impact — coordinated with structural interfaces and safety standards.",
    group: "Specialised",
    icon: PanelTop,
  },
  {
    id: "design-build",
    title: "Design & Build",
    blurb: "Single-point accountability from concept to commissioning.",
    description:
      "Integrated design and construction delivery — fewer hand-offs, faster decisions, and aligned budgets from early planning through final handover.",
    group: "Specialised",
    icon: DraftingCompass,
  },
  {
    id: "renovations-remodeling",
    title: "Renovations & Remodeling",
    blurb: "Refresh existing assets without disrupting business continuity.",
    description:
      "Targeted upgrades and structural renovations that breathe new life into facilities — staged execution, safety-first sequencing, and minimal downtime for active operations.",
    group: "Construction",
    icon: Wrench,
  },
];

export function servicesByGroup(): Record<ServiceGroup, Service[]> {
  const groups: Record<ServiceGroup, Service[]> = {
    Construction: [],
    Interiors: [],
    Specialised: [],
  };
  for (const s of services) {
    groups[s.group].push(s);
  }
  return groups;
}
