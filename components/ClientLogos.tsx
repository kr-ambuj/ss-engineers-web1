import { Reveal } from "@/components/Reveal";

const clients = [
  "Blue Star",
  "Tata",
  "Mercedes-Benz",
  "Adani / Google",
  "Maruti Suzuki",
  "Ahluwalia Contracts",
  "Modelama Export",
  "MVCC",
  "Listenlights",
  "Dee Vee Projects",
  "Trend Setters International",
  "Gypsum Structure India",
];

function LogoRow() {
  return (
    <>
      {[...clients, ...clients].map((name, i) => (
        <span
          key={`${name}-${i}`}
          className="mx-8 inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-slate-700 shadow-sm"
        >
          {name}
        </span>
      ))}
    </>
  );
}

export function ClientLogos() {
  return (
    <Reveal>
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 py-8">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-slate-50 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-slate-50 to-transparent" />
        <div className="flex w-max animate-marquee items-center">
          <LogoRow />
        </div>
      </div>
    </Reveal>
  );
}
