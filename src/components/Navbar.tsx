"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { MenuIcon, CloseIcon } from "./icons";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Blog", href: "/blog" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white">
      <nav className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-6 md:px-10 lg:px-20 lg:py-8">
        <Link href="/" className="shrink-0" aria-label="Atoks home">
          <Image src="/images/logo.svg" alt="Atoks" width={86} height={23} priority />
        </Link>

        <ul className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className={`text-[15px] transition-colors hover:text-ink ${
                  link.label === "Home" ? "font-medium text-ink" : "text-body"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="#pricing"
          className="hidden h-12 items-center justify-center rounded-full bg-black px-6 text-[15px] font-medium text-white transition-opacity hover:opacity-85 lg:flex"
        >
          Get Started
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center text-ink lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-white px-6 pb-6 lg:hidden">
          <ul className="flex flex-col gap-4 pt-4">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block text-[15px] ${
                    link.label === "Home" ? "font-medium text-ink" : "text-body"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="#pricing"
            onClick={() => setOpen(false)}
            className="mt-5 flex h-12 items-center justify-center rounded-full bg-black text-[15px] font-medium text-white"
          >
            Get Started
          </Link>
        </div>
      )}
    </header>
  );
}
