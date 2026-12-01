"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const nav = [["About", "about"], ["Photo journal", "thematic-tracks"], ["Programme", "schedule"], ["Events", "events"], ["Timeline", "timeline"], ["Speakers", "speakers"]];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return <header className="sitebar">
      <div className="wrap bar-inner">
        <Link href="/#top" aria-label="E-Cell VNIT, back to top"><Image src="/ecell-vnit-white.webp" alt="E-Cell VNIT Nagpur" width={160} height={55} className="org-logo" /></Link>
        <nav id="summit-nav" aria-label="Main navigation" className={menuOpen ? "site-links shown" : "site-links"}>
          {nav.map(([label, id]) => <Link key={id} href={"/#" + id} onClick={() => setMenuOpen(false)}>{label}</Link>)}
        </nav>
        <button className="menu-toggle" aria-controls="summit-nav" aria-expanded={menuOpen} aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </div>
    </header>;
}
