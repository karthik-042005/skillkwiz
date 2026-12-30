"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  return (
    <header className="border-b border-slate-100 bg-white">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 px-5 py-3 md:px-10 md:py-4"
        onKeyDown={(event) => {
          if (event.key === "Escape" && isMenuOpen) {
            setIsMenuOpen(false);
            menuButton.current?.focus();
          }
        }}
      >
        <Link href="/" aria-label="SkillKwiz home" onClick={() => setIsMenuOpen(false)}>
          <Image
            src="/images/skillkwiz.svg"
            alt="SkillKwiz – How much do you know?"
            width={226}
            height={60}
            priority
            className="h-auto w-44 md:w-52"
          />
        </Link>
        <button
          ref={menuButton}
          type="button"
          className="rounded-lg p-2.5 text-[#00418d] hover:bg-blue-50 md:hidden"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-controls="main-links"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
        <ul
          id="main-links"
          className={`${isMenuOpen ? "flex" : "hidden"} w-full flex-col pt-3 md:flex md:w-auto md:flex-row md:items-center md:gap-7 md:pt-0 lg:gap-12`}
        >
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                onClick={() => setIsMenuOpen(false)}
                className="block py-3 font-medium text-slate-800 transition-colors hover:text-[#69226f] aria-[current=page]:text-[#b32859]"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
