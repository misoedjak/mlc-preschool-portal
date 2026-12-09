export type Language = "id" | "en";

export type UserRole = "admin" | "guru" | "parent";

export type AttendanceStatus = "hadir" | "izin" | "sakit";

export type MoodType = "ceria" | "tenang" | "aktif" | "butuh_pendampingan";

export interface PastCycle {
  cycleNumber: number;
  packageName: string;
  totalSessions: number;
  completedAt: string;
}

export interface Student {
  id: string;
  fullName: string;
  nickname: string;
  dob: string;
  ageLabelId: string;
  ageLabelEn: string;
  gender: "Laki-laki" | "Perempuan";
  avatarBg: string;
  avatarInitials: string;
  photoUrl?: string;
  className: string;
  programTrack: "Regular Program" | "After School Program";
  schedule: string;
  facilitatorName: string;
  allergiesOrNotes: string;
  parentId: string;
  parentName: string;
  parentRelation: string;
  parentPhone: string;
  parentEmail: string;
  packageName: string;
  totalSessions: number;
  usedSessions: number;
  expiryDate: string;
  cycleNumber: number;
  pastCycles: PastCycle[];
}

export interface AttendanceLog {
  id: string;
  studentId: string;
  date: string;
  status: AttendanceStatus;
  sessionNumber?: number;
  totalSessions: number;
  checkInTime: string;
  checkOutTime: string;
  pickupGuardian: string;
  recordedBy: string;
  journalNote: string;
  journalPhotoUrl?: string;
  mood: MoodType;
}

export interface PackageAlert {
  id: string;
  studentId: string;
  studentName: string;
  studentNickname: string;
  className: string;
  parentId: string;
  parentName: string;
  parentPhone: string;
  type: "low_balance" | "limit_reached";
  usedSessions: number;
  totalSessions: number;
  createdAt: string;
  resolved: boolean;
}

export interface TrialLead {
  id: string;
  createdAt: string;
  status: "new" | "contacted" | "scheduled";
  childFullName: string;
  childNickname: string;
  childDob: string;
  childGender: string;
  ageGroup: string;
  hasAllergyOrSpecialNeeds: "Ya" | "Tidak";
  allergyDetail: string;
  parentFullName: string;
  relationship: string;
  whatsapp: string;
  domicile: "Bekasi" | "Di luar Bekasi";
  cityIfOutside: string;
  email: string;
  vehicle: string;
  instagram: string;
  trialDate: string;
  trialSession: string;
  sources: string[];
  expectation: string;
  consentData: boolean;
  consentComms: boolean;
}

export interface AuthSession {
  role: UserRole;
  name: string;
  parentId?: string;
  email: string;
}

export interface MlcStoreState {
  version: number;
  students: Student[];
  attendanceLogs: AttendanceLog[];
  alerts: PackageAlert[];
  trialLeads: TrialLead[];
  session: AuthSession | null;
}
