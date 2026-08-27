interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "right" | "center";
}

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "right",
}: SectionTitleProps) {
  return (
    <div
      className={`${
        align === "center" ? "mx-auto text-center" : "text-right"
      } max-w-2xl`}
    >
      {eyebrow && (
        <span className="mb-3 inline-block text-xs font-medium tracking-[0.2em] text-[#a17d48]">
          {eyebrow}
        </span>
      )}

      <h2 className="text-3xl font-black leading-tight text-[#35251b] md:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-sm leading-7 text-[#75685b] md:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
