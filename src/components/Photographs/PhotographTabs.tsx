import Link from "next/link";
import { TABS, addressOf } from "@/lib/photographs";

export default function PhotographTabs({ show }: { show: string }) {
  return (
    <nav className="tabs" aria-label="Kinds of photograph">
      {TABS.map((tab) => (
        <Link
          key={tab.id}
          href={addressOf(null, tab.id)}
          replace
          scroll={false}
          aria-current={tab.id === show ? "true" : undefined}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}
