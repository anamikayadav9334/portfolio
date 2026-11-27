import { profile } from "@/data/portfolio";
import { icons } from "./icons";

/** Returns only the social links that have a value in portfolio.ts. */
export function getSocials() {
  const { linkedin, github, leetcode, email } = profile.links;
  return [
    { key: "linkedin", label: "LinkedIn", href: linkedin, Icon: icons.linkedin, external: true },
    { key: "github", label: "GitHub", href: github, Icon: icons.github, external: true },
    { key: "leetcode", label: "LeetCode", href: leetcode, Icon: icons.leetcode, external: true },
    { key: "email", label: "Email", href: email ? `mailto:${email}` : "", Icon: icons.email, external: false },
  ].filter((s) => s.href);
}

export default function SocialLinks({ variant = "icons" }: { variant?: "icons" | "pills" }) {
  const socials = getSocials();
  return (
    <ul className={`flex flex-wrap items-center ${variant === "pills" ? "justify-center gap-3" : "gap-2"}`}>
      {socials.map(({ key, label, href, Icon, external }) => (
        <li key={key}>
          <a
            href={href}
            aria-label={variant === "icons" ? label : undefined}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={
              variant === "icons"
                ? "flex h-11 w-11 items-center justify-center rounded-full text-gold transition-colors hover:bg-gold-dim"
                : "flex items-center gap-2 rounded-full border border-forest-border bg-forest-card px-4 py-2 text-[15px] text-forest-text transition-colors hover:border-gold-dim hover:text-gold"
            }
          >
            <Icon aria-hidden className={variant === "icons" ? "h-[22px] w-[22px]" : "h-5 w-5 text-gold"} />
            {variant === "pills" && label}
          </a>
        </li>
      ))}
    </ul>
  );
}
