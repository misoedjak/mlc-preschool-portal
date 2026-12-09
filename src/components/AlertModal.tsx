"use client";

import React from "react";
import { AlertTriangle, BellRing, MessageCircle, RefreshCw, X } from "lucide-react";
import { PackageAlert } from "@/lib/types";
import { useLanguage } from "@/lib/i18n";
import { buildWhatsAppReminderUrl } from "@/lib/store";
import { MLC_OFFICIAL_LINKS } from "@/lib/programs";

interface AlertModalProps {
  alert: PackageAlert | null;
  viewerRole: "admin" | "guru" | "parent";
  onClose: () => void;
  onRenewClick?: (studentId: string) => void;
}

export function AlertModal({
  alert,
  viewerRole,
  onClose,
  onRenewClick,
}: AlertModalProps) {
  const { lang, t } = useLanguage();
  if (!alert) return null;

  const isLimit = alert.type === "limit_reached";
  const remaining = Math.max(0, alert.totalSessions - alert.usedSessions);

  const waUrl =
    viewerRole === "parent"
      ? `${MLC_OFFICIAL_LINKS.whatsapp}?text=${encodeURIComponent(
          lang === "id"
            ? `Halo MLC Preschool, saya ${alert.parentName} (orang tua dari ${alert.studentName}). Saya ingin konfirmasi perpanjangan paket pertemuan (${alert.usedSessions}/${alert.totalSessions}). Terima kasih!`
            : `Hello MLC Preschool, I am ${alert.parentName} (parent of ${alert.studentName}). I would like to renew our session package (${alert.usedSessions}/${alert.totalSessions}). Thank you!`
        )}`
      : buildWhatsAppReminderUrl(
          alert.studentName,
          alert.parentName,
          alert.parentPhone,
          alert.usedSessions,
          alert.totalSessions,
          lang
        );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="alert-modal-title"
    >
      <div className="relative w-full max-w-md rounded-[24px] border border-border-warm bg-paper p-6 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-soft hover:bg-cream hover:text-espresso transition-colors"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <div
          className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl ${
            isLimit ? "bg-alert-bg text-alert" : "bg-warn-bg text-warn"
          }`}
        >
          {isLimit ? (
            <BellRing className="h-6 w-6" />
          ) : (
            <AlertTriangle className="h-6 w-6" />
          )}
        </div>

        <h3
          id="alert-modal-title"
          className="font-display text-xl font-semibold text-espresso"
        >
          {isLimit
            ? t("Batas Paket Pertemuan Tercapai!", "Session Package Limit Reached!")
            : t("Pengingat: Sisa 1 Pertemuan Lagi", "Reminder: 1 Session Remaining")}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          {viewerRole === "guru"
            ? t(
                `Absensi ${alert.studentName} (${alert.className}) tercatat di pertemuan ${alert.usedSessions} dari ${alert.totalSessions}. Notifikasi pengingat telah otomatis dikirim ke Admin dan ${alert.parentName}.`,
                `Attendance for ${alert.studentName} (${alert.className}) is recorded at session ${alert.usedSessions} of ${alert.totalSessions}. Renewal alerts have been automatically sent to Admin and ${alert.parentName}.`
              )
            : viewerRole === "parent"
            ? isLimit
              ? t(
                  `${alert.studentNickname} telah menyelesaikan seluruh ${alert.usedSessions} dari ${alert.totalSessions} pertemuan pada paket aktif (${alert.className}). Silakan hubungi tim MLC Preschool untuk perpanjangan paket.`,
                  `${alert.studentNickname} has completed all ${alert.usedSessions} of ${alert.totalSessions} sessions in their active package (${alert.className}). Please reach out to MLC Preschool to renew.`
                )
              : t(
                  `Paket aktif ${alert.studentNickname} (${alert.className}) saat ini berada di pertemuan ${alert.usedSessions} dari ${alert.totalSessions} (tersisa ${remaining} pertemuan lagi).`,
                  `${alert.studentNickname}'s active package (${alert.className}) is now at ${alert.usedSessions} of ${alert.totalSessions} sessions (${remaining} session remaining).`
                )
            : isLimit
            ? t(
                `${alert.studentName} (${alert.className}) telah mencapai ${alert.usedSessions}/${alert.totalSessions} pertemuan. Segera kirim pengingat WhatsApp ke ${alert.parentName} atau perpanjang paketnya.`,
                `${alert.studentName} (${alert.className}) has reached ${alert.usedSessions}/${alert.totalSessions} sessions. Send a WhatsApp reminder to ${alert.parentName} or renew their package now.`
              )
            : t(
                `${alert.studentName} (${alert.className}) tersisa 1 pertemuan lagi (${alert.usedSessions}/${alert.totalSessions}). Anda dapat mengirim pengingat ramah kepada ${alert.parentName}.`,
                `${alert.studentName} (${alert.className}) has 1 session left (${alert.usedSessions}/${alert.totalSessions}). You can send a gentle reminder to ${alert.parentName}.`
              )}
        </p>

        <div className="mt-4 flex items-center justify-between rounded-xl bg-cream px-4 py-3 text-sm">
          <span className="font-medium text-ink-soft">
            {t("Progres Paket", "Package Progress")}
          </span>
          <span
            className={`font-display text-base font-bold ${
              isLimit ? "text-alert" : "text-warn"
            }`}
          >
            {alert.usedSessions} / {alert.totalSessions}{" "}
            {t("Pertemuan", "Sessions")}
          </span>
        </div>

        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          {viewerRole === "admin" && onRenewClick ? (
            <button
              type="button"
              onClick={() => onRenewClick(alert.studentId)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-coral px-4 py-2.5 text-sm font-semibold text-paper hover:bg-coral-hover transition-colors"
            >
              <RefreshCw className="h-4 w-4" />
              <span>{t("Perpanjang Paket", "Renew Package")}</span>
            </button>
          ) : null}

          {viewerRole !== "guru" ? (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
                viewerRole === "parent"
                  ? "bg-olive text-paper hover:opacity-90"
                  : "border border-olive bg-olive-soft text-olive hover:bg-olive hover:text-paper"
              }`}
            >
              <MessageCircle className="h-4 w-4" />
              <span>
                {viewerRole === "parent"
                  ? t("Perpanjang via WhatsApp", "Renew via WhatsApp")
                  : t("Kirim Pengingat WA", "Send WA Reminder")}
              </span>
            </a>
          ) : null}

          <button
            type="button"
            onClick={onClose}
            className={`rounded-full border border-border-warm bg-paper px-4 py-2.5 text-sm font-semibold text-espresso hover:bg-cream transition-colors ${
              viewerRole === "guru" ? "w-full" : ""
            }`}
          >
            {t("Mengerti", "Got it")}
          </button>
        </div>
      </div>
    </div>
  );
}
