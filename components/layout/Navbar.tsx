"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Sun, Moon } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/providers/ThemeProvider";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  {
    href: "/solutions",
    label: "Solutions",
    children: [
      { href: "/solutions#portfolio",    label: "Portfolio Management" },
      { href: "/solutions#fixed-income", label: "Fixed Income Strategies" },
      { href: "/solutions#equities",     label: "Equities & Growth" },
      { href: "/solutions#alternatives", label: "Alternative Investments" },
      { href: "/solutions#treasury",     label: "Treasury & Liquidity" },
    ],
  },
  { href: "/approach",    label: "Our Approach" },
  { href: "/insights",    label: "Insights" },
  { href: "/governance",  label: "Governance & Risk" },
  { href: "/contact",     label: "Contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled]       = useState(false);
  const [isMobileOpen, setIsMobileOpen]   = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname  = usePathname();
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const toggleTheme = () =>
    setTheme(resolvedTheme === "dark" ? "light" : "dark");

  /* ─── derived states ─── */
  const onHero   = !isScrolled && !isMobileOpen;   // transparent/dark hero bg
  const navBg    = isScrolled || isMobileOpen
    ? "bg-white/96 dark:bg-sovereign-900/96 backdrop-blur-md shadow-sm border-b border-border/50"
    : "bg-transparent";

  const linkBase = cn(
    "px-3 py-2 text-sm font-semibold rounded-md transition-colors duration-150"
  );
  const linkColor = onHero
    ? "text-white/85 hover:text-white"
    : "text-foreground/75 hover:text-sovereign dark:text-white/70 dark:hover:text-white";

  const activeLink = onHero
    ? "text-white font-bold"
    : "text-sovereign dark:text-sovereign-300 font-bold";

  return (
    <header className={cn("fixed top-0 left-0 right-0 z-50 transition-all duration-300", navBg)}>
      <nav className="container-site">
        <div className="flex items-center justify-between h-[72px] lg:h-20">

          {/* ── Logo ── */}
          <Link
            href="/"
            className="flex items-center"
            aria-label="Invest Trust Asset Management — Home"
          >
            <Image
              src="/logo.png"
              alt="Invest Trust Asset Management"
              width={180}
              height={48}
              className="h-10 w-auto object-contain"
              priority
            />
          </Link>

          {/* ── Desktop nav links ── */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(link.href)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    className={cn(
                      linkBase,
                      linkColor,
                      pathname.startsWith(link.href) && activeLink,
                      "flex items-center gap-1"
                    )}
                  >
                    {link.label}
                    <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                  </button>

                  <AnimatePresence>
                    {activeDropdown === link.href && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 mt-1.5 w-58 bg-white dark:bg-sovereign-900 rounded-xl shadow-sovereign border border-border/50 py-2 overflow-hidden min-w-[220px]"
                      >
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="flex items-center px-4 py-2.5 text-sm text-foreground/75 dark:text-white/65 hover:text-sovereign dark:hover:text-white hover:bg-sovereign/5 dark:hover:bg-white/5 transition-colors"
                          >
                            <span className="w-1 h-1 rounded-full bg-sovereign/30 dark:bg-sovereign-300/40 mr-2.5 shrink-0" />
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    linkBase,
                    linkColor,
                    pathname === link.href && activeLink
                  )}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* ── Right actions ── */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className={cn(
                "p-2 rounded-md transition-colors",
                onHero
                  ? "text-white/60 hover:text-white"
                  : "text-foreground/50 hover:text-foreground hover:bg-muted dark:text-white/40 dark:hover:text-white"
              )}
              aria-label="Toggle colour theme"
            >
              {resolvedTheme === "dark"
                ? <Sun  className="w-4 h-4" />
                : <Moon className="w-4 h-4" />}
            </button>

            <Link
              href="/consultation"
              className={cn(
                "px-5 py-2.5 text-sm font-bold rounded-lg transition-all duration-200 tracking-wide",
                onHero
                  ? "bg-white text-sovereign hover:bg-white/90 shadow-md"
                  : "bg-sovereign text-white hover:bg-sovereign-700 shadow-sovereign/20 shadow-sm"
              )}
            >
              Book a Consultation
            </Link>
          </div>

          {/* ── Mobile controls ── */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className={cn(
                "p-2 rounded-md transition-colors",
                onHero
                  ? "text-white/60 hover:text-white"
                  : "text-foreground/50 hover:text-foreground"
              )}
              aria-label="Toggle colour theme"
            >
              {resolvedTheme === "dark"
                ? <Sun className="w-4 h-4" />
                : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className={cn(
                "p-2 rounded-md transition-colors",
                onHero
                  ? "text-white hover:text-white/80"
                  : "text-foreground/75 hover:text-foreground"
              )}
              aria-label="Toggle mobile menu"
              aria-expanded={isMobileOpen}
            >
              {isMobileOpen
                ? <X    className="w-5 h-5" />
                : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile menu ── */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white dark:bg-sovereign-900 border-t border-border/50 overflow-hidden"
          >
            <div className="container-site py-4 space-y-0.5">
              {navLinks.map((link) => (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "block px-4 py-3 text-sm font-semibold rounded-lg transition-colors",
                      pathname === link.href
                        ? "bg-sovereign/10 text-sovereign dark:text-sovereign-300 dark:bg-sovereign/20"
                        : "text-foreground/70 hover:text-sovereign dark:text-white/65 dark:hover:text-white hover:bg-muted"
                    )}
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <div className="ml-4 mt-0.5 space-y-0.5 mb-1">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="flex items-center px-4 py-2 text-sm text-foreground/55 dark:text-white/45 hover:text-sovereign dark:hover:text-white hover:bg-muted rounded-lg transition-colors"
                        >
                          <span className="w-1 h-1 rounded-full bg-sovereign/30 mr-2.5 shrink-0" />
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-4 border-t border-border/40">
                <Link
                  href="/consultation"
                  className="block w-full text-center px-5 py-3 bg-sovereign text-white text-sm font-bold rounded-lg hover:bg-sovereign-700 transition-colors tracking-wide"
                >
                  Book a Consultation
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
