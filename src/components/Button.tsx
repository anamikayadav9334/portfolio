import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
  className?: string;
  ariaLabel?: string;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-[15px] font-medium transition-colors duration-200";
const styles = {
  primary: "bg-gold text-forest-bg hover:bg-gold/85",
  secondary: "border border-gold text-gold hover:bg-gold-dim",
};

/** Gold filled (primary) or gold outline (secondary) link-button. */
export default function Button({ href, children, variant = "primary", external, className = "", ariaLabel }: Props) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      className={`${base} ${styles[variant]} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
