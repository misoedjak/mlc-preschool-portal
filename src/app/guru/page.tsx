"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  BookOpen,
  Calendar,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Lock,
  RotateCcw,
  Search,
  UserCheck,
  X,
} from "lucide-react";
import { BrandHeader } from "@/components/BrandHeader";
import { AlertModal } from "@/components/AlertModal";
import { useLanguage } from "@/lib/i18n";
import { assetPath } from "@/lib/assetPath";
import { useMlcStore } from "@/lib/store";
import { AttendanceStatus, MoodType, PackageAlert, Student } from "@/lib/types";

const MOOD_OPTIONS: { value: MoodType; id: string; en: string }[] = [
  { value: "ceria", id: "Ceria & Antusias", en: "Cheerful & Eager" },
  { value: "aktif", id: "Aktif Eksplorasi", en: "Active Explorer" },
  { value: "tenang", id: "Tenang & Fokus", en: "Calm & Focused" },
  { value: "butuh_pendampingan", id: "Butuh Pendampingan", en: "Needs Extra Support" },
];

export default function GuruPortalPage() {
  const router = useRouter();
  const { lang, t } = useLanguage();
  const { state, recordAttendance, undoAttendance, logout } = useMlcStore();

  const [activeTab, setActiveTab] = useState<"absensi" | "jurnal">("absensi");
  const [selectedDate, setSelectedDate] = useState("2026-12-09");
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [checkInTime, setCheckInTime] = useState("08:00");
  const [checkOutTime, setCheckOutTime] = useState("10:00");
  const [pickupGuardian, setPickupGuardian] = useState("");
  const [journalNote, setJournalNote] = useState("");
  const [journalPhotoUrl, setJournalPhotoUrl] = useState<string>("");
  const [mood, setMood] = useState<MoodType>("ceria");
  const [activeAlert, setActiveAlert] = useState<PackageAlert | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const teacherName =
    state.session?.role === "guru" ? state.session.name : "Miss Rania";

  const filteredStudents = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return state.students;
    return state.students.filter(
      (s) =>
        s.fullName.toLowerCase().includes(q) ||
        s.nickname.toLowerCase().includes(q) ||
        s.className.toLowerCase().includes(q)
    );
  }, [state.students, search]);

  const todayLogs = useMemo(
    () => state.attendanceLogs.filter((l) => l.date === selectedDate),
    [state.attendanceLogs, selectedDate]
  );

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new window.Image();
      img.onload = () => {
        const maxW = 640;
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          setJournalPhotoUrl(canvas.toDataURL("image/jpeg", 0.78));
        }
      };
      if (typeof reader.result === "string") {
        img.src = reader.result;
      }
    };
    reader.readAsDataURL(file);
  };

  const handleQuickAction = (student: Student, status: AttendanceStatus) => {
    const defaultNote =
      status === "hadir"
        ? journalNote.trim() ||
          `${student.nickname} mengikuti sesi ${student.className} dengan antusias.`
        : journalNote.trim() ||
          `${status === "izin" ? "Izin" : "Sakit"} — tidak memotong kuota paket.`;

    const res = recordAttendance({
      studentId: student.id,
      date: selectedDate,
      status,
      checkInTime,
      checkOutTime,
      pickupGuardian: pickupGuardian.trim() || student.parentName,
      recordedBy: teacherName,
      journalNote: defaultNote,
      journalPhotoUrl: journalPhotoUrl || undefined,
      mood,
    });

    if (!res) return;

    setExpandedId(null);
    setJournalNote("");
    setJournalPhotoUrl("");
    setPickupGuardian("");

    if (res.triggeredAlert) {
      setActiveAlert(res.triggeredAlert);
    } else {
      setToastMsg(
        status === "hadir"
          ? t(
              `${student.nickname} tercatat hadir (${res.updatedStudent.usedSessions}/${res.updatedStudent.totalSessions}).`,
              `${student.nickname} marked present (${res.updatedStudent.usedSessions}/${res.updatedStudent.totalSessions}).`
            )
          : t(
              `${student.nickname} tercatat ${status} (paket tidak terpotong).`,
              `${student.nickname} logged as ${status} (no session deducted).`
            )
      );
      setTimeout(() => setToastMsg(null), 3500);
    }
  };

  return (
    <div className="min-h-screen bg-cream/60 pb-24 text-espresso md:pb-14">
      <BrandHeader
        variant="portal"
        portalLabel={t("Portal Guru", "Teacher Portal")}
        userName={teacherName}
        onLogout={() => {
          logout();
          router.push("/login");
        }}
      />

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-espresso">
              {t("Absensi", "Daily")}{" "}
              <span className="text-olive">{t("Kelas.", "Check-in.")}</span>
            </h1>
            <p className="mt-1 text-sm text-ink-soft">
              {t(
                "Hanya Hadir yang memotong paket. Maksimal 1 catatan per siswa per hari.",
                "Only Present deducts a session. Limited to one entry per student per day."
              )}
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs font-semibold text-ink-soft">
            <Link href="/admin" className="hover:text-espresso">
              Admin
            </Link>
            <span>/</span>
            <Link href="/parent" className="hover:text-espresso">
              {t("Orang Tua", "Parent")}
            </Link>
          </div>
        </div>

        {/* Clean Controls Bar */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="hidden items-center gap-1 rounded-full bg-paper p-1 md:inline-flex">
            <button
              type="button"
              onClick={() => setActiveTab("absensi")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === "absensi"
                  ? "bg-espresso text-paper"
                  : "text-ink-soft hover:text-espresso"
              }`}
            >
              {t("Daftar Siswa", "Students")}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("jurnal")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                activeTab === "jurnal"
                  ? "bg-espresso text-paper"
                  : "text-ink-soft hover:text-espresso"
              }`}
            >
              {t("Jurnal Hari Ini", "Today's Journals")} ({todayLogs.length})
            </button>
          </div>

          <div className="flex flex-1 items-center gap-2.5 sm:max-w-md">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("Cari siswa...", "Search student...")}
                className="w-full rounded-full bg-paper py-2 pl-9 pr-4 text-sm text-espresso placeholder:text-ink-soft/70"
              />
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-paper px-3 py-2 text-xs font-medium text-espresso">
              <Calendar className="h-3.5 w-3.5 text-caramel" />
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="bg-transparent text-xs font-semibold text-espresso focus:outline-none"
              />
            </div>
          </div>
        </div>

        {toastMsg ? (
          <div className="mt-4 flex items-center gap-2 rounded-2xl bg-ok-bg px-4 py-3 text-sm font-medium text-ok">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{toastMsg}</span>
          </div>
        ) : null}

        {activeTab === "absensi" ? (
          <section className="mt-5 divide-y divide-border-warm/80 rounded-2xl bg-paper">
            {filteredStudents.map((stu) => {
              const remaining = Math.max(0, stu.totalSessions - stu.usedSessions);
              const isLimit = remaining === 0;
              const isLow = remaining === 1;
              const isExpanded = expandedId === stu.id;
              const existingTodayLog = todayLogs.find((l) => l.studentId === stu.id);

              return (
                <div key={stu.id} className="p-4 sm:p-5">
                  <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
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
                      <div className="min-w-0">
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
                        <p className="text-xs text-ink-soft">{stu.className}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {existingTodayLog ? (
                        <>
                          <span className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-ok-bg px-3.5 py-1.5 text-xs font-semibold text-ok">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>
                              {t("Sudah Absen", "Checked In")} ({existingTodayLog.status})
                            </span>
                          </span>
                          <button
                            type="button"
                            onClick={() => undoAttendance(existingTodayLog.id)}
                            className="inline-flex min-h-[40px] items-center gap-1 rounded-full bg-cream px-3 py-1.5 text-xs font-semibold text-ink-soft hover:text-espresso"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            <span>{t("Batalkan", "Undo")}</span>
                          </button>
                        </>
                      ) : isLimit ? (
                        <>
                          <span className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-alert-bg px-3.5 py-1.5 text-xs font-semibold text-alert">
                            <Lock className="h-3.5 w-3.5" />
                            <span>{t("Paket Habis", "Limit Reached")}</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => handleQuickAction(stu, "izin")}
                            className="min-h-[40px] rounded-full bg-cream px-3 py-1.5 text-xs font-semibold text-ink-soft hover:text-espresso"
                          >
                            {t("Izin", "Excused")}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleQuickAction(stu, "sakit")}
                            className="min-h-[40px] rounded-full bg-cream px-3 py-1.5 text-xs font-semibold text-ink-soft hover:text-espresso"
                          >
                            {t("Sakit", "Sick")}
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => handleQuickAction(stu, "hadir")}
                            className="min-h-[40px] rounded-full bg-olive px-4 py-1.5 text-xs font-semibold text-paper hover:opacity-90"
                          >
                            {t("Hadir", "Present")}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleQuickAction(stu, "izin")}
                            className="min-h-[40px] rounded-full bg-cream px-3 py-1.5 text-xs font-semibold text-ink-soft hover:text-espresso"
                          >
                            {t("Izin", "Excused")}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleQuickAction(stu, "sakit")}
                            className="min-h-[40px] rounded-full bg-cream px-3 py-1.5 text-xs font-semibold text-ink-soft hover:text-espresso"
                          >
                            {t("Sakit", "Sick")}
                          </button>
                          <button
                            type="button"
                            onClick={() => setExpandedId(isExpanded ? null : stu.id)}
                            className="min-h-[40px] rounded-full px-3 py-1.5 text-xs font-semibold text-coral hover:bg-coral-soft"
                          >
                            {isExpanded ? t("Tutup", "Close") : t("+ Jurnal", "+ Journal")}
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {isExpanded ? (
                    <div className="mt-4 grid gap-3 rounded-xl bg-cream/80 p-4 sm:grid-cols-3">
                      <div>
                        <label className="block text-xs font-medium text-ink-soft">
                          {t("Jam Datang", "Drop-off")}
                        </label>
                        <input
                          type="time"
                          value={checkInTime}
                          onChange={(e) => setCheckInTime(e.target.value)}
                          className="mt-1 w-full rounded-lg bg-paper px-3 py-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-ink-soft">
                          {t("Jam Pulang", "Pick-up")}
                        </label>
                        <input
                          type="time"
                          value={checkOutTime}
                          onChange={(e) => setCheckOutTime(e.target.value)}
                          className="mt-1 w-full rounded-lg bg-paper px-3 py-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-ink-soft">
                          {t("Penjemput", "Guardian")}
                        </label>
                        <input
                          type="text"
                          value={pickupGuardian}
                          onChange={(e) => setPickupGuardian(e.target.value)}
                          placeholder={stu.parentName}
                          className="mt-1 w-full rounded-lg bg-paper px-3 py-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-ink-soft">
                          Mood
                        </label>
                        <select
                          value={mood}
                          onChange={(e) => setMood(e.target.value as MoodType)}
                          className="mt-1 w-full rounded-lg bg-paper px-3 py-2 text-xs"
                        >
                          {MOOD_OPTIONS.map((m) => (
                            <option key={m.value} value={m.value}>
                              {lang === "id" ? m.id : m.en}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-medium text-ink-soft">
                          {t("Catatan Jurnal Harian", "Daily Journal Note")}
                        </label>
                        <input
                          type="text"
                          value={journalNote}
                          onChange={(e) => setJournalNote(e.target.value)}
                          placeholder={t(
                            "Aktivitas anak hari ini...",
                            "Today's activities..."
                          )}
                          className="mt-1 w-full rounded-lg bg-paper px-3 py-2 text-xs"
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="block text-xs font-medium text-ink-soft">
                          {t("Foto Aktivitas Anak (opsional)", "Activity Photo (optional)")}
                        </label>
                        <div className="mt-1.5 flex flex-wrap items-center gap-3">
                          <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-paper px-4 py-2 text-xs font-semibold text-espresso hover:bg-butter">
                            <Camera className="h-3.5 w-3.5 text-coral" />
                            <span>{t("Unggah Foto", "Upload Photo")}</span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handlePhotoUpload}
                              className="hidden"
                            />
                          </label>
                          <button
                            type="button"
                            onClick={() =>
                              setJournalPhotoUrl("/images/mlc/playground.jpg")
                            }
                            className="rounded-full bg-paper px-3.5 py-2 text-xs font-medium text-ink-soft hover:text-espresso"
                          >
                            {t("Pakai Foto Kelas Demo", "Use Demo Photo")}
                          </button>
                          {journalPhotoUrl ? (
                            <div className="relative h-12 w-16 overflow-hidden rounded-lg bg-paper">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={assetPath(journalPhotoUrl)}
                                alt="Preview"
                                className="h-full w-full object-cover"
                              />
                              <button
                                type="button"
                                onClick={() => setJournalPhotoUrl("")}
                                className="absolute right-0.5 top-0.5 rounded-full bg-espresso/80 p-0.5 text-paper"
                                aria-label="Remove photo"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </div>
                          ) : null}
                        </div>
                      </div>
                      <div className="flex justify-end sm:col-span-3">
                        <button
                          type="button"
                          onClick={() => handleQuickAction(stu, "hadir")}
                          className="rounded-full bg-coral px-5 py-2 text-xs font-semibold text-paper hover:bg-coral-hover"
                        >
                          {t("Simpan Hadir & Jurnal", "Save Present & Journal")}
                        </button>
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </section>
        ) : (
          <section className="mt-5 divide-y divide-border-warm/80 rounded-2xl bg-paper">
            {todayLogs.length === 0 ? (
              <p className="p-8 text-center text-sm text-ink-soft">
                {t("Belum ada jurnal untuk tanggal ini.", "No journals for this date yet.")}
              </p>
            ) : (
              todayLogs.map((log) => {
                const stu = state.students.find((s) => s.id === log.studentId);
                return (
                  <div key={log.id} className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-espresso">
                        {stu?.fullName ?? log.studentId}
                      </h3>
                      <span className="text-xs font-semibold text-olive">
                        {log.status.toUpperCase()}
                        {log.sessionNumber
                          ? ` · ${log.sessionNumber}/${log.totalSessions}`
                          : ""}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-ink-soft">{log.journalNote}</p>
                    {log.journalPhotoUrl ? (
                      <div className="mt-3 overflow-hidden rounded-xl bg-cream sm:max-w-xs">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={assetPath(log.journalPhotoUrl)}
                          alt="Foto aktivitas"
                          className="aspect-[4/3] w-full object-cover"
                        />
                      </div>
                    ) : null}
                    <div className="mt-2.5 flex gap-4 text-xs text-ink-soft">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {log.checkInTime} – {log.checkOutTime}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <UserCheck className="h-3.5 w-3.5" />
                        {log.pickupGuardian}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </section>
        )}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-border-warm bg-paper/95 backdrop-blur-md md:hidden">
        <div className="grid grid-cols-2">
          <button
            type="button"
            onClick={() => setActiveTab("absensi")}
            className={`flex flex-col items-center gap-1 py-3 text-xs font-semibold ${
              activeTab === "absensi" ? "text-coral" : "text-ink-soft"
            }`}
          >
            <ClipboardCheck className="h-5 w-5" />
            <span>{t("Absensi", "Check-in")}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("jurnal")}
            className={`flex flex-col items-center gap-1 py-3 text-xs font-semibold ${
              activeTab === "jurnal" ? "text-coral" : "text-ink-soft"
            }`}
          >
            <BookOpen className="h-5 w-5" />
            <span>
              {t("Jurnal", "Journals")} ({todayLogs.length})
            </span>
          </button>
        </div>
      </nav>

      <AlertModal
        alert={activeAlert}
        viewerRole="guru"
        onClose={() => setActiveAlert(null)}
      />
    </div>
  );
}
