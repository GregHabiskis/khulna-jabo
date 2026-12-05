"use client";

import { useEffect, useRef, useState } from "react";
import { Button, buttonVariants, Link } from "@heroui/react";
import { Menu, MessageCircle, Motorbike, Phone, X } from "lucide-react";
import { site as defaultSite, type Site } from "@/config/site";
import defaultCopy from "../../../content/site/navbar.json";

export default function Navbar({
  copy = defaultCopy,
  site = defaultSite,
}: { copy?: typeof defaultCopy; site?: Site } = {}) {
  const navLinks = [
    { label: site.labels.howItWorks, href: "#how-it-works" },
    { label: site.labels.fares, href: "#fares" },
    { label: site.labels.coverage, href: "#coverage" },
    { label: site.labels.safety, href: "#safety" },
    { label: site.labels.faq, href: "#faq" },
  ];
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    function handleResize() {
      if (window.innerWidth >= 1024) setOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur-xl">
      <div className="relative mx-auto flex h-16 max-w-6xl items-center gap-3 px-5 sm:h-[4.5rem] sm:px-8">
        <a
          href="#main"
          className="flex shrink-0 items-center gap-2.5 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <span className="flex size-9 items-center justify-center rounded-2xl bg-accent text-accent-foreground shadow-[var(--raised-shadow)]">
            <Motorbike className="size-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col">
            <span className="text-[15px] font-semibold leading-none tracking-tight">
              {site.name}
            </span>
            <span className="mt-1 hidden text-[11px] font-medium leading-none text-muted sm:block">
              {site.tagline}
            </span>
          </span>
        </a>

        <nav
          aria-label={copy.mainNavigationLabel}
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-default hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link
            href={site.phone.call}
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-muted no-underline hover:bg-default hover:text-foreground hover:no-underline md:inline-flex"
          >
            <Phone className="size-4" aria-hidden="true" />
            <span className="hidden xl:inline">{site.phone.display}</span>
            <span className="xl:hidden">{site.labels.call}</span>
          </Link>

          <a
            href="#book"
            className={buttonVariants({ size: "sm", className: "font-medium" })}
          >
            {site.labels.book}
          </a>

          <Button
            ref={menuButtonRef}
            isIconOnly
            size="sm"
            variant="secondary"
            className="lg:hidden"
            aria-label={open ? copy.closeMenuLabel : copy.openMenuLabel}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onPress={() => setOpen((value) => !value)}
          >
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </Button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="border-t border-border/80 bg-background px-5 pb-5 pt-3 lg:hidden"
        >
          <nav aria-label={copy.mobileNavigationLabel} className="grid gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-center text-base font-medium text-foreground transition-colors hover:bg-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 grid gap-1 border-t border-border/70 pt-4">
            <Link
              href={site.phone.call}
              className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-foreground no-underline hover:bg-default hover:no-underline"
            >
              <Phone className="size-4 text-muted" aria-hidden="true" />
              {site.phone.display}
            </Link>
            <Link
              href={site.phone.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-foreground no-underline hover:bg-default hover:no-underline"
            >
              <MessageCircle className="size-4 text-muted" aria-hidden="true" />
              {site.labels.whatsapp}
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
