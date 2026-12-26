"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  return (
    <header className="site-header">
      <Link className="logo" href="/" aria-label="Invoicely home">
        <span className="logo-mark"><i /><i /><i /></span>
        <strong>invoicely</strong>
      </Link>
      <nav aria-label="Main navigation">
        <Link className={pathname === "/" ? "active" : ""} href="/">Home</Link>
        <Link className={pathname === "/dashboard" ? "active" : ""} href="/dashboard">Dashboard</Link>
        <Link className={pathname === "/pricing" ? "active" : ""} href="/pricing">Pricing</Link>
        <Link className={pathname === "/generate" ? "active" : ""} href="/generate">Invoice Generator</Link>
      </nav>
      <Link className="header-cta" href="/generate">Create Invoice <b>→</b></Link>
    </header>
  );
}
