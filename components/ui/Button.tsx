import Link from "next/link";
import { type ReactNode } from "react";

type BaseProps = {
  children: ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
};

const styles = {
  primary:
    "bg-accent text-bg hover:bg-fg hover:text-bg transition-colors duration-300",
  ghost:
    "border border-border text-fg hover:border-accent hover:text-accent transition-colors duration-300",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-mono text-sm uppercase tracking-wider";

export function Button({
  children,
  variant = "primary",
  className = "",
  href,
}: BaseProps & { href: string }) {
  const classes = `${base} ${styles[variant]} ${className}`;
  const isHttpLink = href.startsWith("http");

  if (isHttpLink) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  if (href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
