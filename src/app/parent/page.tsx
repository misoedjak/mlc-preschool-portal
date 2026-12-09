"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Clock, MessageCircle, UserCheck } from "lucide-react";
import { BrandHeader } from "@/components/BrandHeader";
import { AlertModal } from "@/components/AlertModal";
import { useLanguage } from "@/lib/i18n";
import { assetPath } from "@/lib/assetPath";
import { useMlcStore } from "@/lib/store";
import { MLC_OFFICIAL_LINKS } from "@/lib/programs";
import { PackageAlert } from "@/lib/types";

export default function ParentPortalPage() {
  const router = useRouter();
  const { lang, t } = useLanguage();
  const { state, hydrated, logout } = useMlcStore();

  const activeParentId =
    state.session?.role === "parent" && state.session.parentId
      ? state.session.parentId
      : "par-sari";

  const children = useMemo(() => {
    const matched = state.students.filter((s) => s.parentId === activeParentId);
    return matched.length > 0 ? matched : [state.students[0]];
  }, [state.students, activeParentId]);

  const [selectedChildId, setSelectedChildId] = useState<string>("");
  const [activeTab, setActiveTab] = useState<"history" | "journal">("history");
  const [modalAlert, setModalAlert] = useState<PackageAlert | null>(null);
  const [shownForChild, setShownForChild] = useState<Record<string, boolean>>({});

  const selectedChild =
    children.find((c) => c.id === selectedChildId) ?? children[0];

  useEffect(() => {
    if (!hydrated || !selectedChild) return;
    if (shownForChild[selectedChild.id]) return;

    const remaining = selectedChild.totalSessions - selectedChild.usedSessions;
    if (remaining <= 1) {
      setModalAlert({
        id: `parent-alert-${selectedChild.id}`,
        studentId: selectedChild.id,
        studentName: selectedChild.fullName,
        studentNickname: selectedChild.nickname,
        className: selectedChild.className,
        parentId: selectedChild.parentId,
        parentName: selectedChild.parentName,
        parentPhone: selectedChild.parentPhone,
        type: remaining <= 0 ? "limit_reached" : "low_balance",
        usedSessions: selectedChild.usedSessions,
        totalSessions: selectedChild.totalSessions,
        createdAt: new Date().toISOString(),
        resolved: false,
      });
    }
    setShownForChild((prev) => ({ ...prev, [selectedChild.id]: true }));
  }, [hydrated, selectedChild, shownForChild]);

  const childLogs = useMemo(
    () => state.attendanceLogs.filter((l) => l.studentId === selectedChild?.id),
    [state.attendanceLogs, selectedChild?.id]
  );

  if (!selectedChild) return null;

  const remaining = Math.max(
    0,
    selectedChild.totalSessions - selectedChild.usedSessions
  );
  const pct = Math.min(
    100,
    Math.round(
      (selectedChild.usedSessions / Math.max(1, selectedChild.totalSessions)) * 100
    )
  );
  const isLimit = remaining === 0;
  const isLow = remaining === 1;

  const waRenewUrl = `${MLC_OFFICIAL_LINKS.whatsapp}?text=${encodeURIComponent(
    lang === "id"
      ? `Halo MLC Preschool, saya ${selectedChild.parentName} (orang tua dari ${selectedChild.fullName}). Saya ingin konfirmasi perpanjangan paket ${selectedChild.className} (${selectedChild.usedSessions}/${selectedChild.totalSessions}). Terima kasih!`
      : `Hello MLC Preschool, I am ${selectedChild.parentName} (parent of ${selectedChild.fullName}). I'd like to renew our ${selectedChild.className} package (${selectedChild.usedSessions}/${selectedChild.totalSessions}). Thank you!`
  )}`;

  return (
    <div className="min-h-screen bg-cream/60 pb-16 text-espresso">
      <BrandHeader
        variant="portal"
        portalLabel={t("Portal Orang Tua", "Parent Portal")}
        userName={selectedChild.parentName}
        onLogout={() => {
          logout();
          router.push("/login");
        }}
      />

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {children.length > 1 ? (
            <div className="inline-flex rounded-full bg-paper p-1">
              {children.map((child) => (
                <button
                  key={child.id}
                  type="button"
                  onClick={() => setSelectedChildId(child.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    child.id === selectedChild.id
                      ? "bg-coral text-paper"
                      : "text-ink-soft hover:text-espresso"
                  }`}
                >
                  {child.nickname} ({child.usedSessions}/{child.totalSessions})
                </button>
              ))}
            </div>
          ) : (
            <span className="text-sm text-ink-soft">{selectedChild.parentName}</span>
          )}

          <Link href="/login" className="text-xs font-semibold text-ink-soft hover:text-coral">
            {t("Ganti Akun", "Switch Account")}
          </Link>
        </div>

        {/* Clean Child Profile & Package Summary */}
        <section className="mt-5 rounded-2xl bg-paper p-6 sm:p-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-cream">
              {selectedChild.photoUrl ? (
                <Image
                  src={assetPath(selectedChild.photoUrl)}
                  alt={selectedChild.fullName}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              ) : (
                <span className="flex h-full w-full items-center justify-center font-display text-xl font-bold text-espresso">
                  {selectedChild.avatarInitials}
                </span>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <h1 className="font-display text-2xl font-bold text-espresso">
                {selectedChild.fullName}
              </h1>
              <p className="mt-0.5 text-sm font-medium text-coral">
                {selectedChild.className} ·{" "}
                {lang === "id" ? selectedChild.ageLabelId : selectedChild.ageLabelEn}
              </p>
              <p className="mt-1.5 text-xs text-ink-soft">
                {selectedChild.schedule} · {selectedChild.facilitatorName}
              </p>
              <p className="mt-1 text-xs text-ink-soft">
                {selectedChild.allergiesOrNotes}
              </p>
            </div>
          </div>

          <div className="mt-6 border-t border-border-warm/80 pt-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <span className="text-xs text-ink-soft">
                  {selectedChild.packageName} · {t("Berlaku s/d", "Valid until")}{" "}
                  {selectedChild.expiryDate}
                </span>
                <p className="font-display mt-0.5 text-2xl font-bold text-espresso">
                  {selectedChild.usedSessions} / {selectedChild.totalSessions}{" "}
                  <span className="text-sm font-normal text-ink-soft">
                    {t("pertemuan", "sessions")}
                  </span>
                </p>
              </div>
              <div className="text-right">
                <span className="block text-xs text-ink-soft">
                  {t("Sisa Kedatangan", "Remaining")}
                </span>
                <span
                  className={`font-display text-2xl font-bold ${
                    isLimit ? "text-alert" : isLow ? "text-warn" : "text-olive"
                  }`}
                >
                  {remaining}x
                </span>
              </div>
            </div>

            <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-cream">
              <div
                className={`h-full rounded-full ${
                  isLimit ? "bg-alert" : isLow ? "bg-warn" : "bg-olive"
                }`}
                style={{ width: `${pct}%` }}
              />
            </div>

            {isLimit || isLow ? (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-cream px-4 py-3 text-xs">
                <span className="font-medium text-espresso">
                  {isLimit
                    ? t(
                        "Paket pertemuan telah selesai. Siap untuk perpanjangan?",
                        "Package complete. Ready to renew?"
                      )
                    : t(
                        "Sisa 1 pertemuan lagi sebelum perpanjangan paket.",
                        "1 session left before package renewal."
                      )}
                </span>
                <a
                  href={waRenewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-olive px-3.5 py-1.5 font-semibold text-paper hover:opacity-90"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>{t("Perpanjang via WA", "Renew via WA")}</span>
                </a>
              </div>
            ) : null}
          </div>
        </section>

        {/* Clean Tabs */}
        <div className="mt-6 inline-flex rounded-full bg-paper p-1">
          <button
            type="button"
            onClick={() => setActiveTab("history")}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === "history"
                ? "bg-espresso text-paper"
                : "text-ink-soft hover:text-espresso"
            }`}
          >
            {t("Riwayat Absensi", "Attendance")} ({childLogs.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("journal")}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === "journal"
                ? "bg-coral text-paper"
                : "text-ink-soft hover:text-espresso"
            }`}
          >
            {t("Jurnal Harian", "Daily Journal")}
          </button>
        </div>

        {/* Hairline-Separated Timeline */}
        <section className="mt-4 divide-y divide-border-warm/80 rounded-2xl bg-paper">
          {childLogs.length === 0 ? (
            <p className="p-8 text-center text-sm text-ink-soft">
              {t("Belum ada riwayat absensi.", "No attendance records yet.")}
            </p>
          ) : (
            childLogs.map((log) => (
              <div key={log.id} className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-sm font-semibold text-espresso">
                    {log.date}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      log.status === "hadir"
                        ? "bg-ok-bg text-ok"
                        : "bg-cream text-caramel"
                    }`}
                  >
                    {log.status === "hadir"
                      ? `${t("Hadir", "Present")} · ${log.sessionNumber}/${log.totalSessions}`
                      : `${log.status.toUpperCase()} · ${t("Tidak potong", "No deduction")}`}
                  </span>
                </div>

                {activeTab === "journal" || log.journalNote ? (
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {log.journalNote}
                  </p>
                ) : null}

                {log.journalPhotoUrl ? (
                  <div className="mt-3 overflow-hidden rounded-2xl bg-cream sm:max-w-sm">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={assetPath(log.journalPhotoUrl)}
                      alt={`Aktivitas ${selectedChild.nickname}`}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                ) : null}

                {log.status === "hadir" ? (
                  <div className="mt-2.5 flex flex-wrap gap-4 text-xs text-ink-soft">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {log.checkInTime} – {log.checkOutTime}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <UserCheck className="h-3.5 w-3.5" />
                      {log.pickupGuardian}
                    </span>
                  </div>
                ) : null}
              </div>
            ))
          )}
        </section>
      </main>

      <AlertModal
        alert={modalAlert}
        viewerRole="parent"
        onClose={() => setModalAlert(null)}
      />
    </div>
  );
}
