"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  Camera,
  Mail,
  MapPin,
  MessageCircle,
  Star,
} from "lucide-react";
import { BrandHeader } from "@/components/BrandHeader";
import { DoodleStar, PaperDaisy } from "@/components/MlcDecor";
import { useLanguage } from "@/lib/i18n";
import { assetPath } from "@/lib/assetPath";
import {
  BUNDLE_OF_JOY,
  MLC_FUNZONES,
  MLC_OFFICIAL_LINKS,
  MLC_PROGRAMS,
} from "@/lib/programs";

const WELLBEING_PILLARS = [
  { id: "Cognitive", idLabel: "Kognitif", enLabel: "Cognitive" },
  { id: "Emotional", idLabel: "Emosional", enLabel: "Emotional" },
  { id: "Physical", idLabel: "Fisik", enLabel: "Physical" },
  { id: "Social", idLabel: "Sosial", enLabel: "Social" },
  { id: "Spiritual", idLabel: "Spiritual", enLabel: "Spiritual" },
];

export default function HomePage() {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<"regular" | "afterschool" | "beyond">(
    "regular"
  );

  const filteredPrograms = MLC_PROGRAMS.filter((p) => p.category === activeTab);

  return (
    <div className="min-h-screen bg-paper text-espresso">
      <BrandHeader variant="public" />

      <main>
        {/* HERO — Expansive, centered editorial focus on subtle warm graph-paper with gentle floating MLC daisies */}
        <section className="relative overflow-hidden bg-mlc-grid py-14 sm:py-20">
          {/* Animated paper-cutout daisies & hand-drawn stars (calm, non-intrusive corners) */}
          <div className="pointer-events-none hidden lg:block">
            <PaperDaisy
              petalColor="coral"
              className="animate-mlc-float absolute left-10 top-16 h-24 w-24 opacity-95"
            />
            <DoodleStar className="animate-mlc-twinkle absolute left-32 top-52 h-9 w-9 opacity-60" />
            <PaperDaisy
              petalColor="olive"
              className="animate-mlc-float-alt absolute right-12 top-20 h-28 w-28 opacity-95"
            />
            <PaperDaisy
              petalColor="caramel"
              className="animate-mlc-float absolute bottom-20 right-28 h-20 w-20 opacity-90"
            />
            <DoodleStar className="animate-mlc-twinkle absolute bottom-24 left-24 h-8 w-8 opacity-55" />
          </div>

          <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-sm font-semibold text-ink-soft">
              <Star className="h-4 w-4 fill-caramel text-caramel" />
              <span>
                4,9 / 5 {t("Google · Jatikramat, Bekasi", "Google · Jatikramat, Bekasi")}
              </span>
            </div>

            <h1 className="font-display mx-auto mt-7 max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight text-espresso sm:text-6xl lg:text-[68px]">
              Learning with <span className="text-coral">Care</span>, Growing with{" "}
              <span className="text-olive">Character.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">
              {t(
                "Ruang tumbuh kembang anak usia dini di Bekasi dengan kelas kecil, pendekatan hangat, dan portal absensi transparan untuk orang tua.",
                "A warm early-childhood learning center in Bekasi with small classes, holistic care, and a transparent attendance portal for parents."
              )}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/trial"
                className="rounded-full bg-coral px-8 py-4 text-base font-semibold text-paper hover:bg-coral-hover transition-colors"
              >
                {t("Daftar Trial Class", "Book Trial Class")}
              </Link>
              <Link
                href="/login"
                className="rounded-full bg-paper px-8 py-4 text-base font-semibold text-espresso hover:bg-butter transition-colors"
              >
                {t("Masuk Portal Absensi", "Open Attendance Portal")}
              </Link>
            </div>
          </div>

          {/* Clean Borderless 3-Photo Strip */}
          <div className="mx-auto mt-10 max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-paper">
                <Image
                  src={assetPath("/images/mlc/receptionist.jpg")}
                  alt="Marbel Learning Center Receptionist"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-paper">
                <Image
                  src={assetPath("/images/mlc/playground.jpg")}
                  alt="MLC Preschool Indoor Playground"
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-paper">
                <Image
                  src={assetPath("/images/mlc/mini-library.jpg")}
                  alt="MLC Preschool Mini Library"
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* BUNDLE OF JOY — Vibrant, eye-catching promotion cards right below Hero */}
        <section
          id="bundles"
          className="border-y border-border-warm/70 bg-butter/50 py-10 md:py-12"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-espresso sm:text-3xl">
                  Bundle of <span className="text-coral">Joy</span>{" "}
                  <span className="text-sm font-medium text-ink-soft">
                    · {t("Promo Spesial Pendaftaran", "Special Enrollment Promos")}
                  </span>
                </h2>
              </div>
              <Link
                href="/trial"
                className="inline-flex items-center gap-1 rounded-full bg-coral px-4 py-2 text-xs font-bold text-paper hover:bg-coral-hover transition-colors"
              >
                <span>{t("Klaim Promo di Trial Class", "Claim Promo via Trial")}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {BUNDLE_OF_JOY.map((b, idx) => {
                const styles = [
                  {
                    card: "bg-coral text-paper",
                    badge: "bg-paper/20 text-paper",
                    sub: "text-paper/90",
                    tag: t("Paling Hemat", "Best Value"),
                  },
                  {
                    card: "bg-olive text-paper",
                    badge: "bg-paper/20 text-paper",
                    sub: "text-paper/90",
                    tag: t("Kakak-Beradik", "Siblings"),
                  },
                  {
                    card: "bg-caramel text-paper",
                    badge: "bg-paper/20 text-paper",
                    sub: "text-paper/90",
                    tag: t("Member MLC", "MLC Member"),
                  },
                  {
                    card: "bg-paper text-espresso border-2 border-coral/30",
                    badge: "bg-coral-soft text-coral",
                    sub: "text-ink-soft",
                    tag: t("Ajak Teman", "Invite a Friend"),
                  },
                ][idx % 4];

                return (
                  <div
                    key={b.titleId}
                    className={`flex flex-col justify-between rounded-2xl p-5 ${styles.card}`}
                  >
                    <div>
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold ${styles.badge}`}
                      >
                        {styles.tag}
                      </span>
                      <p className="font-display mt-3 text-3xl font-extrabold tracking-tight">
                        {lang === "id" ? b.discountId : b.discountEn}
                      </p>
                      <h3 className="font-display mt-1 text-lg font-bold">
                        {lang === "id" ? b.titleId : b.titleEn}
                      </h3>
                    </div>
                    <p className={`mt-2.5 text-xs leading-relaxed ${styles.sub}`}>
                      {lang === "id" ? b.detailId : b.detailEn}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* THE MLC WAY — Balanced whitespace, 3 flat borderless pillars */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-4xl font-bold tracking-tight text-espresso sm:text-5xl">
              {t("Nilai utama", "The MLC")}{" "}
              <span className="text-olive">{t("MLC.", "Way.")}</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">
              {t(
                "Didirikan atas kepedulian orang tua untuk menghadirkan pendidikan anak usia dini yang tidak hanya akademis, tapi juga menjaga emosi dan karakter anak.",
                "Founded by parents to nurture early learners academically, emotionally, and in character within a safe, joyful space."
              )}
            </p>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            <div className="rounded-3xl bg-cream p-8 sm:p-10">
              <span className="inline-block h-3 w-10 rounded-full bg-coral" />
              <h3 className="font-display mt-5 text-2xl font-semibold text-espresso">
                {t("Berpusat pada Anak", "Student Centered")}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">
                {t(
                  "Kelas kecil 6–8 anak per sesi agar setiap anak tumbuh sesuai ritme dan kebutuhannya.",
                  "Small groups of 6–8 children so every child grows at their own joyful pace."
                )}
              </p>
            </div>
            <div className="rounded-3xl bg-cream p-8 sm:p-10">
              <span className="inline-block h-3 w-10 rounded-full bg-olive" />
              <h3 className="font-display mt-5 text-2xl font-semibold text-espresso">
                {t("Berorientasi Well-being", "Well-being Oriented")}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">
                {t(
                  "Menjaga lima pilar tumbuh kembang: kognitif, emosional, fisik, sosial, dan spiritual.",
                  "Balanced care across five pillars: cognitive, emotional, physical, social, and spiritual."
                )}
              </p>
            </div>
            <div className="rounded-3xl bg-cream p-8 sm:p-10">
              <span className="inline-block h-3 w-10 rounded-full bg-caramel" />
              <h3 className="font-display mt-5 text-2xl font-semibold text-espresso">
                {t("Kolaborasi Orang Tua", "Parent Partnership")}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">
                {t(
                  "Orang tua memantau absensi paket, sisa pertemuan, dan jurnal harian langsung dari HP.",
                  "Parents track session balances, check-ins, and daily teacher notes right from their phone."
                )}
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {WELLBEING_PILLARS.map((p) => (
              <span
                key={p.id}
                className="rounded-full bg-butter/70 px-5 py-2 text-sm font-semibold text-espresso"
              >
                {lang === "id" ? p.idLabel : p.enLabel}
              </span>
            ))}
          </div>
        </section>

        {/* PROGRAMS & TUITION — Compact, tidy cards with prominent 3-category switcher */}
        <section
          id="programs"
          className="border-t border-border-warm/70 bg-cream py-12 md:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-3xl font-bold tracking-tight text-espresso sm:text-4xl">
                {t("Program &", "Programs &")}{" "}
                <span className="text-coral">{t("Biaya.", "Tuition.")}</span>
              </h2>
              <p className="mt-2 text-sm text-ink-soft sm:text-base">
                {t(
                  "Pilih kategori program di bawah untuk melihat jadwal dan biaya resmi MLC's 101.",
                  "Choose a program category below to explore official schedules and tuition."
                )}
              </p>
            </div>

            {/* Prominent, Compact 3-Category Switcher */}
            <div className="mx-auto mt-7 grid max-w-3xl grid-cols-1 gap-2.5 sm:grid-cols-3">
              {(
                [
                  {
                    key: "regular",
                    id: "Program Reguler",
                    en: "Regular Program",
                    subId: "Usia 1–6 Thn · 4 Kelas",
                    subEn: "Ages 1–6 · 4 Classes",
                    activeClass: "bg-coral text-paper shadow-sm",
                    idleAccent: "text-coral",
                  },
                  {
                    key: "afterschool",
                    id: "After School",
                    en: "After School",
                    subId: "Paket 8x/Bln · 4 Kelas",
                    subEn: "8 Sessions/Mo · 4 Classes",
                    activeClass: "bg-olive text-paper shadow-sm",
                    idleAccent: "text-olive",
                  },
                  {
                    key: "beyond",
                    id: "Beyond Class",
                    en: "Beyond Class",
                    subId: "Pop-Up, Parenting & Psikolog",
                    subEn: "Pop-Up, Parenting & Psych",
                    activeClass: "bg-caramel text-paper shadow-sm",
                    idleAccent: "text-caramel",
                  },
                ] as const
              ).map((tab) => {
                const isActive = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    className={`rounded-2xl px-4 py-3 text-left transition-colors ${
                      isActive
                        ? tab.activeClass
                        : "border-2 border-border-warm bg-paper text-espresso hover:border-coral/50"
                    }`}
                  >
                    <span
                      className={`font-display block text-base font-bold ${
                        isActive ? "text-paper" : tab.idleAccent
                      }`}
                    >
                      {lang === "id" ? tab.id : tab.en}
                    </span>
                    <span
                      className={`mt-0.5 block text-[11px] font-medium ${
                        isActive ? "text-paper/90" : "text-ink-soft"
                      }`}
                    >
                      {lang === "id" ? tab.subId : tab.subEn}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {filteredPrograms.map((prog) => {
                const accentBar =
                  prog.accent === "olive"
                    ? "bg-olive"
                    : prog.accent === "caramel"
                    ? "bg-caramel"
                    : "bg-coral";
                const accentText =
                  prog.accent === "olive"
                    ? "text-olive"
                    : prog.accent === "caramel"
                    ? "text-caramel"
                    : "text-coral";
                const accentPill =
                  prog.accent === "olive"
                    ? "bg-olive-soft text-olive"
                    : prog.accent === "caramel"
                    ? "bg-caramel-soft text-caramel"
                    : "bg-coral-soft text-coral";

                return (
                  <article
                    key={prog.id}
                    className="flex flex-col justify-between overflow-hidden rounded-2xl bg-paper"
                  >
                    <div className={`h-1.5 w-full ${accentBar}`} />

                    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3
                            className={`font-display text-xl font-bold sm:text-2xl ${accentText}`}
                          >
                            {prog.name}
                          </h3>
                          <span
                            className={`rounded-full px-3.5 py-1.5 text-sm font-bold ${accentPill}`}
                          >
                            {lang === "id" ? prog.ageId : prog.ageEn}
                          </span>
                        </div>

                        <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                          {lang === "id" ? prog.summaryId : prog.summaryEn}
                        </p>

                        <div className="mt-4 space-y-3 rounded-xl bg-cream/80 p-4">
                          <div className="grid grid-cols-3 gap-2.5 text-center">
                            <div className="rounded-lg bg-paper px-2.5 py-2.5">
                              <span className={`block text-xs font-bold ${accentText}`}>
                                {t("Frekuensi", "Frequency")}
                              </span>
                              <span className="mt-1 block text-sm font-bold text-espresso">
                                {(lang === "id" ? prog.frequencyId : prog.frequencyEn).split("(")[0].trim()}
                              </span>
                            </div>
                            <div className="rounded-lg bg-paper px-2.5 py-2.5">
                              <span className={`block text-xs font-bold ${accentText}`}>
                                {t("Kapasitas", "Class Size")}
                              </span>
                              <span className="mt-1 block text-sm font-bold text-espresso">
                                {(lang === "id" ? prog.classSizeId : prog.classSizeEn)
                                  .replace("/Kelas", "")
                                  .replace("/Class", "")}
                              </span>
                            </div>
                            <div className="rounded-lg bg-paper px-2.5 py-2.5">
                              <span className={`block text-xs font-bold ${accentText}`}>
                                {t("Durasi", "Duration")}
                              </span>
                              <span className="mt-1 block text-sm font-bold text-espresso">
                                {(lang === "id" ? prog.durationId : prog.durationEn)
                                  .replace("/Sesi", "")
                                  .replace("/Session", "")}
                              </span>
                            </div>
                          </div>

                          <div className="space-y-2 border-t border-border-warm/70 pt-3 text-xs">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className={`font-bold ${accentText}`}>
                                {t("Hari:", "Days:")}
                              </span>
                              {(lang === "id" ? prog.scheduleId : prog.scheduleEn)
                                .split("·")
                                .map((day) => (
                                  <span
                                    key={day}
                                    className="rounded-full bg-paper px-3 py-1 font-medium text-espresso"
                                  >
                                    {day.trim()}
                                  </span>
                                ))}
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className={`font-bold ${accentText}`}>
                                {t("Jam:", "Times:")}
                              </span>
                              {(lang === "id" ? prog.sessionsId : prog.sessionsEn)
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
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border-warm/70 pt-4">
                        <div>
                          <span className="font-display text-lg font-bold text-espresso">
                            {lang === "id" ? prog.sppFeeId : prog.sppFeeEn}
                          </span>
                          {prog.registrationFee ? (
                            <span className="ml-2 text-xs font-medium text-caramel">
                              ({t("Daftar", "Reg.")} {prog.registrationFee})
                            </span>
                          ) : null}
                        </div>
                        <Link
                          href={`/trial?program=${encodeURIComponent(prog.name)}`}
                          className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-xs font-bold text-paper transition-opacity hover:opacity-90 ${accentBar}`}
                        >
                          <span>{t("Daftar Trial", "Book Trial")}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* MLC FUNZONES — Generous borderless photography gallery */}
        <section id="funzones" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-4xl font-bold tracking-tight text-espresso sm:text-5xl">
              MLC <span className="text-olive">Funzones.</span>
            </h2>
            <p className="mt-3 text-base text-ink-soft sm:text-lg">
              {t(
                "Ruang nyata di Ruko Greenhills Jatikramat yang bersih, hangat, dan ramah anak.",
                "Real spaces at our Jatikramat Bekasi center designed to feel warm, clean, and welcoming."
              )}
            </p>
          </div>

          <div className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {MLC_FUNZONES.map((zone) => (
              <figure key={zone.id}>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-cream">
                  <Image
                    src={assetPath(zone.image)}
                    alt={lang === "id" ? zone.nameId : zone.nameEn}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <figcaption className="mt-3.5 text-base font-semibold text-espresso">
                  {lang === "id" ? zone.nameId : zone.nameEn}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* CONTACT & QUICK-ACCESS HUB — Generous editorial close */}
        <section id="hub" className="relative overflow-hidden bg-paper py-12 md:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
              <div>
                <div className="flex items-center gap-3.5">
                  <PaperDaisy
                    petalColor="coral"
                    className="animate-mlc-float h-14 w-14 shrink-0"
                  />
                  <span className="rounded-full bg-butter px-4 py-1.5 text-sm font-semibold text-espresso">
                    Learning with Care, Growing with Character
                  </span>
                </div>

                <h2 className="font-display mt-6 text-4xl font-bold tracking-tight text-espresso sm:text-5xl">
                  {t("Mulai langkah pertama", "Take the first step")}{" "}
                  <span className="text-coral">{t("bersama kami.", "with us.")}</span>
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-soft">
                  {MLC_OFFICIAL_LINKS.address}
                </p>

                <div className="mt-8 flex flex-wrap gap-3.5">
                  <Link
                    href="/trial"
                    className="rounded-full bg-coral px-7 py-3.5 text-base font-semibold text-paper hover:bg-coral-hover transition-colors"
                  >
                    {t("Isi Form Trial Class", "Open Trial Form")}
                  </Link>
                  <Link
                    href="/login"
                    className="rounded-full bg-cream px-7 py-3.5 text-base font-semibold text-espresso hover:bg-butter transition-colors"
                  >
                    {t("Masuk Portal", "Portal Login")}
                  </Link>
                </div>
              </div>

              <div className="divide-y divide-border-warm/80 rounded-3xl bg-cream/70 px-6 sm:px-8">
                <Link
                  href="/booklet"
                  className="flex items-center justify-between py-5 text-base font-medium text-espresso hover:text-coral transition-colors"
                >
                  <span className="inline-flex items-center gap-3.5 truncate">
                    <BookOpen className="h-5 w-5 shrink-0 text-coral" />
                    <span className="truncate">
                      {t("Baca MLC's 101 Booklet (Digital Book)", "Read MLC's 101 Booklet (Flipbook)")}
                    </span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-ink-soft" />
                </Link>
                {[
                  {
                    href: MLC_OFFICIAL_LINKS.googleForm,
                    icon: Calendar,
                    label: t("Form Google Trial Class", "Original Trial Google Form"),
                    color: "text-olive",
                  },
                  {
                    href: MLC_OFFICIAL_LINKS.whatsapp,
                    icon: MessageCircle,
                    label: `WhatsApp · ${MLC_OFFICIAL_LINKS.phoneDisplay}`,
                    color: "text-olive",
                  },
                  {
                    href: `mailto:${MLC_OFFICIAL_LINKS.email}`,
                    icon: Mail,
                    label: MLC_OFFICIAL_LINKS.email,
                    color: "text-caramel",
                  },
                  {
                    href: MLC_OFFICIAL_LINKS.instagram,
                    icon: Camera,
                    label: "Instagram @mlc.preschool",
                    color: "text-coral",
                  },
                  {
                    href: MLC_OFFICIAL_LINKS.mapsUrl,
                    icon: MapPin,
                    label: t("Lokasi di Google Maps", "Open in Google Maps"),
                    color: "text-olive",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel={
                        item.href.startsWith("mailto:")
                          ? undefined
                          : "noopener noreferrer"
                      }
                      className="flex items-center justify-between py-5 text-base font-medium text-espresso hover:text-coral transition-colors"
                    >
                      <span className="inline-flex items-center gap-3.5 truncate">
                        <Icon className={`h-5 w-5 shrink-0 ${item.color}`} />
                        <span className="truncate">{item.label}</span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 shrink-0 text-ink-soft" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border-warm/70 bg-cream py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 text-xs text-ink-soft sm:flex-row sm:px-6">
          <div className="flex items-center gap-2.5">
            <Image
              src={assetPath("/images/mlc/mlc-logo-color.png")}
              alt="MLC logo"
              width={26}
              height={34}
              unoptimized
              className="h-8 w-auto object-contain"
            />
            <span className="font-display text-sm font-semibold text-espresso">
              Marbel Learning Center
            </span>
          </div>
          <p>Learning with Care, Growing with Character · Kota Bekasi</p>
        </div>
      </footer>
    </div>
  );
}
