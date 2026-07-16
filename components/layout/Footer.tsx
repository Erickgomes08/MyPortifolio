import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { navLinks, site } from "@/lib/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-10 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-2xl font-semibold tracking-tight text-fg">
            {site.name}
          </p>
          <p className="mt-2 font-mono text-xs uppercase tracking-wider text-fg-subtle">
            {site.role}
          </p>
        </div>

        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="font-mono text-xs uppercase tracking-wider text-fg-muted transition-colors hover:text-fg"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <p className="font-mono text-xs text-fg-subtle">
          © {year} {site.fullName}
        </p>
      </Container>
    </footer>
  );
}
