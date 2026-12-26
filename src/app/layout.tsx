import type { Metadata } from "next";
import "./old.css";
import "./globals.css";
import "./site.css";

export const metadata: Metadata = {
  title: { default: "Abzal Amirbay", template: "%s, Abzal Amirbay" },
  description: "Engineer, now working with data. London.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB">
      <body className="wiki">{children}</body>
    </html>
  );
}
