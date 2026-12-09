"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { BrandHeader } from "@/components/BrandHeader";
import { useLanguage } from "@/lib/i18n";
import { useMlcStore } from "@/lib/store";
import { UserRole } from "@/lib/types";

export default function LoginPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const { login } = useMlcStore();
  const [role, setRole] = useState<UserRole>("parent");
  const [email, setEmail] = useState("sari.pratama@example.com");
  const [pin, setPin] = useState("123456");

  const handleDemoLogin = (
    demoRole: UserRole,
    name: string,
    demoEmail: string,
    parentId?: string
  ) => {
    login({ role: demoRole, name, email: demoEmail, parentId });
    if (demoRole === "admin") router.push("/admin");
    else if (demoRole === "guru") router.push("/guru");
    else router.push("/parent");
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (role === "admin") {
      handleDemoLogin("admin", "Ibu Fira", email);
    } else if (role === "guru") {
      handleDemoLogin("guru", "Miss Rania", email);
    } else {
      const isBudi = email.toLowerCase().includes("budi");
      handleDemoLogin(
        "parent",
        isBudi ? "Ayah Budi Wijaya" : "Bunda Sari Pratama",
        email,
        isBudi ? "par-budi" : "par-sari"
      );
    }
  };

  return (
    <div className="min-h-screen bg-cream/60 text-espresso">
      <BrandHeader variant="public" />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-soft hover:text-espresso"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{t("Kembali ke Beranda", "Back to Home")}</span>
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          <section className="rounded-2xl bg-paper p-7">
            <h1 className="font-display text-2xl font-bold text-espresso sm:text-3xl">
              {t("Masuk", "Sign")}{" "}
              <span className="text-coral">{t("Portal.", "In.")}</span>
            </h1>
            <p className="mt-1.5 text-sm text-ink-soft">
              {t(
                "Pilih peran Anda untuk mengakses absensi dan jurnal.",
                "Select your role to access attendance and daily journals."
              )}
            </p>

            <div className="mt-6 grid grid-cols-3 gap-1 rounded-full bg-cream p-1">
              {(
                [
                  { id: "parent", label: t("Orang Tua", "Parent") },
                  { id: "guru", label: t("Guru", "Teacher") },
                  { id: "admin", label: "Admin" },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setRole(item.id);
                    if (item.id === "admin") setEmail("admin@mlcpreschool.id");
                    else if (item.id === "guru") setEmail("rania@mlcpreschool.id");
                    else setEmail("sari.pratama@example.com");
                  }}
                  className={`rounded-full py-2 text-xs font-semibold transition-colors ${
                    role === item.id
                      ? "bg-espresso text-paper"
                      : "text-ink-soft hover:text-espresso"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleFormSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-ink-soft">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-xl bg-cream px-4 py-2.5 text-sm text-espresso"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-soft">
                  {t("Kata Sandi", "Password")}
                </label>
                <input
                  type="password"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  className="mt-1.5 w-full rounded-xl bg-cream px-4 py-2.5 text-sm text-espresso"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-coral py-3 text-sm font-semibold text-paper hover:bg-coral-hover transition-colors"
              >
                {t("Masuk Sekarang", "Continue")}
              </button>
            </form>
          </section>

          <section className="rounded-2xl bg-paper p-7">
            <h2 className="font-display text-xl font-bold text-espresso">
              {t("Akses Demo 1-Klik", "One-Click Demo")}
            </h2>
            <p className="mt-1 text-xs text-ink-soft">
              {t(
                "Langsung uji coba setiap peran tanpa perlu mengetik kata sandi.",
                "Preview each role instantly with sample MLC Preschool data."
              )}
            </p>

            <div className="mt-5 divide-y divide-border-warm/80">
              {[
                {
                  title: t("Admin / Front Desk", "Admin / Front Desk"),
                  desc: t("Kelola paket, pop-up 8/8, WA & Trial", "Packages, 8/8 pop-up, WA & Trials"),
                  onClick: () =>
                    handleDemoLogin("admin", "Ibu Fira", "admin@mlcpreschool.id"),
                },
                {
                  title: t("Guru / Facilitator", "Teacher / Facilitator"),
                  desc: t("Absensi kelas, jam pulang & Jurnal Harian", "Class check-in, pickup & Journal"),
                  onClick: () =>
                    handleDemoLogin("guru", "Miss Rania", "rania@mlcpreschool.id"),
                },
                {
                  title: t("Orang Tua · Bunda Sari (2 Anak)", "Parent · Bunda Sari (2 Kids)"),
                  desc: t("Nadia 7/8 (pop-up sisa 1) & Rafi 3/8", "Nadia 7/8 (1 left) & Rafi 3/8"),
                  onClick: () =>
                    handleDemoLogin(
                      "parent",
                      "Bunda Sari Pratama",
                      "sari.pratama@example.com",
                      "par-sari"
                    ),
                },
                {
                  title: t("Orang Tua · Ayah Budi (8/8 Habis)", "Parent · Ayah Budi (8/8 Limit)"),
                  desc: t("Kenzo 8/8 · langsung muncul pop-up perpanjangan", "Kenzo 8/8 · instant renewal pop-up"),
                  onClick: () =>
                    handleDemoLogin(
                      "parent",
                      "Ayah Budi Wijaya",
                      "budi.wijaya@example.com",
                      "par-budi"
                    ),
                },
              ].map((demo) => (
                <button
                  key={demo.title}
                  type="button"
                  onClick={demo.onClick}
                  className="flex w-full items-center justify-between py-4 text-left hover:text-coral transition-colors"
                >
                  <div>
                    <span className="font-display block text-sm font-semibold text-espresso">
                      {demo.title}
                    </span>
                    <span className="block text-xs text-ink-soft">{demo.desc}</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-soft" />
                </button>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
