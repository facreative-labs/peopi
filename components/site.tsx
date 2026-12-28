"use client";

import Link from "next/link";
import { ArrowUpRight, Check, Copy, Mail, Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import { Mark } from "./characters";
import { contact, invite } from "@/lib/example";

export function Logo() {
  return (
    <Link className="logo" href="/" aria-label="Peopi home">
      <Mark />
      peopi
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  function close() {
    setOpen(false);
  }
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          close();
          toggle.current?.focus();
        }
      }}
    >
      <div className="navwrap">
        <Logo />
        <nav id="links" className={open ? "open" : ""} aria-label="Main" onClick={close}>
          <Link href="/#how-it-works">How it works</Link>
          <Link href="/#personas">Personas</Link>
          <Link href="/report">Sample report</Link>
          <Link href="/#pricing">Pricing</Link>
        </nav>
        <a className="button small" onClick={close} href="#early-access">
          Get early access <ArrowUpRight size={17} />
        </a>
        <button
          ref={toggle}
          className="menu"
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="links"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

export function Access() {
  const [copied, setCopied] = useState("");
  return (
    <section className="access" id="early-access">
      <Mark />
      <h2>What should we test first?</h2>
      <p>
        Peopi is in development. Send us an email to join the early access list. Tell us which part
        of your product you’d like to test.
      </p>
      <a className="button" href={invite}>
        <Mail size={20} /> Request early access
      </a>
      <div>
        <button
          className="copy"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(contact);
              setCopied("Copied");
            } catch {
              setCopied("Copy the address above manually");
            }
          }}
        >
          {contact} {copied === "Copied" ? <Check size={15} /> : <Copy size={15} />}
        </button>
      </div>
      <span role="status">{copied}</span>
    </section>
  );
}
