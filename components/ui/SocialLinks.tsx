import { contact } from "@/content/contact";
import type { SocialNetwork } from "@/content/types";
import { externalHref, hasPh } from "@/lib/format";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

export const SOCIAL_LABELS: Record<SocialNetwork, string> = {
  linkedin: "LinkedIn",
  instagram: "Instagram",
  x: "X",
  youtube: "YouTube",
  tiktok: "TikTok",
  facebook: "Facebook",
};

/** Socials that have a value. Empty ones are omitted automatically. */
export function activeSocials(): { network: SocialNetwork; label: string; href?: string }[] {
  return (Object.keys(SOCIAL_LABELS) as SocialNetwork[])
    .filter((network) => Boolean(contact.socials[network]))
    .map((network) => ({
      network,
      label: SOCIAL_LABELS[network],
      href: externalHref(contact.socials[network]),
    }));
}

interface SocialLinksProps {
  className?: string;
  itemClassName?: string;
  withIcons?: boolean;
}

export function SocialLinks({ className, itemClassName, withIcons = false }: SocialLinksProps) {
  const socials = activeSocials();
  if (!socials.length) return null;
  return (
    <ul className={cn("flex flex-wrap gap-x-6 gap-y-2", className)}>
      {socials.map(({ network, label, href }) => {
        const inner = (
          <>
            {withIcons ? <Icon name={network} size={18} /> : null}
            <span>{label}</span>
          </>
        );
        return (
          <li key={network}>
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn("inline-flex min-h-11 items-center gap-2 hover:text-accent", itemClassName)}
              >
                {inner}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <span
                className={cn("inline-flex min-h-11 items-center gap-2 opacity-70", itemClassName)}
                title={hasPh(contact.socials[network]) ? `${label} link not added yet` : undefined}
              >
                {inner}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
