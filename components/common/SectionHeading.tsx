import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  action?: ReactNode;
};

/** AGC: Encabezado reutilizable de seccion, con volanta ambar, titulo y bajada opcional. */
export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  action,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={`flex flex-col gap-6 ${
        centered ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between"
      }`}
    >
      <div className={centered ? "max-w-2xl" : "max-w-2xl"}>
        <p className="eyebrow">
          <span className="h-px w-8 bg-ember" aria-hidden="true" />
          {eyebrow}
        </p>
        <h2 className="mt-4 heading-lg text-balance">{title}</h2>
        {text && <p className="mt-4 text-base leading-relaxed text-steel-200">{text}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
