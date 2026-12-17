"use client";

import { useEffect, useState } from "react";
import { navLinks } from "@/data/portfolio";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={scrolled ? "scrolled" : undefined}>
      <div className="nav-in">
        <a className="logo" href="#top">
          HB<span>.</span>
        </a>
        <div className="nav-links">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </div>
        <a className="btn btn-solid" href="#connect">
          Get in touch
        </a>
      </div>
    </nav>
  );
}
