"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "./nav-links";

type NavbarProps = {
  orientation?: "horizontal" | "vertical";
  onNavigate?: () => void;
};

function getActiveHash(): string {
  if (typeof window === "undefined") return "#inicio";
  return window.location.hash || "#inicio";
}

export function Navbar({
  orientation = "horizontal",
  onNavigate,
}: NavbarProps) {
  const [activeHash, setActiveHash] = useState("#inicio");

  useEffect(() => {
    setActiveHash(getActiveHash());
    const handleHashChange = () => setActiveHash(getActiveHash());
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const isVertical = orientation === "vertical";

  return (
    <nav
      className={
        isVertical
          ? "flex flex-col gap-4"
          : "hidden items-center gap-6 xl:flex xl:gap-8"
      }
      aria-label="Navegação principal"
    >
      {NAV_LINKS.map(({ label, href }) => {
        const isActive = activeHash === href;

        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            className={[
              "font-sans text-[11px] font-medium uppercase tracking-[0.15em] transition-colors",
              isActive
                ? "text-brand-brown"
                : "text-brand-text-muted hover:text-brand-brown",
            ].join(" ")}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
