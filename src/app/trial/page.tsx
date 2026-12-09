"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
} from "lucide-react";
import { BrandHeader } from "@/components/BrandHeader";
import { useLanguage } from "@/lib/i18n";
import { useMlcStore } from "@/lib/store";
import { MLC_OFFICIAL_LINKS } from "@/lib/programs";

const AGE_GROUPS = [
  "Baby Marbel (1-2,5 Tahun)",
  "Mini Marbel (2,5-4 Tahun)",
  "Marbel Play School (4-5 Tahun)",
  "Marbel Ready Class (5-6 Tahun)",
  "Fun Calistung / After School (4-9 Tahun)",
];

const RELATIONS = ["Ayah", "Bunda", "Kakek/Nenek", "Tante/Om", "Lainnya"];

const VEHICLES = [
  "Motor Pribadi",
  "Mobil Pribadi",
  "Kendaraan Online (Grab, Gojek, Gocar, Taksi, dsb)",
];

const TRIAL_DATES = [
  "Sabtu, 12 Desember 2026",
  "Minggu, 13 Desember 2026",
  "Sabtu, 19 Desember 2026",
  "Minggu, 20 Desember 2026",
];

const TRIAL_SESSIONS = [
  "Sesi 1: 08.00 – 09.30",
  "Sesi 2: 10.30 – 12.00",
  "Sesi 3: 13.30 – 15.30",
];

const INFO_SOURCES = [
  "Instagram",
  "WhatsApp",
  "Banner",
  "Teman/Kerabat",
  "Tetangga",
  "Facebook",
  "TikTok",
  "LinkedIn",
];

