"use client";

import { BookOpen, Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const navItems = [
  { label: "خانه", href: "/" },
  { label: "کتابخانه", href: "/library" },
  { label: "دسته‌بندی‌ها", href: "#categories" },
  { label: "درباره نگار", href: "#about" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-5 py-5 md:px-6 md:py-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#b08d57]/50 bg-[#4b2e22] text-[#e7c98b] shadow-lg">
              <BookOpen size={21} strokeWidth={1.8} />
            </div>

            <div>
              <h1 className="text-lg font-bold text-[#fff8eb]! md:text-xl">
                کتابخانه نگار
              </h1>

              <p className="text-[9px] tracking-[0.3em] text-[#d8bd8b]! md:text-[10px]">
                NEGAR LIBRARY
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-[#fff8eb]! transition-colors duration-300 hover:text-[#d7b878]!"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={isOpen ? "بستن منو" : "باز کردن منو"}
              onClick={() => setIsOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#b08d57]/40 bg-white/5 text-[#fff8eb]! backdrop-blur-sm transition-all duration-300 hover:bg-white/10 md:hidden"
            >
              {isOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        <div
          className={`overflow-hidden transition-all duration-300 md:hidden ${
            isOpen ? "mt-4 max-h-80 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav className="rounded-2xl border border-[#b08d57]/20 bg-[#2b1b14]/95 p-3 shadow-2xl backdrop-blur-xl">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block rounded-xl px-4 py-3 text-sm font-medium text-[#fff8eb]! transition-colors duration-300 hover:bg-white/5 hover:text-[#d7b878]!"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
