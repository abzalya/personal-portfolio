import Link from "next/link";
import { LINKS } from "@/lib/links";

interface PageLinkProps {
  to: string;
  className?: string;
  children: React.ReactNode;
}

// "to" is a name from lib/links.ts or a full address.
export default function PageLink({ to, className, children }: PageLinkProps) {
  const href = LINKS[to] ?? to;
  if (!href) return <>{children}</>;
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}
