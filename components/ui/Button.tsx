import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { TransitionLink } from "@/components/layout/TransitionLink";
import { Icon, type IconName } from "./Icon";

type Variant = "primary" | "secondary" | "on-image" | "on-image-solid" | "text";

interface BaseProps {
  variant?: Variant;
  icon?: IconName;
  iconPosition?: "start" | "end";
  className?: string;
  children: ReactNode;
  cursor?: string;
}

type LinkButtonProps = BaseProps & {
  href: string;
  /** Opens in a new tab (WhatsApp, external sites). Internal links play the page transition. */
  external?: boolean;
  download?: boolean | string;
  ariaLabel?: string;
};

type ActionButtonProps = BaseProps & {
  href?: undefined;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  ariaLabel?: string;
};

export type ButtonProps = LinkButtonProps | ActionButtonProps;

const variants: Record<Variant, string> = {
  primary: "bg-accent text-accent-fg border border-accent hover:bg-fg hover:border-fg hover:text-bg",
  secondary: "border border-fg text-fg hover:bg-fg hover:text-bg",
  "on-image": "border border-on-image text-on-image hover:bg-on-image hover:text-fg",
  "on-image-solid": "bg-on-image text-fg border border-on-image hover:bg-accent hover:border-accent hover:text-accent-fg",
  text: "text-fg underline decoration-line underline-offset-[0.35em] hover:decoration-accent px-0",
};

export function buttonClasses(variant: Variant = "primary", className?: string): string {
  return cn(
    "group/btn inline-flex min-h-12 items-center justify-center gap-3 text-center text-[0.9375rem] font-medium tracking-[0.01em] transition-colors duration-300 ease-expo",
    variant === "text" ? "min-h-11" : "px-6",
    variants[variant],
    className,
  );
}

function ButtonIcon({ name, position }: { name: IconName; position: "start" | "end" }) {
  const nudge =
    name === "arrow-right"
      ? "group-hover/btn:translate-x-1"
      : name === "arrow-up-right"
        ? "group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
        : "";
  return (
    <Icon
      name={name}
      size={18}
      className={cn("shrink-0 transition-transform duration-300 ease-expo", position === "end" && nudge)}
    />
  );
}

/** Square-cornered button. Renders a TransitionLink, an external anchor or a <button>. */
export function Button(props: ButtonProps) {
  const { variant = "primary", icon, iconPosition = "end", className, children, cursor } = props;
  const content = (
    <>
      {icon && iconPosition === "start" ? <ButtonIcon name={icon} position="start" /> : null}
      <span>{children}</span>
      {icon && iconPosition === "end" ? <ButtonIcon name={icon} position="end" /> : null}
    </>
  );
  const classes = buttonClasses(variant, className);

  if (props.href !== undefined) {
    const { href, external, download, ariaLabel } = props;
    if (external || download || !href.startsWith("/")) {
      return (
        <a
          href={href}
          className={classes}
          aria-label={ariaLabel}
          data-cursor={cursor}
          download={download}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {content}
        </a>
      );
    }
    return (
      <TransitionLink href={href} className={classes} aria-label={ariaLabel} data-cursor={cursor}>
        {content}
      </TransitionLink>
    );
  }

  const { type = "button", onClick, disabled, ariaLabel } = props;
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      data-cursor={cursor}
      className={cn(classes, "disabled:cursor-not-allowed disabled:opacity-60")}
    >
      {content}
    </button>
  );
}
