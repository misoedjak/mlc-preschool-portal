"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  BellRing,
  Calendar,
  Download,
  MessageCircle,
  Plus,
  RefreshCw,
  RotateCcw,
  Users,
} from "lucide-react";
import { BrandHeader } from "@/components/BrandHeader";
import { AlertModal } from "@/components/AlertModal";
import { RenewModal } from "@/components/RenewModal";
import { useLanguage } from "@/lib/i18n";
import { assetPath } from "@/lib/assetPath";
import {
  buildWhatsAppReminderUrl,
  exportAttendanceCsv,
  useMlcStore,
} from "@/lib/store";
import { PackageAlert, Student } from "@/lib/types";

export default function AdminPortalPage() {
  const router = useRouter();
  const { lang, t } = useLanguage();
  const {
    state,
    hydrated,
    logout,
    renewPackage,
    addStudent,
    updateTrialLeadStatus,
    resetDemoData,
  } = useMlcStore();

  const [activeTab, setActiveTab] = useState<"students" | "alerts" | "trials">(
    "students"
  );
  const [modalAlert, setModalAlert] = useState<PackageAlert | null>(null);
  const [hasShownInitialPopup, setHasShownInitialPopup] = useState(false);
  const [renewTarget, setRenewTarget] = useState<Student | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const [newStu, setNewStu] = useState({
    fullName: "",
    nickname: "",
    dob: "2022-06-10",
    gender: "Perempuan" as "Laki-laki" | "Perempuan",
    className: "Fun Calistung (4–6 Thn)",
    schedule: "Senin & Kamis · 16.00–17.00",
    facilitatorName: "Miss Rania",
    parentName: "",
    parentPhone: "",
    totalSessions: 8,
  });

  const activeAlerts = useMemo(
    () => state.alerts.filter((a) => !a.resolved),
    [state.alerts]
  );

  useEffect(() => {
    if (!hydrated || hasShownInitialPopup) return;
    const urgent =
      activeAlerts.find((a) => a.type === "limit_reached") ?? activeAlerts[0];
    if (urgent) setModalAlert(urgent);
    setHasShownInitialPopup(true);
  }, [hydrated, hasShownInitialPopup, activeAlerts]);

  const stats = useMemo(() => {
    const lowBalance = state.students.filter(
      (s) => s.totalSessions - s.usedSessions === 1
    ).length;
    const limitReached = state.students.filter(
      (s) => s.totalSessions - s.usedSessions <= 0
    ).length;
    return {
      totalStudents: state.students.length,
      totalLogs: state.attendanceLogs.length,
      lowBalance,
      limitReached,
    };
  }, [state.students, state.attendanceLogs]);

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    const initials = newStu.fullName
      .split(" ")
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? "")
      .join("");
    addStudent({
      fullName: newStu.fullName,
      nickname: newStu.nickname || newStu.fullName.split(" ")[0],
      dob: newStu.dob,
      ageLabelId: "4 Tahun",
      ageLabelEn: "4 Years Old",
      gender: newStu.gender,
      avatarBg: "#D95B7A",
      avatarInitials: initials || "ML",
      className: newStu.className,
      programTrack: newStu.className.includes("Marbel")
        ? "Regular Program"
        : "After School Program",
      schedule: newStu.schedule,
      facilitatorName: newStu.facilitatorName,
      allergiesOrNotes: "Tidak ada catatan khusus.",
      parentId: `par-${Date.now()}`,
      parentName: newStu.parentName,
      parentRelation: "Orang Tua",
      parentPhone: newStu.parentPhone,
      parentEmail: "orangtua@example.com",
      packageName: `Paket ${newStu.totalSessions}x Pertemuan`,
      totalSessions: newStu.totalSessions,
      usedSessions: 0,
      expiryDate: "2027-02-28",
    });
    setShowAddForm(false);
    setNewStu({
      ...newStu,
      fullName: "",
      nickname: "",
      parentName: "",
      parentPhone: "",
    });
  };

  return (
    <div className="min-h-screen bg-cream/60 pb-24 text-espresso md:pb-14">
      <BrandHeader
        variant="portal"
        portalLabel={t("Portal Admin", "Admin Portal")}
        userName={state.session?.name ?? "Ibu Fira"}
        onLogout={() => {
          logout();
          router.push("/login");
        }}
      />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-espresso">
              Dashboard <span className="text-coral">Admin.</span>
            </h1>
            <p className="mt-1 text-sm text-ink-soft">
              {t(
                "Kelola paket pertemuan siswa, pengingat WhatsApp, dan pendaftaran Trial.",
                "Manage session packages, WhatsApp reminders, and Trial leads."
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/guru"
              className="rounded-full bg-paper px-3.5 py-2 text-xs font-semibold text-espresso hover:bg-butter"
            >
              {t("Portal Guru", "Teacher Portal")}
            </Link>
            <button
              type="button"
              onClick={() => exportAttendanceCsv(state.students, state.attendanceLogs)}
              className="inline-flex items-center gap-1.5 rounded-full bg-olive-soft px-3.5 py-2 text-xs font-semibold text-olive hover:bg-olive hover:text-paper transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              <span>CSV</span>
            </button>
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-1.5 rounded-full bg-paper px-3.5 py-2 text-xs font-semibold text-ink-soft hover:text-espresso"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Calm Minimalist KPI Strip */}
        <section className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="rounded-2xl bg-paper p-5">
            <span className="text-xs text-ink-soft">{t("Siswa Aktif", "Students")}</span>
            <p className="font-display mt-1 text-3xl font-bold text-espresso">
              {stats.totalStudents}
            </p>
          </div>
          <div className="rounded-2xl bg-paper p-5">
            <span className="text-xs text-ink-soft">{t("Total Absensi", "Check-ins")}</span>
            <p className="font-display mt-1 text-3xl font-bold text-olive">
              {stats.totalLogs}
            </p>
          </div>
          <div className="rounded-2xl bg-warn-bg/60 p-5">
            <span className="text-xs font-medium text-warn">
              {t("Sisa 1 Sesi", "1 Left")}
            </span>
            <p className="font-display mt-1 text-3xl font-bold text-warn">
              {stats.lowBalance}
            </p>
          </div>
          <div className="rounded-2xl bg-alert-bg/60 p-5">
            <span className="text-xs font-medium text-alert">
              {t("Paket Selesai", "Limit Reached")}
            </span>
            <p className="font-display mt-1 text-3xl font-bold text-alert">
              {stats.limitReached}
            </p>
          </div>
        </section>

        {/* Clean Tab Bar */}
        <div className="mt-6 hidden items-center justify-between md:flex">
          <div className="inline-flex rounded-full bg-paper p-1">
            <button
              type="button"
              onClick={() => setActiveTab("students")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === "students"
                  ? "bg-espresso text-paper"
                  : "text-ink-soft hover:text-espresso"
              }`}
            >
              {t("Siswa & Paket", "Students & Packages")}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("alerts")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === "alerts"
                  ? "bg-coral text-paper"
                  : "text-ink-soft hover:text-espresso"
              }`}
            >
              {t("Notifikasi", "Alerts")} ({activeAlerts.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("trials")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === "trials"
                  ? "bg-olive text-paper"
                  : "text-ink-soft hover:text-espresso"
              }`}
            >
              Trial ({state.trialLeads.length})
            </button>
          </div>

          {activeTab === "students" ? (
            <button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-full bg-coral px-4 py-2 text-xs font-semibold text-paper hover:bg-coral-hover"
            >
              <Plus className="h-4 w-4" />
              <span>{t("Tambah Siswa", "Add Student")}</span>
            </button>
          ) : null}
        </div>

        {/* STUDENTS TAB */}
        {activeTab === "students" ? (
          <section className="mt-5">
            {showAddForm ? (
              <form
                onSubmit={handleAddStudent}
                className="mb-4 grid gap-3 rounded-2xl bg-paper p-5 sm:grid-cols-3"
              >
                <input
                  required
                  placeholder={t("Nama Lengkap Anak *", "Child Full Name *")}
                  value={newStu.fullName}
                  onChange={(e) => setNewStu({ ...newStu, fullName: e.target.value })}
                  className="rounded-xl bg-cream px-3 py-2 text-sm"
                />
                <input
                  placeholder={t("Nama Panggilan", "Nickname")}
                  value={newStu.nickname}
                  onChange={(e) => setNewStu({ ...newStu, nickname: e.target.value })}
                  className="rounded-xl bg-cream px-3 py-2 text-sm"
                />
                <select
                  value={newStu.className}
                  onChange={(e) => setNewStu({ ...newStu, className: e.target.value })}
                  className="rounded-xl bg-cream px-3 py-2 text-sm"
                >
                  <option value="Baby Marbel (1–2,5 Thn)">Baby Marbel (1–2,5 Thn)</option>
                  <option value="Mini Marbel (2,5–4 Thn)">Mini Marbel (2,5–4 Thn)</option>
                  <option value="Marbel Play School (4–5 Thn)">Marbel Play School (4–5 Thn)</option>
                  <option value="Fun Calistung (4–6 Thn)">Fun Calistung (4–6 Thn)</option>
                  <option value="Marbel English (4–6 Thn)">Marbel English (4–6 Thn)</option>
                </select>
                <input
                  required
                  placeholder={t("Nama Orang Tua *", "Parent Name *")}
                  value={newStu.parentName}
                  onChange={(e) => setNewStu({ ...newStu, parentName: e.target.value })}
                  className="rounded-xl bg-cream px-3 py-2 text-sm"
                />
                <input
                  required
                  placeholder={t("WhatsApp (08xx) *", "WhatsApp (08xx) *")}
                  value={newStu.parentPhone}
                  onChange={(e) => setNewStu({ ...newStu, parentPhone: e.target.value })}
                  className="rounded-xl bg-cream px-3 py-2 text-sm"
                />
                <select
                  value={newStu.totalSessions}
                  onChange={(e) =>
                    setNewStu({ ...newStu, totalSessions: Number(e.target.value) })
                  }
                  className="rounded-xl bg-cream px-3 py-2 text-sm"
                >
                  <option value={4}>Paket 4x Pertemuan</option>
                  <option value={8}>Paket 8x Pertemuan</option>
                  <option value={12}>Paket 12x Pertemuan</option>
                </select>
                <div className="flex justify-end gap-2 sm:col-span-3">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="rounded-full bg-cream px-4 py-2 text-xs font-semibold text-espresso"
                  >
                    {t("Batal", "Cancel")}
                  </button>
                  <button
                    type="submit"
                    className="rounded-full bg-olive px-5 py-2 text-xs font-semibold text-paper"
                  >
                    {t("Simpan", "Save")}
                  </button>
                </div>
              </form>
            ) : null}

            <div className="divide-y divide-border-warm/80 rounded-2xl bg-paper">
              {state.students.map((stu) => {
                const remaining = Math.max(0, stu.totalSessions - stu.usedSessions);
                const pct = Math.min(
                  100,
                  Math.round((stu.usedSessions / Math.max(1, stu.totalSessions)) * 100)
                );
                const isLimit = remaining === 0;
                const isLow = remaining === 1;
                const waUrl = buildWhatsAppReminderUrl(
                  stu.fullName,
                  stu.parentName,
                  stu.parentPhone,
                  stu.usedSessions,
                  stu.totalSessions,
                  lang
                );

                return (
                  <div
                    key={stu.id}
                    className="flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-cream">
                        {stu.photoUrl ? (
                          <Image
                            src={assetPath(stu.photoUrl)}
                            alt={stu.nickname}
                            fill
                            className="object-cover"
                            sizes="44px"
                          />
                        ) : (
                          <span className="flex h-full w-full items-center justify-center font-display text-sm font-bold text-espresso">
                            {stu.avatarInitials}
                          </span>
                        )}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="font-display text-base font-semibold text-espresso">
                            {stu.fullName}
                          </h2>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              isLimit
                                ? "bg-alert-bg text-alert"
                                : isLow
                                ? "bg-warn-bg text-warn"
                                : "bg-ok-bg text-ok"
                            }`}
                          >
                            {stu.usedSessions}/{stu.totalSessions}
                          </span>
                        </div>
                        <p className="text-xs text-ink-soft">
                          {stu.className} · {stu.parentName}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                      <div className="w-full sm:w-40">
                        <div className="h-2 w-full overflow-hidden rounded-full bg-cream">
                          <div
                            className={`h-full rounded-full ${
                              isLimit ? "bg-alert" : isLow ? "bg-warn" : "bg-olive"
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setRenewTarget(stu)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-coral px-3.5 py-1.5 text-xs font-semibold text-paper hover:bg-coral-hover"
                        >
                          <RefreshCw className="h-3.5 w-3.5" />
                          <span>{t("Perpanjang", "Renew")}</span>
                        </button>
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-olive-soft px-3 py-1.5 text-xs font-semibold text-olive hover:bg-olive hover:text-paper transition-colors"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>WA</span>
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ) : null}

        {/* ALERTS TAB */}
        {activeTab === "alerts" ? (
          <section className="mt-5 divide-y divide-border-warm/80 rounded-2xl bg-paper">
            {activeAlerts.length === 0 ? (
              <p className="p-8 text-center text-sm text-ink-soft">
                {t("Tidak ada notifikasi aktif.", "No active alerts.")}
              </p>
            ) : (
              activeAlerts.map((alert) => {
                const stu = state.students.find((s) => s.id === alert.studentId);
                return (
                  <div
                    key={alert.id}
                    className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <h3 className="font-display text-base font-semibold text-espresso">
                        {alert.studentName} ({alert.usedSessions}/{alert.totalSessions})
                      </h3>
                      <p className="text-xs text-ink-soft">
                        {alert.className} · {alert.parentName}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setModalAlert(alert)}
                        className="rounded-full bg-cream px-3.5 py-1.5 text-xs font-semibold text-espresso"
                      >
                        {t("Pop-up", "Pop-up")}
                      </button>
                      {stu ? (
                        <button
                          type="button"
                          onClick={() => setRenewTarget(stu)}
                          className="rounded-full bg-coral px-4 py-1.5 text-xs font-semibold text-paper"
                        >
                          {t("Perpanjang", "Renew")}
                        </button>
                      ) : null}
                    </div>
                  </div>
                );
              })
            )}
          </section>
        ) : null}

        {/* TRIALS TAB */}
        {activeTab === "trials" ? (
          <section className="mt-5 divide-y divide-border-warm/80 rounded-2xl bg-paper">
            {state.trialLeads.map((lead) => (
              <div
                key={lead.id}
                className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-start"
              >
                <div>
                  <h3 className="font-display text-base font-semibold text-espresso">
                    {lead.childFullName} ({lead.ageGroup})
                  </h3>
                  <p className="mt-0.5 text-xs text-ink-soft">
                    {lead.parentFullName} ({lead.relationship}) · WA {lead.whatsapp} ·{" "}
                    {lead.vehicle}
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-espresso">
                    {lead.trialDate} — {lead.trialSession}
                  </p>
                </div>
                <select
                  value={lead.status}
                  onChange={(e) =>
                    updateTrialLeadStatus(
                      lead.id,
                      e.target.value as "new" | "contacted" | "scheduled"
                    )
                  }
                  className="rounded-full bg-cream px-3.5 py-1.5 text-xs font-semibold text-espresso"
                >
                  <option value="new">{t("Baru", "New")}</option>
                  <option value="contacted">{t("Dihubungi", "Contacted")}</option>
                  <option value="scheduled">{t("Terjadwal", "Scheduled")}</option>
                </select>
              </div>
            ))}
          </section>
        ) : null}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-border-warm bg-paper/95 backdrop-blur-md md:hidden">
        <div className="grid grid-cols-3">
          <button
            type="button"
            onClick={() => setActiveTab("students")}
            className={`flex flex-col items-center gap-1 py-3 text-xs font-semibold ${
              activeTab === "students" ? "text-coral" : "text-ink-soft"
            }`}
          >
            <Users className="h-5 w-5" />
            <span>{t("Siswa", "Students")}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("alerts")}
            className={`flex flex-col items-center gap-1 py-3 text-xs font-semibold ${
              activeTab === "alerts" ? "text-coral" : "text-ink-soft"
            }`}
          >
            <BellRing className="h-5 w-5" />
            <span>Alert ({activeAlerts.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("trials")}
            className={`flex flex-col items-center gap-1 py-3 text-xs font-semibold ${
              activeTab === "trials" ? "text-coral" : "text-ink-soft"
            }`}
          >
            <Calendar className="h-5 w-5" />
            <span>Trial ({state.trialLeads.length})</span>
          </button>
        </div>
      </nav>

      <AlertModal
        alert={modalAlert}
        viewerRole="admin"
        onClose={() => setModalAlert(null)}
        onRenewClick={(studentId) => {
          const found = state.students.find((s) => s.id === studentId) ?? null;
          setModalAlert(null);
          setRenewTarget(found);
        }}
      />

      <RenewModal
        student={renewTarget}
        onClose={() => setRenewTarget(null)}
        onConfirm={renewPackage}
      />
    </div>
  );
}
