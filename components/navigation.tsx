"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { name: "About", href: "#home" },
   { name: "Education", href: "#education" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("home");

  // highlight active section on scroll
  useEffect(() => {
    const onScroll = () => {
      const ids = ["home", "skills", "education", "projects", "contact"];
      const y = window.scrollY + 120; // offset for fixed nav
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (y >= top && y < bottom) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center px-4 sm:px-6">
        {/* Brand (left) */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            go("#home");
          }}
          className="select-none bg-gradient-to-r from-blue-400 via-blue-200 to-fuchsia-400 bg-clip-text text-xl font-semibold text-transparent hover:opacity-90"
        >
          Ushan&nbsp;Fernando
        </a>

        {/* Links (right) */}
        <div className="ml-auto hidden items-center gap-10 md:flex">
          {navItems.map((item) => {
            const isActive = active === item.href.slice(1);
            return (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  go(item.href);
                }}
                className={`relative text-[15px] lg:text-[16px] font-medium transition-colors ${
                  isActive ? "text-blue-400" : "text-zinc-300 hover:text-white"
                }`}
              >
                {item.name}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 right-0 mx-auto h-0.5 w-7 rounded-full bg-blue-400" />
                )}
              </a>
            );
          })}
        </div>

        {/* Hamburger (shown when links don't fit / small screens) */}
        <button
          className="ml-3 rounded-md p-2 text-zinc-300 hover:bg-zinc-800 md:hidden"
          onClick={() => setIsOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Dropdown panel (mobile) */}
      {isOpen && (
        <div className="border-t border-white/10 bg-black/95 md:hidden">
          <div className="mx-2 my-2 flex flex-col">
            {navItems.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    go(item.href);
                  }}
                  className={`rounded-md px-3 py-2 text-base font-medium transition ${
                    isActive
                      ? "bg-blue-500/20 text-blue-400"
                      : "text-zinc-300 hover:bg-zinc-800 hover:text-white"
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
