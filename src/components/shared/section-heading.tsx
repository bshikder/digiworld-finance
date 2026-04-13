import { Badge } from "@/components/ui/badge";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
}

export function SectionHeading({ eyebrow, title, description, centered = false }: SectionHeadingProps) {
  return (
    <div className={centered ? "text-center" : ""}>
      <Badge variant="accent" className={centered ? "mx-auto mb-4 w-fit" : "mb-4 w-fit"}>
        {eyebrow}
      </Badge>
      <h2 className="max-w-4xl font-display text-4xl font-semibold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
        {title}
      </h2>
      {description ? (
        <p className={`mt-5 max-w-2xl text-base leading-8 text-white/60 sm:text-lg ${centered ? "mx-auto" : ""}`}>{description}</p>
      ) : null}
    </div>
  );
}
