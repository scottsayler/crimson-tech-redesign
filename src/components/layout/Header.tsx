"use client";

import Link from "next/link";
import { useState } from "react";
import { ctaNav, primaryNav, type NavItem } from "@/content/navigation";
import {
  RESEARCH_TYPES,
  getResearchHubPath,
  researchTypeLabels,
} from "@/content/research";
import { solutions } from "@/content/solutions";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";

type DropdownType = "advisory" | "research";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownType | null>(null);

  function renderDropdown(childType: DropdownType) {
    if (childType === "advisory") {
      return (
        <>
          {solutions.map((child) => (
            <Link
              key={child.slug}
              href={`/solutions/${child.slug}`}
              className="block rounded-md px-3 py-2 hover:bg-stone-50"
            >
              <span className="block text-sm font-medium text-ink">{child.title}</span>
              <span className="mt-0.5 block text-xs text-ink-muted line-clamp-1">
                {child.shortDescription}
              </span>
            </Link>
          ))}
          <div className="mt-2 border-t border-stone-100 pt-2">
            <Link
              href="/decision-center"
              className="block rounded-md px-3 py-2 hover:bg-stone-50"
            >
              <span className="block text-sm font-medium text-ink">Decision Center</span>
              <span className="mt-0.5 block text-xs text-ink-muted line-clamp-1">
                Assessments and decision tools
              </span>
            </Link>
            <Link href="/crimson-cx" className="block rounded-md px-3 py-2 hover:bg-stone-50">
              <span className="block text-sm font-medium text-ink">Crimson CX</span>
              <span className="mt-0.5 block text-xs text-ink-muted line-clamp-1">
                Specialized financial services practice
              </span>
            </Link>
          </div>
        </>
      );
    }

    return (
      <>
        <Link href="/research/topics" className="block rounded-md px-3 py-2 hover:bg-stone-50">
          <span className="block text-sm font-medium text-ink">Decision areas</span>
          <span className="mt-0.5 block text-xs text-ink-muted line-clamp-1">
            Topic hubs that group related research
          </span>
        </Link>
        <div className="my-2 border-t border-stone-100" />
        {RESEARCH_TYPES.map((researchType) => (
          <Link
            key={researchType}
            href={getResearchHubPath(researchType)}
            className="block rounded-md px-3 py-2 hover:bg-stone-50"
          >
            <span className="block text-sm font-medium text-ink">
              {researchTypeLabels[researchType]}
            </span>
          </Link>
        ))}
      </>
    );
  }

  function renderMobileChildren(childType: DropdownType) {
    if (childType === "advisory") {
      return (
        <>
          {solutions.map((child) => (
            <Link
              key={child.slug}
              href={`/solutions/${child.slug}`}
              className="block py-1 text-sm text-ink-muted"
              onClick={() => setMobileOpen(false)}
            >
              {child.title}
            </Link>
          ))}
          <Link
            href="/decision-center"
            className="block py-1 text-sm text-ink-muted"
            onClick={() => setMobileOpen(false)}
          >
            Decision Center
          </Link>
          <Link
            href="/crimson-cx"
            className="block py-1 text-sm text-ink-muted"
            onClick={() => setMobileOpen(false)}
          >
            Crimson CX
          </Link>
        </>
      );
    }

    return (
      <>
        <Link
          href="/research/topics"
          className="block py-1 text-sm font-medium text-ink"
          onClick={() => setMobileOpen(false)}
        >
          Decision areas
        </Link>
        {RESEARCH_TYPES.map((researchType) => (
          <Link
            key={researchType}
            href={getResearchHubPath(researchType)}
            className="block py-1 text-sm text-ink-muted"
            onClick={() => setMobileOpen(false)}
          >
            {researchTypeLabels[researchType]}
          </Link>
        ))}
      </>
    );
  }

  function renderDesktopItem(item: NavItem) {
    if (!item.children) {
      return (
        <Link
          key={item.label}
          href={item.href}
          className="rounded-md px-2 py-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
        >
          {item.label}
        </Link>
      );
    }

    const childType = item.children;
    const open = openDropdown === childType;
    const panelId = `nav-panel-${childType}`;

    return (
      <div
        key={item.label}
        className="relative"
        onMouseEnter={() => setOpenDropdown(childType)}
        onMouseLeave={(event) => {
          if (!event.currentTarget.contains(document.activeElement)) {
            setOpenDropdown(null);
          }
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setOpenDropdown(null);
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setOpenDropdown(null);
            const trigger = event.currentTarget.querySelector("a");
            if (trigger instanceof HTMLElement) trigger.focus();
          }
        }}
      >
        <Link
          href={item.href}
          className="rounded-md px-2 py-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
          aria-expanded={open}
          aria-controls={panelId}
          aria-haspopup="true"
          onFocus={() => setOpenDropdown(childType)}
        >
          {item.label}
        </Link>
        {open ? (
          <div id={panelId} className="absolute left-0 top-full z-50 w-80 pt-2">
            <div className="max-h-[70vh] overflow-y-auto rounded-lg border border-stone-200 bg-white p-4 shadow-lg">
              {renderDropdown(childType)}
              <Link
                href={item.href}
                className="mt-2 block border-t border-stone-100 px-3 pt-3 text-sm font-medium text-crimson hover:text-crimson-dark"
              >
                View all {item.label.toLowerCase()} →
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
          {primaryNav.map((item) => renderDesktopItem(item))}
          <Button
            href={ctaNav.href}
            className="ml-3 !px-4 !py-2 text-sm"
            analyticsEvent="contact_cta_click"
            analyticsCtaLocation="header_desktop"
          >
            {ctaNav.label}
          </Button>
        </nav>

        <button
          type="button"
          className="rounded-md p-2 text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson/30 lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen ? (
        <div id="mobile-nav" className="border-t border-stone-200 bg-white lg:hidden">
          <div className="px-6 py-4">
            <Button
              href={ctaNav.href}
              className="mb-4 w-full"
              analyticsEvent="contact_cta_click"
              analyticsCtaLocation="header_mobile"
            >
              {ctaNav.label}
            </Button>
            {primaryNav.map((item) => (
              <div key={item.label} className="border-b border-stone-100 py-3">
                <Link
                  href={item.href}
                  className="block text-base font-medium text-ink"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
                {item.children ? (
                  <div className="mt-2 space-y-1 pl-4">{renderMobileChildren(item.children)}</div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
