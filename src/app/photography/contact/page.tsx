import type { Metadata } from "next";
import site from "../../../../content/site.json";
import PageLink from "@/components/PageLink/PageLink";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  const links = [
    { name: site.email, to: "email", known: site.email },
    { name: "GitHub", to: "github", known: site.github },
    { name: "LinkedIn", to: "linkedin", known: site.linkedin },
    { name: "Instagram", to: "instagram", known: site.instagram },
  ].filter((link) => link.known);

  return (
    <main className="panel">
      <h1>Contact</h1>
      <p>Thanks for stopping by.</p>
      <ul>
        {links.map((link) => (
          <li key={link.to}>
            <PageLink to={link.to}>{link.name}</PageLink>
          </li>
        ))}
      </ul>
    </main>
  );
}
