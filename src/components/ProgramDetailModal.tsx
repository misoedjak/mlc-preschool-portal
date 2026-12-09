"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, CheckCircle2, Clock, Users, X } from "lucide-react";
import { ProgramItem } from "@/lib/programs";
import { useLanguage } from "@/lib/i18n";
import { assetPath } from "@/lib/assetPath";

interface ProgramDetailModalProps {
  program: ProgramItem | null;
  onClose: () => void;
}

export function ProgramDetailModal({ program, onClose }: ProgramDetailModalProps) {
  const { lang, t } = useLanguage();

  useEffect(() => {
    if (!program) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [program, onClose]);

  if (!program) return null;

  const accentBg =
    program.accent === "olive"
      ? "bg-olive"
      : program.accent === "caramel"
      ? "bg-caramel"
      : "bg-coral";
  const accentText =
    program.accent === "olive"
      ? "text-olive"
      : program.accent === "caramel"
      ? "text-caramel"
      : "text-coral";
  const accentPill =
    program.accent === "olive"
      ? "bg-olive-soft text-olive"
      : program.accent === "caramel"
      ? "bg-caramel-soft text-caramel"
      : "bg-coral-soft text-coral";

  const bookletImg = assetPath(
    `/images/booklet/page-${String(program.bookletPage).padStart(2, "0")}.jpg`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="program-modal-title"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-paper shadow-2xl md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-paper/90 text-espresso shadow-sm hover:bg-butter"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left: Official Illustrated Booklet Poster Page */}
        <div className="flex flex-col items-center justify-center bg-cream p-5 sm:p-6">
          <div className="w-full max-w-xs overflow-hidden rounded-2xl bg-paper shadow-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={bookletImg}
              alt={`${program.name} official MLC booklet page`}
              className="block h-auto w-full"
            />
          </div>
          <Link
            href="/booklet"
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-ink-soft hover:text-coral"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>
              {t(
                `Lihat Halaman ${program.bookletPage} di Digital Booklet`,
                `View Page ${program.bookletPage} in Digital Booklet`
              )}
            </span>
          </Link>
        </div>

        {/* Right: Scannable Details & Book Trial CTA */}
        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <span
              className={`inline-block rounded-full px-3.5 py-1 text-xs font-bold ${accentPill}`}
            >
              {lang === "id" ? program.ageId : program.ageEn}
            </span>

            <h3
              id="program-modal-title"
              className={`font-display mt-3 text-2xl font-bold sm:text-3xl ${accentText}`}
            >
              {program.name}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              {lang === "id" ? program.summaryId : program.summaryEn}
            </p>

            {/* 3 Quick Stat Tiles */}
            <div className="mt-5 grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-xl bg-cream px-2 py-2.5">
                <span className={`block text-[11px] font-bold ${accentText}`}>
                  {t("Frekuensi", "Frequency")}
                </span>
                <span className="mt-0.5 block text-xs font-bold text-espresso">
                  {(lang === "id" ? program.frequencyId : program.frequencyEn)
                    .split("(")[0]
                    .trim()}
                </span>
              </div>
              <div className="rounded-xl bg-cream px-2 py-2.5">
                <span className={`block text-[11px] font-bold ${accentText}`}>
                  {t("Kapasitas", "Class Size")}
                </span>
                <span className="mt-0.5 inline-flex items-center gap-1 text-xs font-bold text-espresso">
                  <Users className="h-3 w-3 text-ink-soft" />
                  {(lang === "id" ? program.classSizeId : program.classSizeEn)
                    .replace("/Kelas", "")
                    .replace("/Class", "")}
                </span>
              </div>
              <div className="rounded-xl bg-cream px-2 py-2.5">
                <span className={`block text-[11px] font-bold ${accentText}`}>
                  {t("Durasi", "Duration")}
                </span>
                <span className="mt-0.5 inline-flex items-center gap-1 text-xs font-bold text-espresso">
                  <Clock className="h-3 w-3 text-ink-soft" />
                  {(lang === "id" ? program.durationId : program.durationEn)
                    .replace("/Sesi", "")
                    .replace("/Session", "")}
                </span>
              </div>
            </div>

            {/* Schedule Chips */}
            <div className="mt-4 space-y-2.5 text-xs">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className={`font-bold ${accentText}`}>
                  {t("Hari:", "Days:")}
                </span>
                {(lang === "id" ? program.scheduleId : program.scheduleEn)
                  .split("·")
                  .map((day) => (
                    <span
                      key={day}
                      className="rounded-full bg-cream px-3 py-1 font-medium text-espresso"
                    >
                      {day.trim()}
                    </span>
                  ))}
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className={`font-bold ${accentText}`}>
                  {t("Jam:", "Times:")}
                </span>
                {(lang === "id" ? program.sessionsId : program.sessionsEn)
                  .split("·")
                  .map((slot) => (
                    <span
                      key={slot}
                      className={`rounded-full px-3 py-1 font-semibold ${accentPill}`}
                    >
                      {slot.trim()}
                    </span>
                  ))}
              </div>
            </div>

            {/* Focus Areas */}
            <ul className="mt-5 space-y-1.5 border-t border-border-warm/80 pt-4 text-xs text-ink-soft">
              {(lang === "id" ? program.focusId : program.focusEn).map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${accentText}`} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-warm/80 pt-5">
            <div>
              <span className="block text-xs text-ink-soft">
                {t("Biaya Program", "Program Fee")}
              </span>
              <span className="font-display text-xl font-bold text-espresso">
                {lang === "id" ? program.sppFeeId : program.sppFeeEn}
              </span>
              {program.registrationFee ? (
                <span className="ml-2 text-xs font-medium text-caramel">
                  ({t("Daftar", "Reg.")} {program.registrationFee})
                </span>
              ) : null}
            </div>
            <Link
              href={`/trial?program=${encodeURIComponent(program.name)}`}
              className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-bold text-paper transition-opacity hover:opacity-90 ${accentBg}`}
            >
              <span>{t("Daftar Trial Class", "Book Trial Class")}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
