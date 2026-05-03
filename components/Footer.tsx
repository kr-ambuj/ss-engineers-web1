import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { navItems, siteConfig } from "@/lib/siteConfig";
import { services } from "@/lib/services";

const serviceLinks = services.slice(0, 6);

export function Footer() {
  const c = siteConfig.contact;
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-xl font-bold text-navy">
              {siteConfig.name}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {siteConfig.description}
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-navy">
              Explore
            </p>
            <ul className="mt-4 space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-600 transition hover:text-accent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-navy">
              Services
            </p>
            <ul className="mt-4 space-y-2">
              {serviceLinks.map((s) => (
                <li key={s.id}>
                  <Link
                    href="/services"
                    className="text-sm text-slate-600 transition hover:text-accent"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-navy">
              Office
            </p>
            <ul className="mt-4 space-y-4 text-sm text-slate-600">
              <li className="flex gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>
                  {c.addressLine1}, {c.addressLine2}, {c.area}, {c.city}{" "}
                  {c.postalCode}, {c.country}
                </span>
              </li>
              {c.phones.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-accent" />
                  <a href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-accent">
                    {p}
                  </a>
                </li>
              ))}
              {c.emails.map((e) => (
                <li key={e} className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-accent" />
                  <a href={`mailto:${e}`} className="hover:text-accent">
                    {e}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-100 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <span className="text-slate-400">Pan-India delivery · Gurgaon HQ</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
