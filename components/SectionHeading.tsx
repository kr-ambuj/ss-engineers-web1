import { Reveal } from "@/components/Reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  dark?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  dark = false,
}: SectionHeadingProps) {
  const alignCls = align === "center" ? "text-center mx-auto" : "";
  const eyebrowCls = dark
    ? "text-accent-bright/90"
    : "text-accent";
  const titleCls = dark ? "text-white" : "text-navy";
  const subCls = dark ? "text-slate-300" : "text-slate-600";

  return (
    <Reveal className={`max-w-3xl ${alignCls}`}>
      {eyebrow ? (
        <p
          className={`text-xs font-semibold uppercase tracking-[0.22em] ${eyebrowCls}`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl ${titleCls}`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p className={`mt-4 text-lg leading-relaxed ${subCls}`}>{subtitle}</p>
      ) : null}
    </Reveal>
  );
}
