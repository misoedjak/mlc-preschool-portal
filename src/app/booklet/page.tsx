"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Columns2,
  ExternalLink,
  Square,
} from "lucide-react";
import { BrandHeader } from "@/components/BrandHeader";
import { useLanguage } from "@/lib/i18n";
import { assetPath } from "@/lib/assetPath";
import { MLC_OFFICIAL_LINKS } from "@/lib/programs";

const TOTAL_PAGES = 33;

const CHAPTERS = [
  { labelId: "Sampul", labelEn: "Cover", page: 1 },
  { labelId: "Discover MLC", labelEn: "Discover MLC", page: 3 },
  { labelId: "Program Reguler", labelEn: "Regular Program", page: 7 },
  { labelId: "After School", labelEn: "After School", page: 12 },
  { labelId: "Beyond Class", labelEn: "Beyond Class", page: 17 },
  { labelId: "MLC Funzones", labelEn: "MLC Funzones", page: 21 },
  { labelId: "Bundle of Joy", labelEn: "Bundle of Joy", page: 25 },
  { labelId: "Kontak & Lokasi", labelEn: "Stay in The Loop", page: 29 },
];

function pageSrc(pageNum: number) {
  return assetPath(`/images/booklet/page-${String(pageNum).padStart(2, "0")}.jpg`);
}

