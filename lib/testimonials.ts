export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
};

/** Placeholder quotes — replace with approved client testimonials */
export const testimonials: Testimonial[] = [
  {
    id: "1",
    quote:
      "SS Engineers coordinated a complex fit-out with disciplined sequencing and clear communication. Delivery stayed aligned to our operational constraints.",
    author: "Program Director",
    role: "Capital Projects",
    company: "Fortune 500 Technology Partner",
  },
  {
    id: "2",
    quote:
      "From early planning through commissioning, the team handled interfaces across multiple vendors — a true turnkey mindset.",
    author: "Head of Facilities",
    role: "Operations",
    company: "National Manufacturing Brand",
  },
  {
    id: "3",
    quote:
      "Safety and quality were never negotiable. The site leadership was responsive and solutions-oriented every week.",
    author: "Project Sponsor",
    role: "Infrastructure",
    company: "Industrial Client",
  },
];
