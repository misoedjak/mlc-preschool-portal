"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { assetPath } from "@/lib/assetPath";

interface BrandHeaderProps {
  variant?: "public" | "portal";
  portalLabel?: string;
  userName?: string;
  onLogout?: () => void;
}

export function BrandHeader({
  variant = "public",
  portalLabel,
  userName,
  onLogout,
}: BrandHeaderProps) {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border-warm/80 bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src={assetPath("/images/mlc/mlc-logo-color.png")}
            alt="MLC Preschool logo"
            width={36}
            height={46}
            unoptimized
            className="h-9 w-auto object-contain"
          />
          <div className="leading-tight">
            <span className="font-display block text-base font-semibold tracking-tight text-espresso">
              MLC Preschool
            </span>
            {portalLabel ? (
              <span className="block text-xs text-ink-soft">{portalLabel}</span>
            ) : null}
          </div>
        </Link>

        {variant === "public" ? (
          <nav className="hidden items-center gap-7 text-sm font-medium text-ink-soft md:flex">
            <Link href="/#programs" className="hover:text-espresso transition-colors">
              {t("Program", "Programs")}
            </Link>
            <Link href="/#funzones" className="hover:text-espresso transition-colors">
              {t("Fasilitas", "Funzones")}
            </Link>
            <Link href="/#bundles" className="hover:text-espresso transition-colors">
              {t("Promo", "Bundles")}
            </Link>
            <Link href="/booklet" className="hover:text-coral transition-colors font-semibold text-espresso">
              Booklet
            </Link>
            <Link href="/#hub" className="hover:text-espresso transition-colors">
              {t("Kontak", "Contact")}
            </Link>
          </nav>
        ) : null}

        <div className="flex items-center gap-2.5">
          <div
            className="inline-flex items-center rounded-full bg-cream p-0.5 text-xs font-semibold"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang("id")}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                lang === "id"
                  ? "bg-espresso text-paper"
                  : "text-ink-soft hover:text-espresso"
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                lang === "en"
                  ? "bg-espresso text-paper"
                  : "text-ink-soft hover:text-espresso"
              }`}
            >
              EN
            </button>
          </div>

          {variant === "public" ? (
            <>
              <Link
                href="/login"
                className="hidden rounded-full bg-coral px-4 py-2 text-sm font-semibold text-paper hover:bg-coral-hover transition-colors sm:inline-flex"
              >
                {t("Masuk Portal", "Portal Login")}
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-cream text-espresso md:hidden"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </>
          ) : (
            <div className="flex items-center gap-3">
              {userName ? (
                <span className="hidden text-sm text-ink-soft sm:inline">
                  {userName}
                </span>
              ) : null}
              {onLogout ? (
                <button
                  type="button"
                  onClick={onLogout}
                  className="rounded-full bg-cream px-3.5 py-1.5 text-xs font-semibold text-espresso hover:bg-butter transition-colors"
                >
                  {t("Keluar", "Sign Out")}
                </button>
              ) : null}
            </div>
          )}
        </div>
      </div>

      {variant === "public" && mobileOpen ? (
        <div className="border-t border-border-warm bg-paper px-5 py-5 md:hidden">
          <div className="flex flex-col gap-3.5 text-sm font-medium text-espresso">
            <Link href="/#programs" onClick={() => setMobileOpen(false)}>
              {t("Program & Biaya", "Programs & Tuition")}
            </Link>
            <Link href="/#funzones" onClick={() => setMobileOpen(false)}>
              {t("Fasilitas Funzones", "MLC Funzones")}
            </Link>
            <Link href="/#bundles" onClick={() => setMobileOpen(false)}>
              {t("Bundle of Joy", "Bundle of Joy")}
            </Link>
            <Link href="/booklet" onClick={() => setMobileOpen(false)} className="text-coral font-semibold">
              MLC&apos;s 101 Booklet
            </Link>
            <Link href="/#hub" onClick={() => setMobileOpen(false)}>
              {t("Kontak", "Contact")}
            </Link>
            <div className="flex gap-2.5 pt-2">
              <Link
                href="/trial"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-full bg-cream px-4 py-2.5 text-center text-sm font-semibold text-espresso"
              >
                {t("Daftar Trial", "Book Trial")}
              </Link>
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="flex-1 rounded-full bg-coral px-4 py-2.5 text-center text-sm font-semibold text-paper"
              >
                {t("Masuk Portal", "Portal Login")}
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