export default function BookletPage() {
  const { lang, t } = useLanguage();
  // currentPage is 1-based; in spread mode on desktop: 1 alone, then [2,3], [4,5], ..., [32,33]
  const [currentPage, setCurrentPage] = useState(1);
  const [spreadMode, setSpreadMode] = useState(true);
  const [isFlipping, setIsFlipping] = useState(false);

  const normalizeForSpread = useCallback((page: number, useSpread: boolean) => {
    const clamped = Math.max(1, Math.min(TOTAL_PAGES, page));
    if (!useSpread || clamped === 1) return clamped;
    // Left page of an open book spread is always even (2, 4, 6, ..., 32)
    return clamped % 2 === 0 ? clamped : clamped - 1;
  }, []);

  const goToPage = useCallback(
    (target: number) => {
      const next = normalizeForSpread(target, spreadMode);
      if (next === currentPage) return;
      setIsFlipping(true);
      setCurrentPage(next);
      setTimeout(() => setIsFlipping(false), 180);
    },
    [currentPage, spreadMode, normalizeForSpread]
  );

  const handlePrev = useCallback(() => {
    if (currentPage <= 1) return;
    if (spreadMode) {
      goToPage(currentPage === 2 ? 1 : currentPage - 2);
    } else {
      goToPage(currentPage - 1);
    }
  }, [currentPage, spreadMode, goToPage]);

  const handleNext = useCallback(() => {
    if (spreadMode) {
      if (currentPage === 1) goToPage(2);
      else if (currentPage + 2 <= TOTAL_PAGES) goToPage(currentPage + 2);
    } else if (currentPage < TOTAL_PAGES) {
      goToPage(currentPage + 1);
    }
  }, [currentPage, spreadMode, goToPage]);

  // Keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") handleNext();
      else if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleNext, handlePrev]);

  const showTwoPages = spreadMode && currentPage > 1 && currentPage < TOTAL_PAGES;
  const rightPage = showTwoPages ? currentPage + 1 : null;

  const canPrev = currentPage > 1;
  const canNext = spreadMode
    ? currentPage === 1 || currentPage + 2 <= TOTAL_PAGES
    : currentPage < TOTAL_PAGES;

  return (
    <div className="min-h-screen bg-cream/70 text-espresso">
      <BrandHeader variant="public" />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {/* Top Bar */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-soft hover:text-espresso"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{t("Kembali ke Beranda", "Back to Home")}</span>
            </Link>
            <h1 className="font-display mt-2 flex items-center gap-2.5 text-2xl font-bold text-espresso sm:text-3xl">
              <BookOpen className="h-6 w-6 text-coral" />
              <span>
                MLC&apos;s 101 <span className="text-coral">Booklet.</span>
              </span>
            </h1>
            <p className="mt-0.5 text-xs text-ink-soft sm:text-sm">
              {t(
                "Geser atau gunakan tombol panah untuk membalik halaman seperti buku digital.",
                "Use the arrows or keyboard keys to flip through MLC's official booklet like a book."
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Desktop Spread / Single Page Toggle */}
            <div className="hidden items-center rounded-full bg-paper p-1 md:inline-flex">
              <button
                type="button"
                onClick={() => {
                  setSpreadMode(true);
                  setCurrentPage((p) => normalizeForSpread(p, true));
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  spreadMode
                    ? "bg-espresso text-paper"
                    : "text-ink-soft hover:text-espresso"
                }`}
              >
                <Columns2 className="h-3.5 w-3.5" />
                <span>{t("2 Halaman (Buku)", "2-Page Book")}</span>
              </button>
              <button
                type="button"
                onClick={() => setSpreadMode(false)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  !spreadMode
                    ? "bg-espresso text-paper"
                    : "text-ink-soft hover:text-espresso"
                }`}
              >
                <Square className="h-3.5 w-3.5" />
                <span>{t("1 Halaman", "Single Page")}</span>
              </button>
            </div>

            <a
              href={MLC_OFFICIAL_LINKS.booklet}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-paper px-4 py-2 text-xs font-semibold text-espresso hover:bg-butter transition-colors"
            >
              <span>{t("Unduh PDF Asli", "Original PDF")}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Chapter Quick-Jump Pills */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {CHAPTERS.map((ch) => {
            const targetNorm = normalizeForSpread(ch.page, spreadMode);
            const isCurrent =
              currentPage === ch.page ||
              (showTwoPages && (currentPage === ch.page || rightPage === ch.page)) ||
              currentPage === targetNorm;
            return (
              <button
                key={ch.page}
                type="button"
                onClick={() => goToPage(ch.page)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  isCurrent
                    ? "bg-coral text-paper"
                    : "bg-paper text-ink-soft hover:text-espresso"
                }`}
              >
                {lang === "id" ? ch.labelId : ch.labelEn}
              </button>
            );
          })}
        </div>

        {/* Interactive Book Stage */}
        <section className="mt-6 flex flex-col items-center">
          <div className="relative flex w-full items-center justify-center gap-3 sm:gap-5">
            {/* Prev Button */}
            <button
              type="button"
              onClick={handlePrev}
              disabled={!canPrev}
              aria-label={t("Halaman sebelumnya", "Previous page")}
              className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-paper text-espresso shadow-sm transition-colors hover:bg-coral hover:text-paper disabled:cursor-not-allowed disabled:opacity-35 sm:inline-flex"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Open Book Container */}
            <div
              className={`relative overflow-hidden rounded-2xl bg-paper shadow-xl transition-opacity duration-200 ${
                isFlipping ? "opacity-75" : "opacity-100"
              } ${
                showTwoPages
                  ? "grid w-full max-w-4xl grid-cols-1 md:grid-cols-2"
                  : "w-full max-w-md sm:max-w-lg"
              }`}
            >
              {/* Left / Single Page */}
              <div className="relative bg-paper">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={pageSrc(currentPage)}
                  alt={`MLC Booklet Page ${currentPage}`}
                  className="block h-auto w-full select-none"
                />
                {showTwoPages ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 hidden w-8 bg-gradient-to-l from-espresso/15 to-transparent md:block"
                  />
                ) : null}
              </div>

              {/* Right Page (Desktop Book Spread) */}
              {rightPage ? (
                <div className="relative hidden bg-paper md:block">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-espresso/15 to-transparent"
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={pageSrc(rightPage)}
                    alt={`MLC Booklet Page ${rightPage}`}
                    className="block h-auto w-full select-none"
                  />
                </div>
              ) : null}
            </div>

            {/* Next Button */}
            <button
              type="button"
              onClick={handleNext}
              disabled={!canNext}
              aria-label={t("Halaman berikutnya", "Next page")}
              className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-paper text-espresso shadow-sm transition-colors hover:bg-coral hover:text-paper disabled:cursor-not-allowed disabled:opacity-35 sm:inline-flex"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* Bottom Controls & Page Indicator (works smoothly on mobile & desktop) */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              disabled={!canPrev}
              className="inline-flex items-center gap-1.5 rounded-full bg-paper px-5 py-2.5 text-sm font-semibold text-espresso hover:bg-butter disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>{t("Sebelumnya", "Previous")}</span>
            </button>

            <span className="rounded-full bg-butter px-4 py-2 text-xs font-bold text-espresso">
              {showTwoPages
                ? `${t("Halaman", "Pages")} ${currentPage}–${rightPage} / ${TOTAL_PAGES}`
                : `${t("Halaman", "Page")} ${currentPage} / ${TOTAL_PAGES}`}
            </span>

            <button
              type="button"
              onClick={handleNext}
              disabled={!canNext}
              className="inline-flex items-center gap-1.5 rounded-full bg-coral px-5 py-2.5 text-sm font-semibold text-paper hover:bg-coral-hover disabled:opacity-40"
            >
              <span>{t("Berikutnya", "Next")}</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
