"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useCart } from "@/store/CartContext";
import LangToggle from "@/components/LangToggle";

const NAV_LEFT = [
  { href: "/", label: "Home" },
  { href: "/video", label: "Video" },
  { href: "/artists", label: "Artists" },
  { href: "/art-fair", label: "Art Fair" },
  { href: "/exhibitions", label: "Exhibitions" },
  { href: "/consulting", label: "Consulting" },
  { href: "/shop", label: "Shop" },
  { href: "/insights", label: "Insights" },
  { href: "/about", label: "About" },
  { href: "/join", label: "Join" },
];

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10.2 9.3v5.4l4.6-2.7z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[19px] h-[19px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 8h14l-1.2 12H6.2z" />
      <path d="M9 8V6.5a3 3 0 0 1 6 0V8" strokeLinecap="round" />
    </svg>
  );
}

// 글자 대신 아이콘 (aria-label로 이름은 그대로 읽힘)
const NAV_RIGHT = [
  { href: "https://www.instagram.com/foem_korea/", label: "Instagram", Icon: InstagramIcon },
  { href: "https://www.youtube.com/@foemart", label: "YouTube", Icon: YouTubeIcon },
];

const iconLinkClass =
  "inline-flex items-center justify-center w-8 h-8 text-[#1a5c30] hover:text-[#268042] hover:scale-110 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#268042] rounded-full transition-[transform,color] duration-200";

const navLinkClass =
  "text-[12px] tracking-[0.18em] uppercase text-[#1a5c30] hover:opacity-60 transition-opacity duration-200";

export default function Header() {
  const { totalItems } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  // Insights는 흰 바탕 (헤더도 같이)
  const bg = usePathname().startsWith("/insights") ? "bg-white" : "bg-[#F6F4EB]";

  return (
    <header className={`sticky top-0 z-50 ${bg}`}>
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Left nav */}
        <nav className="hidden xl:flex items-center gap-6">
          {NAV_LEFT.map(({ href, label }) => (
            <Link key={href} href={href} className={navLinkClass}>
              {label}
            </Link>
          ))}
        </nav>

        {/* Right nav */}
        <div className="hidden xl:flex items-center gap-6">
          {/* 아이콘 3개를 같은 간격으로 */}
          <div className="flex items-center gap-3">
            {NAV_RIGHT.map(({ href, label, Icon }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className={iconLinkClass}>
                <Icon />
              </a>
            ))}
            <Link
              href="/cart"
              aria-label={`Cart (${totalItems})`}
              title="Cart"
              className={`relative ${iconLinkClass}`}
            >
              <CartIcon />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-4 h-4 px-1 rounded-full bg-[#268042] text-white text-[10px] leading-4 text-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
          <LangToggle />
        </div>

        {/* Mobile: 언어 선택 + hamburger */}
        <div className="xl:hidden flex-1 -ml-1.5">
          <LangToggle />
        </div>
        <Link
          href="/cart"
          aria-label={`Cart (${totalItems})`}
          className={`xl:hidden relative mr-3 ${iconLinkClass}`}
          onClick={() => setMenuOpen(false)}
        >
          <CartIcon />
          {totalItems > 0 && (
            <span className="absolute -top-0.5 -right-0.5 min-w-4 h-4 px-1 rounded-full bg-[#268042] text-white text-[10px] leading-4 text-center">
              {totalItems}
            </span>
          )}
        </Link>
        <button
          className="xl:hidden p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-5 space-y-1">
            <span className={`block h-px bg-[#268042] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`} />
            <span className={`block h-px bg-[#268042] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block h-px bg-[#268042] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className={`xl:hidden ${bg}`}>
          <nav className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-5">
            {NAV_LEFT.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-[11px] tracking-[0.22em] uppercase text-[#268042]"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
            <div className="flex items-center gap-2 -ml-1.5">
              {NAV_RIGHT.map(({ href, label, Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={iconLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
