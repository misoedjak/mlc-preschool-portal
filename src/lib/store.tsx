"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  AttendanceLog,
  AttendanceStatus,
  AuthSession,
  MlcStoreState,
  MoodType,
  PackageAlert,
  Student,
  TrialLead,
} from "./types";
import { INITIAL_SEED_STATE, STORE_VERSION } from "./seed";

const STORAGE_KEY = "mlc_preschool_store_v1";

export interface CheckInInput {
  studentId: string;
  date: string;
  status: AttendanceStatus;
  checkInTime: string;
  checkOutTime: string;
  pickupGuardian: string;
  recordedBy: string;
  journalNote: string;
  journalPhotoUrl?: string;
  mood: MoodType;
}

export interface CheckInResult {
  log: AttendanceLog;
  triggeredAlert: PackageAlert | null;
  updatedStudent: Student;
}

interface StoreContextValue {
  state: MlcStoreState;
  hydrated: boolean;
  login: (session: AuthSession) => void;
  logout: () => void;
  recordAttendance: (input: CheckInInput) => CheckInResult | null;
  undoAttendance: (logId: string) => void;
  renewPackage: (
    studentId: string,
    packageName: string,
    totalSessions: number,
    expiryDate: string
  ) => void;
  addStudent: (student: Omit<Student, "id" | "cycleNumber" | "pastCycles">) => void;
  resolveAlert: (alertId: string) => void;
  addTrialLead: (lead: Omit<TrialLead, "id" | "createdAt" | "status">) => TrialLead;
  updateTrialLeadStatus: (leadId: string, status: TrialLead["status"]) => void;
  resetDemoData: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function buildWhatsAppReminderUrl(
  studentName: string,
  parentName: string,
  parentPhone: string,
  usedSessions: number,
  totalSessions: number,
  lang: "id" | "en"
): string {
  const cleanedPhone = parentPhone.replace(/[^\d]/g, "");
  const normalizedPhone = cleanedPhone.startsWith("0")
    ? "62" + cleanedPhone.slice(1)
    : cleanedPhone;
  const remaining = Math.max(0, totalSessions - usedSessions);

  const msg =
    lang === "id"
      ? remaining === 0
        ? `Halo ${parentName}, ini dari Marbel Learning Center (MLC Preschool). Kami ingin menginformasikan bahwa paket pertemuan ${studentName} telah selesai (${usedSessions}/${totalSessions} pertemuan). Apakah Ayah/Bunda ingin melanjutkan perpanjangan paket untuk siklus berikutnya? Terima kasih!`
        : `Halo ${parentName}, ini dari Marbel Learning Center (MLC Preschool). Sekadar pengingat hangat bahwa paket pertemuan ${studentName} tersisa ${remaining} pertemuan lagi (${usedSessions}/${totalSessions}). Silakan kabari kami jika ingin menyiapkan perpanjangan paket ya. Terima kasih!`
      : remaining === 0
      ? `Hello ${parentName}, this is Marbel Learning Center (MLC Preschool). ${studentName} has completed their current session package (${usedSessions}/${totalSessions} sessions). Would you like to renew the package for the next cycle? Thank you!`
      : `Hello ${parentName}, this is Marbel Learning Center (MLC Preschool). Just a gentle reminder that ${studentName} has ${remaining} session remaining (${usedSessions}/${totalSessions}). Let us know if you'd like to prepare the renewal. Thank you!`;

  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(msg)}`;
}

export function exportAttendanceCsv(students: Student[], logs: AttendanceLog[]) {
  const studentMap = new Map(students.map((s) => [s.id, s]));
  const headers = [
    "Tanggal",
    "Nama Siswa",
    "Kelas",
    "Status",
    "Pertemuan Ke",
    "Paket",
    "Jam Datang",
    "Jam Pulang",
    "Penjemput",
    "Guru",
    "Catatan Jurnal",
  ];
  const rows = logs.map((log) => {
    const stu = studentMap.get(log.studentId);
    return [
      log.date,
      stu?.fullName ?? log.studentId,
      stu?.className ?? "",
      log.status.toUpperCase(),
      log.sessionNumber ? `${log.sessionNumber}/${log.totalSessions}` : "Tidak potong paket",
      stu?.packageName ?? "",
      log.checkInTime,
      log.checkOutTime,
      log.pickupGuardian,
      log.recordedBy,
      log.journalNote.replace(/"/g, '""'),
    ]
      .map((cell) => `"${cell}"`)
      .join(",");
  });

  const csv = [headers.join(","), ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `mlc-preschool-absensi-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<MlcStoreState>(INITIAL_SEED_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as MlcStoreState;
        if (parsed && parsed.version === STORE_VERSION && Array.isArray(parsed.students)) {
          // Sanitize any stale over-limit counts so usedSessions never exceeds totalSessions
          const sanitized: MlcStoreState = {
            ...parsed,
            students: parsed.students.map((s) => ({
              ...s,
              usedSessions: Math.min(s.usedSessions, s.totalSessions),
            })),
          };
          setState(sanitized);
        }
      }
    } catch {
      // fallback to seed
    }
    setHydrated(true);
  }, []);

  const persist = useCallback((updater: (prev: MlcStoreState) => MlcStoreState) => {
    setState((prev) => {
      const next = updater(prev);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore quota errors
      }
      return next;
    });
  }, []);

  const login = useCallback(
    (session: AuthSession) => {
      persist((prev) => ({ ...prev, session }));
    },
    [persist]
  );

  const logout = useCallback(() => {
    persist((prev) => ({ ...prev, session: null }));
  }, [persist]);

  const recordAttendance = useCallback(
    (input: CheckInInput): CheckInResult | null => {
      const target = state.students.find((s) => s.id === input.studentId);
      if (!target) return null;

      // Prevent duplicate attendance on the same date for the same student
      const alreadyLoggedToday = state.attendanceLogs.some(
        (l) => l.studentId === input.studentId && l.date === input.date
      );
      if (alreadyLoggedToday) return null;

      const deducts = input.status === "hadir";
      // Never allow check-in to exceed package limit (e.g. 9/8 or 12/8)
      if (deducts && target.usedSessions >= target.totalSessions) {
        return null;
      }

      const nextUsed = deducts ? target.usedSessions + 1 : target.usedSessions;
      const remaining = target.totalSessions - nextUsed;

      const updatedStudent: Student = {
        ...target,
        usedSessions: nextUsed,
      };

      const log: AttendanceLog = {
        id: `att-${Date.now()}`,
        studentId: target.id,
        date: input.date,
        status: input.status,
        sessionNumber: deducts ? nextUsed : undefined,
        totalSessions: target.totalSessions,
        checkInTime: deducts ? input.checkInTime || "08:00" : "-",
        checkOutTime: deducts ? input.checkOutTime || "10:00" : "-",
        pickupGuardian: deducts ? input.pickupGuardian || target.parentName : "-",
        recordedBy: input.recordedBy,
        journalNote: input.journalNote,
        journalPhotoUrl: input.journalPhotoUrl,
        mood: input.mood,
      };

      let triggeredAlert: PackageAlert | null = null;
      if (deducts && (remaining === 1 || remaining <= 0)) {
        triggeredAlert = {
          id: `alert-${target.id}-${Date.now()}`,
          studentId: target.id,
          studentName: target.fullName,
          studentNickname: target.nickname,
          className: target.className,
          parentId: target.parentId,
          parentName: target.parentName,
          parentPhone: target.parentPhone,
          type: remaining <= 0 ? "limit_reached" : "low_balance",
          usedSessions: nextUsed,
          totalSessions: target.totalSessions,
          createdAt: new Date().toISOString(),
          resolved: false,
        };
      }

      persist((prev) => ({
        ...prev,
        students: prev.students.map((s) => (s.id === target.id ? updatedStudent : s)),
        attendanceLogs: [log, ...prev.attendanceLogs],
        alerts: triggeredAlert
          ? [
              triggeredAlert,
              ...prev.alerts.map((a) =>
                a.studentId === target.id ? { ...a, resolved: true } : a
              ),
            ]
          : prev.alerts,
      }));

      return { log, triggeredAlert, updatedStudent };
    },
    [state.students, state.attendanceLogs, persist]
  );

  const undoAttendance = useCallback(
    (logId: string) => {
      persist((prev) => {
        const targetLog = prev.attendanceLogs.find((l) => l.id === logId);
        if (!targetLog) return prev;
        const wasPresent = targetLog.status === "hadir";
        return {
          ...prev,
          students: prev.students.map((s) => {
            if (s.id !== targetLog.studentId) return s;
            return {
              ...s,
              usedSessions: wasPresent ? Math.max(0, s.usedSessions - 1) : s.usedSessions,
            };
          }),
          attendanceLogs: prev.attendanceLogs.filter((l) => l.id !== logId),
        };
      });
    },
    [persist]
  );

  const renewPackage = useCallback(
    (studentId: string, packageName: string, totalSessions: number, expiryDate: string) => {
      persist((prev) => ({
        ...prev,
        students: prev.students.map((s) => {
          if (s.id !== studentId) return s;
          return {
            ...s,
            pastCycles: [
              {
                cycleNumber: s.cycleNumber,
                packageName: s.packageName,
                totalSessions: s.totalSessions,
                completedAt: new Date().toISOString().slice(0, 10),
              },
              ...s.pastCycles,
            ],
            cycleNumber: s.cycleNumber + 1,
            packageName,
            totalSessions,
            usedSessions: 0,
            expiryDate,
          };
        }),
        alerts: prev.alerts.map((a) =>
          a.studentId === studentId ? { ...a, resolved: true } : a
        ),
      }));
    },
    [persist]
  );

  const addStudent = useCallback(
    (student: Omit<Student, "id" | "cycleNumber" | "pastCycles">) => {
      const newStudent: Student = {
        ...student,
        id: `stu-${Date.now()}`,
        cycleNumber: 1,
        pastCycles: [],
      };
      persist((prev) => ({
        ...prev,
        students: [newStudent, ...prev.students],
      }));
    },
    [persist]
  );

  const resolveAlert = useCallback(
    (alertId: string) => {
      persist((prev) => ({
        ...prev,
        alerts: prev.alerts.map((a) => (a.id === alertId ? { ...a, resolved: true } : a)),
      }));
    },
    [persist]
  );

  const addTrialLead = useCallback(
    (lead: Omit<TrialLead, "id" | "createdAt" | "status">): TrialLead => {
      const created: TrialLead = {
        ...lead,
        id: `lead-${Date.now()}`,
        createdAt: new Date().toISOString(),
        status: "new",
      };
      persist((prev) => ({
        ...prev,
        trialLeads: [created, ...prev.trialLeads],
      }));
      return created;
    },
    [persist]
  );

  const updateTrialLeadStatus = useCallback(
    (leadId: string, status: TrialLead["status"]) => {
      persist((prev) => ({
        ...prev,
        trialLeads: prev.trialLeads.map((l) => (l.id === leadId ? { ...l, status } : l)),
      }));
    },
    [persist]
  );

  const resetDemoData = useCallback(() => {
    setState(INITIAL_SEED_STATE);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_SEED_STATE));
    } catch {
      // ignore
    }
  }, []);

  return (
    <StoreContext.Provider
      value={{
        state,
        hydrated,
        login,
        logout,
        recordAttendance,
        undoAttendance,
        renewPackage,
        addStudent,
        resolveAlert,
        addTrialLead,
        updateTrialLeadStatus,
        resetDemoData,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useMlcStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useMlcStore must be used within StoreProvider");
  }
  return ctx;
}