export default function TrialRegistrationPage() {
  const { t } = useLanguage();
  const { addTrialLead } = useMlcStore();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    childFullName: "",
    childNickname: "",
    childDob: "",
    childGender: "Perempuan",
    ageGroup: AGE_GROUPS[1],
    hasAllergyOrSpecialNeeds: "Tidak" as "Ya" | "Tidak",
    allergyDetail: "",
    parentFullName: "",
    relationship: "Bunda",
    whatsapp: "",
    domicile: "Bekasi" as "Bekasi" | "Di luar Bekasi",
    cityIfOutside: "",
    email: "",
    vehicle: VEHICLES[1],
    instagram: "",
    trialDate: TRIAL_DATES[0],
    trialSession: TRIAL_SESSIONS[0],
    sources: ["Instagram"] as string[],
    expectation: "",
    consentData: true,
    consentComms: true,
  });

  const toggleSource = (src: string) => {
    setForm((prev) => ({
      ...prev,
      sources: prev.sources.includes(src)
        ? prev.sources.filter((s) => s !== src)
        : [...prev.sources, src],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addTrialLead(form);
    setSubmitted(true);
  };

  const waConfirmUrl = `${MLC_OFFICIAL_LINKS.whatsapp}?text=${encodeURIComponent(
    `Halo Tim Marbel Learning Center! Saya ${form.parentFullName} baru saja mendaftar Trial Class untuk ${form.childFullName} (${form.ageGroup}) pada ${form.trialDate} (${form.trialSession}). Mohon konfirmasinya ya, terima kasih!`
  )}`;

  return (
    <div className="min-h-screen bg-cream text-espresso">
      <BrandHeader variant="public" />

      <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-espresso"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t("Kembali ke Beranda", "Back to Home")}</span>
        </Link>

        {submitted ? (
          <div className="mt-6 rounded-[24px] border border-border-warm bg-paper p-7 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-olive-soft text-olive">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h1 className="font-display mt-4 text-3xl font-bold text-espresso">
              {t("Terima Kasih, Ayah & Bunda!", "Thank You!")}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              {t(
                `Pendaftaran Trial Class untuk ${form.childFullName} telah tersimpan di sistem Admin Marbel Learning Center. Tim kami akan segera menghubungi Ayah/Bunda untuk konfirmasi jadwal ${form.trialDate} (${form.trialSession}).`,
                `Trial Class registration for ${form.childFullName} is now saved in the MLC Admin Portal. Our team will reach out shortly to confirm ${form.trialDate} (${form.trialSession}).`
              )}
            </p>
            <p className="mt-3 text-sm font-medium text-coral">
              Learning with Care, Growing with Character!
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href={waConfirmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-olive px-6 py-3 text-sm font-semibold text-paper hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t("Konfirmasi via WhatsApp", "Confirm via WhatsApp")}</span>
              </a>
              <Link
                href="/admin"
                className="inline-flex items-center justify-center rounded-full border border-border-warm bg-cream px-6 py-3 text-sm font-semibold text-espresso hover:bg-butter"
              >
                {t("Lihat di Portal Admin (Demo)", "View in Admin Portal (Demo)")}
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-5 rounded-[24px] border border-border-warm bg-paper p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h1 className="font-display text-2xl font-bold text-espresso sm:text-3xl">
                  {t("Form Registrasi Trial Class", "Trial Class Registration")}
                </h1>
                <p className="mt-1 text-sm text-ink-soft">
                  {t(
                    "Halo, Ayah dan Bunda! Isi formulir singkat ini agar kami bisa menyiapkan pengalaman terbaik untuk si kecil.",
                    "Fill in this short form so our facilitators can prepare the best experience for your little one."
                  )}
                </p>
              </div>
              <a
                href={MLC_OFFICIAL_LINKS.googleForm}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-ink-soft hover:text-coral"
              >
                <span>Google Form</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Step Indicator */}
            <div className="mt-6 grid grid-cols-4 gap-2">
              {[
                { n: 1, label: t("Anak", "Child") },
                { n: 2, label: t("Orang Tua", "Parent") },
                { n: 3, label: t("Jadwal", "Schedule") },
                { n: 4, label: t("Persetujuan", "Consent") },
              ].map((s) => (
                <button
                  key={s.n}
                  type="button"
                  onClick={() => setStep(s.n)}
                  className={`rounded-xl px-2 py-2 text-center text-xs font-semibold transition-colors ${
                    step === s.n
                      ? "bg-coral text-paper"
                      : step > s.n
                      ? "bg-olive-soft text-olive"
                      : "bg-cream text-ink-soft"
                  }`}
                >
                  {s.n}. {s.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {step === 1 ? (
                <>
                  <h2 className="font-display text-lg font-semibold text-espresso">
                    {t("Informasi Anak", "Child Information")}
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-semibold text-espresso">
                        {t("Nama Lengkap Anak *", "Child Full Name *")}
                      </label>
                      <input
                        required
                        type="text"
                        value={form.childFullName}
                        onChange={(e) =>
                          setForm({ ...form, childFullName: e.target.value })
                        }
                        placeholder="e.g. Kayra Aulia Putri"
                        className="mt-1.5 w-full rounded-xl border border-border-warm bg-cream px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-espresso">
                        {t("Nama Panggilan *", "Nickname *")}
                      </label>
                      <input
                        required
                        type="text"
                        value={form.childNickname}
                        onChange={(e) =>
                          setForm({ ...form, childNickname: e.target.value })
                        }
                        placeholder="e.g. Kayra"
                        className="mt-1.5 w-full rounded-xl border border-border-warm bg-cream px-3.5 py-2.5 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-semibold text-espresso">
                        {t("Tanggal Lahir Anak *", "Date of Birth *")}
                      </label>
                      <input
                        required
                        type="date"
                        value={form.childDob}
                        onChange={(e) =>
                          setForm({ ...form, childDob: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-xl border border-border-warm bg-cream px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-espresso">
                        {t("Jenis Kelamin *", "Gender *")}
                      </label>
                      <select
                        value={form.childGender}
                        onChange={(e) =>
                          setForm({ ...form, childGender: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-xl border border-border-warm bg-cream px-3.5 py-2.5 text-sm"
                      >
                        <option value="Perempuan">Perempuan</option>
                        <option value="Laki-laki">Laki-laki</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-espresso">
                      {t("Kelompok Usia Anak *", "Age Group *")}
                    </label>
                    <select
                      value={form.ageGroup}
                      onChange={(e) =>
                        setForm({ ...form, ageGroup: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-border-warm bg-cream px-3.5 py-2.5 text-sm"
                    >
                      {AGE_GROUPS.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-semibold text-espresso">
                        {t(
                          "Apakah anak memiliki alergi atau kebutuhan khusus? *",
                          "Any allergies or special needs? *"
                        )}
                      </label>
                      <select
                        value={form.hasAllergyOrSpecialNeeds}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            hasAllergyOrSpecialNeeds: e.target.value as "Ya" | "Tidak",
                          })
                        }
                        className="mt-1.5 w-full rounded-xl border border-border-warm bg-cream px-3.5 py-2.5 text-sm"
                      >
                        <option value="Tidak">Tidak</option>
                        <option value="Ya">Ya</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-espresso">
                        {t("Jika ya, sebutkan", "If yes, please specify")}
                      </label>
                      <input
                        type="text"
                        value={form.allergyDetail}
                        onChange={(e) =>
                          setForm({ ...form, allergyDetail: e.target.value })
                        }
                        placeholder={t("Opsional", "Optional")}
                        className="mt-1.5 w-full rounded-xl border border-border-warm bg-cream px-3.5 py-2.5 text-sm"
                      />
                    </div>
                  </div>
                </>
              ) : null}

              {step === 2 ? (
                <>
                  <h2 className="font-display text-lg font-semibold text-espresso">
                    {t("Informasi Orang Tua / Wali", "Parent / Guardian Information")}
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-semibold text-espresso">
                        {t("Nama Lengkap Orang Tua/Wali *", "Parent Full Name *")}
                      </label>
                      <input
                        required
                        type="text"
                        value={form.parentFullName}
                        onChange={(e) =>
                          setForm({ ...form, parentFullName: e.target.value })
                        }
                        placeholder="e.g. Bunda Nadia"
                        className="mt-1.5 w-full rounded-xl border border-border-warm bg-cream px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-espresso">
                        {t("Hubungan dengan Anak *", "Relationship *")}
                      </label>
                      <select
                        value={form.relationship}
                        onChange={(e) =>
                          setForm({ ...form, relationship: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-xl border border-border-warm bg-cream px-3.5 py-2.5 text-sm"
                      >
                        {RELATIONS.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-semibold text-espresso">
                        {t("Nomor WhatsApp Aktif *", "Active WhatsApp Number *")}
                      </label>
                      <input
                        required
                        type="tel"
                        value={form.whatsapp}
                        onChange={(e) =>
                          setForm({ ...form, whatsapp: e.target.value })
                        }
                        placeholder="0812xxxxxxxx"
                        className="mt-1.5 w-full rounded-xl border border-border-warm bg-cream px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-espresso">
                        {t("Alamat Email *", "Email Address *")}
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="nama@email.com"
                        className="mt-1.5 w-full rounded-xl border border-border-warm bg-cream px-3.5 py-2.5 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-semibold text-espresso">
                        {t("Domisili *", "Domicile *")}
                      </label>
                      <select
                        value={form.domicile}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            domicile: e.target.value as "Bekasi" | "Di luar Bekasi",
                          })
                        }
                        className="mt-1.5 w-full rounded-xl border border-border-warm bg-cream px-3.5 py-2.5 text-sm"
                      >
                        <option value="Bekasi">Bekasi</option>
                        <option value="Di luar Bekasi">Di luar Bekasi</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-espresso">
                        {t("Jika di luar Bekasi, kotanya", "City if outside Bekasi")}
                      </label>
                      <input
                        type="text"
                        value={form.cityIfOutside}
                        onChange={(e) =>
                          setForm({ ...form, cityIfOutside: e.target.value })
                        }
                        placeholder={t("Opsional", "Optional")}
                        className="mt-1.5 w-full rounded-xl border border-border-warm bg-cream px-3.5 py-2.5 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-semibold text-espresso">
                        {t(
                          "Kendaraan (untuk pengaturan parkir) *",
                          "Vehicle (for parking arrangement) *"
                        )}
                      </label>
                      <select
                        value={form.vehicle}
                        onChange={(e) =>
                          setForm({ ...form, vehicle: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-xl border border-border-warm bg-cream px-3.5 py-2.5 text-sm"
                      >
                        {VEHICLES.map((v) => (
                          <option key={v} value={v}>
                            {v}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-espresso">
                        {t("Akun Instagram (opsional)", "Instagram Handle (optional)")}
                      </label>
                      <input
                        type="text"
                        value={form.instagram}
                        onChange={(e) =>
                          setForm({ ...form, instagram: e.target.value })
                        }
                        placeholder="@username"
                        className="mt-1.5 w-full rounded-xl border border-border-warm bg-cream px-3.5 py-2.5 text-sm"
                      />
                    </div>
                  </div>
                </>
              ) : null}

              {step === 3 ? (
                <>
                  <h2 className="font-display text-lg font-semibold text-espresso">
                    {t("Pilihan Jadwal Trial Class", "Trial Class Schedule")}
                  </h2>
                  <div>
                    <label className="block text-sm font-semibold text-espresso">
                      {t("Tanggal Trial Class yang Diinginkan *", "Preferred Date *")}
                    </label>
                    <div className="mt-2 grid gap-2 sm:grid-cols-2">
                      {TRIAL_DATES.map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setForm({ ...form, trialDate: d })}
                          className={`rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                            form.trialDate === d
                              ? "border-coral bg-coral-soft text-espresso"
                              : "border-border-warm bg-cream text-ink-soft"
                          }`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-espresso">
                      {t("Sesi Trial Class *", "Preferred Session *")}
                    </label>
                    <select
                      value={form.trialSession}
                      onChange={(e) =>
                        setForm({ ...form, trialSession: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-border-warm bg-cream px-3.5 py-2.5 text-sm"
                    >
                      {TRIAL_SESSIONS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-espresso">
                      {t(
                        "Dari mana Anda mengetahui Marbel Learning Center? *",
                        "How did you hear about MLC? *"
                      )}
                    </label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {INFO_SOURCES.map((src) => {
                        const active = form.sources.includes(src);
                        return (
                          <button
                            key={src}
                            type="button"
                            onClick={() => toggleSource(src)}
                            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                              active
                                ? "border-olive bg-olive text-paper"
                                : "border-border-warm bg-cream text-ink-soft hover:text-espresso"
                            }`}
                          >
                            {src}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              ) : null}

              {step === 4 ? (
                <>
                  <h2 className="font-display text-lg font-semibold text-espresso">
                    {t("Harapan & Persetujuan", "Expectations & Consent")}
                  </h2>
                  <div>
                    <label className="block text-sm font-semibold text-espresso">
                      {t(
                        "Apa harapan Anda terhadap Trial Class ini? *",
                        "What are your expectations for this Trial Class? *"
                      )}
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={form.expectation}
                      onChange={(e) =>
                        setForm({ ...form, expectation: e.target.value })
                      }
                      placeholder={t(
                        "Ceritakan harapan Ayah/Bunda untuk si kecil...",
                        "Share your hopes for your child's trial experience..."
                      )}
                      className="mt-1.5 w-full rounded-xl border border-border-warm bg-cream px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <label className="flex items-start gap-3 rounded-xl bg-cream p-3.5 text-sm">
                    <input
                      type="checkbox"
                      required
                      checked={form.consentData}
                      onChange={(e) =>
                        setForm({ ...form, consentData: e.target.checked })
                      }
                      className="mt-1 h-4 w-4 accent-coral"
                    />
                    <span className="text-ink-soft">
                      {t(
                        "Saya menyetujui bahwa data ini digunakan untuk keperluan internal Marbel Learning Center.",
                        "I consent to this data being used for internal Marbel Learning Center purposes."
                      )}
                    </span>
                  </label>

                  <label className="flex items-start gap-3 rounded-xl bg-cream p-3.5 text-sm">
                    <input
                      type="checkbox"
                      required
                      checked={form.consentComms}
                      onChange={(e) =>
                        setForm({ ...form, consentComms: e.target.checked })
                      }
                      className="mt-1 h-4 w-4 accent-coral"
                    />
                    <span className="text-ink-soft">
                      {t(
                        "Saya bersedia dihubungi oleh tim Marbel untuk informasi lebih lanjut.",
                        "I agree to be contacted by the MLC team for further details."
                      )}
                    </span>
                  </label>
                </>
              ) : null}

              <div className="flex items-center justify-between gap-3 border-t border-border-warm pt-5">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s - 1)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border-warm bg-paper px-5 py-2.5 text-sm font-semibold text-espresso hover:bg-cream"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>{t("Sebelumnya", "Back")}</span>
                  </button>
                ) : (
                  <span />
                )}

                {step < 4 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => s + 1)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-coral px-6 py-2.5 text-sm font-semibold text-paper hover:bg-coral-hover transition-colors"
                  >
                    <span>{t("Berikutnya", "Next")}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-olive px-6 py-2.5 text-sm font-semibold text-paper hover:opacity-90 transition-colors"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>{t("Kirim Pendaftaran Trial", "Submit Registration")}</span>
                  </button>
                )}
              </div>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
