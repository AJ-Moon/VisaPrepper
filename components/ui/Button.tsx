import { externalLinkRel } from "@/lib/seo/app-links";
import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils/cn";

type ButtonVariant = "primary" | "accent" | "secondary" | "outline" | "ghost";
type ButtonSize = "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  accent: "cta-marigold bg-marigold text-primary-hover hover:bg-marigold-hover",
  primary:
    "bg-primary text-primary-foreground hover:bg-primary-hover shadow-sm shadow-primary/10",
  secondary:
    "bg-surface text-foreground border border-border hover:border-primary/40 hover:bg-surface-muted",
  outline:
    "bg-transparent text-on-charcoal border border-border-on-charcoal hover:bg-white/5",
  ghost: "bg-transparent text-foreground hover:bg-surface-muted",
};

const sizeClasses: Record<ButtonSize, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-base",
};

type CommonProps = {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

function buttonClasses(variant: ButtonVariant, size: ButtonSize, className?: string) {
  return cn(
    "inline-flex min-h-11 min-w-0 items-center justify-center gap-2 rounded-full text-center font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-teal focus-visible:outline-offset-2",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );
}

export function Button({ variant = "primary", size = "md", className, type = "button", ...props }: CommonProps & ComponentPropsWithoutRef<"button">) {
  return <button {...props} type={type} className={buttonClasses(variant, size, className)} />;
}

type LinkButtonProps = CommonProps & {
  href: string;
  external?: boolean;
  "data-v2-handoff"?: string;
  "data-intent"?: "paid" | "free";
};

export function LinkButton({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  external = false,
  "data-intent": dataIntent,
  "data-v2-handoff": dataHandoff,
}: LinkButtonProps) {
  const classes = buttonClasses(variant, size, className);

  if (external || href.startsWith("http")) {
    return (
      <a href={href} className={classes} rel={externalLinkRel(href)} data-intent={dataIntent} data-v2-handoff={dataHandoff}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} data-intent={dataIntent} data-v2-handoff={dataHandoff}>
      {children}
    </Link>
  );
}
