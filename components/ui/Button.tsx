import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

type ButtonVariant = "brown" | "gold" | "outline" | "secondary";

type ButtonBaseProps = {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButton = ButtonBaseProps &
  ComponentPropsWithoutRef<"button"> & {
    href?: undefined;
  };

type ButtonAsLink = ButtonBaseProps &
  ComponentPropsWithoutRef<typeof Link> & {
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClasses: Record<ButtonVariant, string> = {
  brown:
    "bg-brand-brown text-white hover:bg-brand-brown-dark focus-visible:ring-brand-brown",
  gold: "bg-brand-gold text-white hover:bg-brand-gold-dark focus-visible:ring-brand-gold",
  outline:
    "border border-brand-brown/30 bg-transparent text-brand-brown hover:bg-brand-surface focus-visible:ring-brand-brown",
  secondary:
    "bg-brand-footer text-brand-text hover:bg-brand-brown/10 focus-visible:ring-brand-brown",
};

export function Button({
  variant = "brown",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const classes = [
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 font-sans text-xs font-semibold uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    variantClasses[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if ("href" in props && props.href) {
    const { href, ...linkProps } = props;
    return (
      <Link href={href} className={classes} {...linkProps}>
        {children}
      </Link>
    );
  }

  const { type = "button", ...buttonProps } = props as ButtonAsButton;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
