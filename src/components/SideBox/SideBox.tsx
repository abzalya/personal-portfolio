export default function SideBox({
  title,
  links,
}: {
  title: string;
  links: React.ReactNode[];
}) {
  return (
    <nav className="sidebox" aria-label={title}>
      <div>{title}</div>
      <ul>
        {links.map((link, i) => (
          <li key={i}>{link}</li>
        ))}
      </ul>
    </nav>
  );
}
