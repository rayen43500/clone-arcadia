"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const brands = [
  "ADIELLE", "ALTAMAREA", "ARRITAL", "BAROVIER & TOSO", "BOFFI",
  "CASSINA", "CLASSICON", "COLLECTION PARTICULIERE", "DECASTELLI",
  "DELCOURT COLLECTION", "DEPADOVA", "FLEXFORM", "FRITZ HANSEN",
  "GALLOTTI&RADICE", "GUBI", "HOUSE OF FINN JUHL", "MOROSO",
  "MUTINA", "OFYR", "PAOLA LENTI", "PIERRE AUGUSTIN ROSE",
  "POLTRONA FRAU", "PROMEMORIA", "RIMADESIO", "RODA",
  "RS BARCELONA", "SALVATORI", "SCHWUNG", "TACCHINI",
  "TECKELL", "VENINI", "VERDI"
];

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/brands", label: "Brands", hasSubmenu: true },
  { href: "/online-store", label: "Online Store" },
  { href: "/about", label: "About Us" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact Us" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isBrandsOpen, setIsBrandsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm">
      <div className="flex items-center justify-between px-4 md:px-8 py-4">
        {/* Hamburger Menu */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="flex flex-col gap-1.5 p-2 hover:opacity-70 transition-opacity"
          aria-label="Toggle menu"
        >
          <span className="w-6 h-0.5 bg-arcadia-dark" />
          <span className="w-6 h-0.5 bg-arcadia-dark" />
          <span className="w-4 h-0.5 bg-arcadia-dark" />
        </button>

        {/* Logo */}
        <Link href="/" className="absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0 md:ml-auto">
          <Image
            src="https://ext.same-assets.com/2535875101/904244501.png"
            alt="Arcadia"
            width={180}
            height={40}
            className="h-8 md:h-10 w-auto"
            priority
          />
        </Link>

        {/* Cart icon placeholder */}
        <div className="w-10 md:hidden" />
      </div>

      {/* Sliding Menu */}
      <div
        className={`fixed inset-0 bg-black/50 transition-opacity z-40 ${
          isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsMenuOpen(false)}
        onKeyDown={(e) => e.key === 'Escape' && setIsMenuOpen(false)}
      />

      <nav
        className={`fixed top-0 left-0 h-full w-80 max-w-[85vw] bg-white z-50 transform transition-transform duration-300 overflow-y-auto ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6">
          <button
            type="button"
            onClick={() => setIsMenuOpen(false)}
            className="absolute top-4 right-4 p-2 hover:opacity-70"
            aria-label="Close menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          <div className="mt-8 space-y-1">
            {navLinks.map((link) => (
              <div key={link.href}>
                {link.hasSubmenu ? (
                  <div>
                    <button
                      type="button"
                      onClick={() => setIsBrandsOpen(!isBrandsOpen)}
                      className="flex items-center justify-between w-full py-3 text-lg font-medium text-arcadia-dark hover:text-arcadia-gray transition-colors"
                    >
                      {link.label}
                      <svg
                        className={`w-4 h-4 transition-transform ${isBrandsOpen ? "rotate-180" : ""}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {isBrandsOpen && (
                      <div className="pl-4 space-y-1 max-h-60 overflow-y-auto">
                        {brands.map((brand) => (
                          <Link
                            key={brand}
                            href={`/brands/${brand.toLowerCase().replace(/[&\s]/g, "-")}`}
                            className="block py-2 text-sm text-arcadia-gray hover:text-arcadia-dark transition-colors"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {brand}
                          </Link>
                        ))}
                        <Link
                          href="/brands"
                          className="block py-2 text-sm font-medium text-arcadia-dark hover:opacity-70"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          VIEW ALL
                        </Link>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={link.href}
                    className="block py-3 text-lg font-medium text-arcadia-dark hover:text-arcadia-gray transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
