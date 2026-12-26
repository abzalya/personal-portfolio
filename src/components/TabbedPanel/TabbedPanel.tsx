"use client";

import { useEffect, useRef, useState } from "react";

interface TabbedPanelProps {
  tabs: { label: string; body: React.ReactNode }[];
}

// Tabs that change what the panel shows. An address such as /#projects opens the tab that holds that id.
export default function TabbedPanel({ tabs }: TabbedPanelProps) {
  const [open, setOpen] = useState(0);
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    function openFromAddress() {
      const target = document.getElementById(location.hash.slice(1));
      const index = [...(panel.current?.children ?? [])].findIndex((section) =>
        section.contains(target)
      );
      if (!target || index < 0) return;
      setOpen(index);
      requestAnimationFrame(() => target.scrollIntoView());
    }
    addEventListener("hashchange", openFromAddress);
    return () => removeEventListener("hashchange", openFromAddress);
  }, []);

  function pick(index: number) {
    setOpen(index);
    if (location.hash) history.replaceState(history.state, "", location.pathname);
  }

  return (
    <>
      <div className="tabs">
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            type="button"
            aria-pressed={i === open}
            onClick={() => pick(i)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <main className="panel" ref={panel}>
        {tabs.map((tab, i) => (
          <section key={tab.label} hidden={i !== open}>
            {tab.body}
          </section>
        ))}
      </main>
    </>
  );
}
