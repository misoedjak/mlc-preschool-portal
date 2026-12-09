"use client";

import React, { useState } from "react";
import { RefreshCw, X } from "lucide-react";
import { Student } from "@/lib/types";
import { useLanguage } from "@/lib/i18n";

interface RenewModalProps {
  student: Student | null;
  onClose: () => void;
  onConfirm: (
    studentId: string,
    packageName: string,
    totalSessions: number,
    expiryDate: string
  ) => void;
}

const PRESET_PACKAGES = [
  { name: "Paket 4x Pertemuan", sessions: 4 },
  { name: "Paket 8x Pertemuan", sessions: 8 },
  { name: "Paket 12x Pertemuan", sessions: 12 },
  { name: "Paket 20x Pertemuan (Reguler)", sessions: 20 },
];

export function RenewModal({ student, onClose, onConfirm }: RenewModalProps) {
  const { t } = useLanguage();
  const [selectedSessions, setSelectedSessions] = useState<number>(
    student?.totalSessions ?? 8
  );
  const [customSessions, setCustomSessions] = useState<string>("");
  const [expiryDate, setExpiryDate] = useState<string>("2027-02-28");

  if (!student) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sessions = customSessions ? Math.max(1, Number(customSessions)) : selectedSessions;
    const preset = PRESET_PACKAGES.find((p) => p.sessions === sessions);
    const pkgName = preset ? preset.name : `Paket ${sessions}x Pertemuan`;
    onConfirm(student.id, pkgName, sessions, expiryDate);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-md rounded-[24px] border border-border-warm bg-paper p-6 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-soft hover:bg-cream"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-olive-soft text-olive">
          <RefreshCw className="h-5 w-5" />
        </div>

        <h3 className="font-display text-xl font-semibold text-espresso">
          {t("Perpanjang Paket Siswa", "Renew Student Package")}
        </h3>
        <p className="mt-1 text-sm text-ink-soft">
          {student.fullName} ({student.className}) —{" "}
          {t("Siklus saat ini akan diarsipkan dan dimulai dari 0.", "Current cycle will be archived and reset to 0.")}
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-espresso">
              {t("Pilih Paket Pertemuan", "Select Session Package")}
            </label>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {PRESET_PACKAGES.map((pkg) => (
                <button
                  key={pkg.sessions}
                  type="button"
                  onClick={() => {
                    setSelectedSessions(pkg.sessions);
                    setCustomSessions("");
                  }}
                  className={`rounded-xl border px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                    !customSessions && selectedSessions === pkg.sessions
                      ? "border-coral bg-coral-soft text-espresso"
                      : "border-border-warm bg-cream text-ink-soft hover:text-espresso"
                  }`}
                >
                  <span className="font-display block font-semibold text-espresso">
                    {pkg.sessions}x {t("Sesi", "Sessions")}
                  </span>
                  <span className="text-xs text-ink-soft">{pkg.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-ink-soft">
                {t("Atau Jumlah Kustom", "Or Custom Count")}
              </label>
              <input
                type="number"
                min={1}
                max={60}
                placeholder="e.g. 6"
                value={customSessions}
                onChange={(e) => setCustomSessions(e.target.value)}
                className="mt-1 w-full rounded-xl border border-border-warm bg-cream px-3 py-2 text-sm text-espresso"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink-soft">
                {t("Berlaku Hingga", "Valid Until")}
              </label>
              <input
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                required
                className="mt-1 w-full rounded-xl border border-border-warm bg-cream px-3 py-2 text-sm text-espresso"
              />
            </div>
          </div>

          <div className="flex gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-full border border-border-warm bg-paper px-4 py-2.5 text-sm font-semibold text-espresso hover:bg-cream"
            >
              {t("Batal", "Cancel")}
            </button>
            <button
              type="submit"
              className="flex-1 rounded-full bg-coral px-4 py-2.5 text-sm font-semibold text-paper hover:bg-coral-hover transition-colors"
            >
              {t("Simpan Perpanjangan", "Confirm Renewal")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
