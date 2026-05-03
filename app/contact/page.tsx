import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { SectionHeading } from "@/components/SectionHeading";
import { getGoogleMapsEmbedUrl, siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${siteConfig.name} in Gurgaon — phone, email, and project enquiries.`,
};

export default function ContactPage() {
  const c = siteConfig.contact;
  return (
    <div className="pt-16">
      <section className="border-b border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Contact
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-navy sm:text-5xl">
            Let’s plan your next programme
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-slate-600">
            Share your timeline, location, and scope — our team will respond with next
            steps. Prefer WhatsApp? Use the floating button on this site.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-14 lg:grid-cols-2 sm:px-6 lg:px-8">
        <div>
          <SectionHeading
            title="Send a message"
            subtitle="We typically respond within one business day."
          />
          <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <ContactForm />
          </div>
        </div>
        <div>
          <SectionHeading title="Visit / call" />
          <ul className="mt-8 space-y-6 text-slate-700">
            <li className="flex gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" />
              <span>
                {c.addressLine1}, {c.addressLine2}, {c.area}, {c.city}{" "}
                {c.postalCode}, {c.country}
              </span>
            </li>
            {c.phones.map((p) => (
              <li key={p} className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-accent" />
                <a href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-accent">
                  {p}
                </a>
              </li>
            ))}
            {c.emails.map((e) => (
              <li key={e} className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-accent" />
                <a href={`mailto:${e}`} className="hover:text-accent">
                  {e}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
            <iframe
              title="SS Engineers office map"
              src={getGoogleMapsEmbedUrl()}
              className="aspect-video h-[320px] w-full border-0 sm:h-[380px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </div>
  );
}
