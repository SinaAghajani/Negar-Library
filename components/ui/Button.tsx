import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "outline";
  className?: string;
}

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const styles =
    variant === "primary"
      ? "bg-[#4b2e22] text-[#f7ead4] hover:bg-[#5b392b]"
      : "border border-[#b08d57]/40 bg-transparent text-[#4b2e22] hover:bg-[#4b2e22] hover:text-[#f7ead4]";

  const content = (
    <>
      <span>{children}</span>
      <ArrowLeft size={17} />
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition-all duration-300 ${styles} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition-all duration-300 ${styles} ${className}`}
    >
      {content}
    </button>
  );
}
