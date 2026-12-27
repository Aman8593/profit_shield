"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import navigation from "@/content/navigation.json";
import { Logo } from "@/components/common/Logo";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Logo />
        <button className="nav-toggle" type="button" aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
          <span className="sr-only">Toggle navigation</span>
        </button>
        <nav id="primary-navigation" className={`nav-menu ${open ? "is-open" : ""}`} aria-label="Primary navigation">
          {navigation.primary.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return <Link key={item.href} href={item.href} className={active ? "active" : ""} onClick={() => setOpen(false)}>{item.label}</Link>;
          })}
          <Link className="button button-small nav-cta" href={navigation.cta.href} onClick={() => setOpen(false)}>{navigation.cta.label}</Link>
        </nav>
      </div>
    </header>
  );
}
