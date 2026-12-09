export interface ProgramItem {
  id: string;
  category: "regular" | "afterschool" | "beyond";
  name: string;
  ageId: string;
  ageEn: string;
  frequencyId: string;
  frequencyEn: string;
  classSizeId: string;
  classSizeEn: string;
  durationId: string;
  durationEn: string;
  scheduleId: string;
  scheduleEn: string;
  sessionsId: string;
  sessionsEn: string;
  summaryId: string;
  summaryEn: string;
  focusId: string[];
  focusEn: string[];
  registrationFee?: string;
  sppFeeId: string;
  sppFeeEn: string;
  developmentFee?: string;
  accent: "olive" | "caramel" | "coral";
}

export const MLC_OFFICIAL_LINKS = {
  instagram: "https://www.instagram.com/mlc.preschool/",
  linktree: "https://linktr.ee/marbellearningcenter",
  booklet:
    "https://drive.google.com/drive/folders/1XeHSMuOPZoaZ7ku-D2ECcO0Av7E1DpQQ?usp=sharing",
  googleForm:
    "https://docs.google.com/forms/d/e/1FAIpQLSddK44HSFhJAWn8rsCUW0vUnrEyRrUSEu6f1Qyq5jnGn0UrEg/viewform",
  whatsapp: "https://wa.me/6282114898272",
  phoneDisplay: "0821-1489-8272",
  email: "marbellearningcenter@gmail.com",
  address:
    "Ruko Greenhills, Jl. Kemang Sari No. 05, RT.002/RW.011, Jatikramat, Kec. Jatiasih, Kota Bekasi, Jawa Barat 17421",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=MLC+Preschool+Ruko+Greenhills+Jl.+Kemang+Sari+No.05+Jatikramat+Bekasi",
};

export const MLC_PROGRAMS: ProgramItem[] = [
  {
    id: "baby-marbel",
    category: "regular",
    name: "Baby Marbel",
    ageId: "1 – 2,5 Tahun",
    ageEn: "1 – 2.5 Years",
    frequencyId: "2x Pertemuan / Minggu",
    frequencyEn: "2 Sessions / Week",
    classSizeId: "Maks. 8 Anak/Kelas",
    classSizeEn: "Max 8 Kids/Class",
    durationId: "1,5 Jam/Sesi",
    durationEn: "1.5 Hrs/Session",
    scheduleId: "Senin & Kamis · Selasa & Jumat · Rabu & Sabtu",
    scheduleEn: "Mon & Thu · Tue & Fri · Wed & Sat",
    sessionsId: "08.00–09.30 · 10.00–11.30 · 13.30–15.00",
    sessionsEn: "08:00–09:30 · 10:00–11:30 · 13:30–15:00",
    summaryId:
      "Pengalaman awal interaksi sosial dan eksplorasi sensorik yang aman sebagai fondasi tumbuh kembang utuh.",
    summaryEn:
      "Safe early social interaction and sensory exploration to build a holistic developmental foundation.",
    focusId: [
      "Kelekatan emosional & rasa aman",
      "Respon rangsangan sensorik",
      "Motorik dasar & rutinitas awal",
    ],
    focusEn: [
      "Emotional bonding & sense of safety",
      "Sensory response & curiosity",
      "Foundational motor skills & routines",
    ],
    developmentFee: "Rp8.750.000",
    registrationFee: "Rp800.000",
    sppFeeId: "Rp750.000 / bln",
    sppFeeEn: "Rp750,000 / mo",
    accent: "coral",
  },
  {
    id: "mini-marbel",
    category: "regular",
    name: "Mini Marbel",
    ageId: "2,5 – 4 Tahun",
    ageEn: "2.5 – 4 Years",
    frequencyId: "3x Pertemuan / Minggu",
    frequencyEn: "3 Sessions / Week",
    classSizeId: "Maks. 6 Anak/Kelas",
    classSizeEn: "Max 6 Kids/Class",
    durationId: "2 Jam/Sesi",
    durationEn: "2 Hrs/Session",
    scheduleId: "Senin, Rabu, dan Jumat",
    scheduleEn: "Monday, Wednesday & Friday",
    sessionsId: "08.00–10.00 · 13.30–15.30",
    sessionsEn: "08:00–10:00 · 13:30–15:30",
    summaryId:
      "Mendorong eksplorasi lingkungan melalui aktivitas motorik dan sensorik, rutinitas, serta pengenalan emosi.",
    summaryEn:
      "Encourages active exploration through joyful motor and sensory play, daily routines, and early emotional awareness.",
    focusId: [
      "Koordinasi motorik kasar & halus",
      "Kosakata awal & komunikasi dua arah",
      "Kemandirian & empati awal",
    ],
    focusEn: [
      "Gross & fine motor coordination",
      "Early vocabulary & two-way speech",
      "Confidence, routines & early empathy",
    ],
    developmentFee: "Rp8.750.000",
    registrationFee: "Rp800.000",
    sppFeeId: "Rp750.000 / bln",
    sppFeeEn: "Rp750,000 / mo",
    accent: "olive",
  },
  {
    id: "marbel-play-school",
    category: "regular",
    name: "Marbel Play School",
    ageId: "4 – 5 Tahun",
    ageEn: "4 – 5 Years",
    frequencyId: "5x Pertemuan / Minggu",
    frequencyEn: "5 Sessions / Week",
    classSizeId: "Maks. 6 Anak/Kelas",
    classSizeEn: "Max 6 Kids/Class",
    durationId: "2 Jam/Sesi",
    durationEn: "2 Hrs/Session",
    scheduleId: "Senin – Jumat",
    scheduleEn: "Monday – Friday",
    sessionsId: "08.00–10.00 · 13.30–15.30",
    sessionsEn: "08:00–10:00 · 13:30–15:30",
    summaryId:
      "Mengembangkan imajinasi, komunikasi, dan interaksi sosial melalui eksplorasi tematik dan bermain peran.",
    summaryEn:
      "Nurtures imagination, expressive communication, and social collaboration through thematic play and storytelling.",
    focusId: [
      "Bahasa & narasi sederhana",
      "Ekspresi diri lewat seni & drama",
      "Kolaborasi dalam kelompok kecil",
    ],
    focusEn: [
      "Language & simple storytelling",
      "Self-expression through art & drama",
      "Small-group collaboration & values",
    ],
    developmentFee: "Rp8.750.000",
    registrationFee: "Rp800.000",
    sppFeeId: "Rp850.000 / bln",
    sppFeeEn: "Rp850,000 / mo",
    accent: "caramel",
  },
  {
    id: "marbel-ready-class",
    category: "regular",
    name: "Marbel Ready Class",
    ageId: "5 – 6 Tahun",
    ageEn: "5 – 6 Years",
    frequencyId: "5x Pertemuan / Minggu",
    frequencyEn: "5 Sessions / Week",
    classSizeId: "Maks. 6 Anak/Kelas",
    classSizeEn: "Max 6 Kids/Class",
    durationId: "3 Jam/Sesi",
    durationEn: "3 Hrs/Session",
    scheduleId: "Senin – Jumat",
    scheduleEn: "Monday – Friday",
    sessionsId: "08.00–11.00 · 13.30–16.30",
    sessionsEn: "08:00–11:00 · 13:30–16:30",
    summaryId:
      "Menumbuhkan kesiapan belajar formal, kemandirian, dan berpikir reflektif lewat proyek dan pemecahan masalah.",
    summaryEn:
      "Builds school readiness, independent thinking, and social responsibility through projects and guided discussion.",
    focusId: [
      "Pra-literasi & pra-numerasi",
      "Menyelesaikan tugas mandiri",
      "Berpikir kritis & tanggung jawab",
    ],
    focusEn: [
      "Pre-literacy & pre-numeracy",
      "Independent task completion",
      "Critical thinking & responsibility",
    ],
    developmentFee: "Rp8.750.000",
    registrationFee: "Rp800.000",
    sppFeeId: "Rp950.000 / bln",
    sppFeeEn: "Rp950,000 / mo",
    accent: "olive",
  },
  {
    id: "fun-calistung",
    category: "afterschool",
    name: "Fun Calistung",
    ageId: "4 – 6 Tahun",
    ageEn: "4 – 6 Years",
    frequencyId: "2x / Minggu (8x / Bulan)",
    frequencyEn: "2x / Week (8 Sessions / Mo)",
    classSizeId: "Maks. 6 Anak/Kelas",
    classSizeEn: "Max 6 Kids/Class",
    durationId: "1 Jam/Sesi",
    durationEn: "1 Hr/Session",
    scheduleId: "Senin & Kamis · Selasa & Jumat · Rabu & Sabtu",
    scheduleEn: "Mon & Thu · Tue & Fri · Wed & Sat",
    sessionsId: "16.00–17.00",
    sessionsEn: "16:00–17:00",
    summaryId:
      "Membaca, menulis, dan berhitung lewat eksplorasi benda konkret dan permainan—tanpa drilling yang menekan anak.",
    summaryEn:
      "Play-based reading, writing, and arithmetic through hands-on mini projects—without stressful rote drilling.",
    focusId: ["Cinta huruf & angka", "Kesiapan belajar alami", "Keberanian mencoba"],
    focusEn: ["Joyful literacy & numeracy", "Natural learning readiness", "Confidence to try"],
    registrationFee: "Rp500.000",
    sppFeeId: "Rp400.000 / bln",
    sppFeeEn: "Rp400,000 / mo",
    accent: "coral",
  },
  {
    id: "marbel-quranic",
    category: "afterschool",
    name: "Marbel Quranic",
    ageId: "4 – 9 Tahun (Level 1–3)",
    ageEn: "4 – 9 Years (Levels 1–3)",
    frequencyId: "2x / Minggu (8x / Bulan)",
    frequencyEn: "2x / Week (8 Sessions / Mo)",
    classSizeId: "Maks. 6 Anak/Kelas",
    classSizeEn: "Max 6 Kids/Class",
    durationId: "1 – 1,5 Jam/Sesi",
    durationEn: "1 – 1.5 Hrs/Session",
    scheduleId: "Senin & Rabu · Selasa & Jumat · Rabu & Sabtu",
    scheduleEn: "Mon & Wed · Tue & Fri · Wed & Sat",
    sessionsId: "11.00–12.00 · 14.00–15.00 · 16.00–17.30",
    sessionsEn: "11:00–12:00 · 14:00–15:00 · 16:00–17:30",
    summaryId:
      "Belajar huruf hijaiyah, doa harian, kisah inspiratif, dan adab dasar melalui metode visual, kinestetik, dan cerita.",
    summaryEn:
      "Child-friendly Quranic learning covering hijaiyah, daily prayers, inspiring stories, and everyday manners.",
    focusId: ["Huruf hijaiyah & doa harian", "Adab berbagi & bersyukur", "Pendekatan cerita & visual"],
    focusEn: ["Hijaiyah & daily prayers", "Gratitude & gentle manners", "Visual & story-based learning"],
    registrationFee: "Rp500.000",
    sppFeeId: "Rp400.000 / bln",
    sppFeeEn: "Rp400,000 / mo",
    accent: "olive",
  },
  {
    id: "marbel-english",
    category: "afterschool",
    name: "Marbel English",
    ageId: "4 – 9 Tahun (Kinder & Kids)",
    ageEn: "4 – 9 Years (Kinder & Kids)",
    frequencyId: "2x / Minggu (8x / Bulan)",
    frequencyEn: "2x / Week (8 Sessions / Mo)",
    classSizeId: "Maks. 6 Anak/Kelas",
    classSizeEn: "Max 6 Kids/Class",
    durationId: "1 Jam/Sesi",
    durationEn: "1 Hr/Session",
    scheduleId: "Selasa & Jumat · Rabu & Sabtu · Senin & Kamis",
    scheduleEn: "Tue & Fri · Wed & Sat · Mon & Thu",
    sessionsId: "11.00–12.00 · 16.00–17.00",
    sessionsEn: "11:00–12:00 · 16:00–17:00",
    summaryId:
      "Belajar Bahasa Inggris dengan mengalaminya—lewat tema nyata, lagu, cerita, dan aktivitas ekspresif.",
    summaryEn:
      "Experiential English through real-life themes, songs, stories, and expressive interactive games.",
    focusId: ["Kosakata tematik nyata", "Berani berbicara aktif", "Kinder (4–6) & Kids (7–9)"],
    focusEn: ["Contextual thematic vocabulary", "Active speaking confidence", "Kinder (4–6) & Kids (7–9)"],
    registrationFee: "Rp500.000",
    sppFeeId: "Rp400.000 / bln",
    sppFeeEn: "Rp400,000 / mo",
    accent: "caramel",
  },
  {
    id: "marbel-art-craft",
    category: "afterschool",
    name: "Marbel Art & Craft",
    ageId: "4 – 6 Tahun",
    ageEn: "4 – 6 Years",
    frequencyId: "2x / Minggu (8x / Bulan)",
    frequencyEn: "2x / Week (8 Sessions / Mo)",
    classSizeId: "Maks. 6 Anak/Kelas",
    classSizeEn: "Max 6 Kids/Class",
    durationId: "1 Jam/Sesi",
    durationEn: "1 Hr/Session",
    scheduleId: "Senin & Kamis · Selasa & Jumat · Rabu & Sabtu",
    scheduleEn: "Mon & Thu · Tue & Fri · Wed & Sat",
    sessionsId: "11.00–12.00",
    sessionsEn: "11:00–12:00",
    summaryId:
      "Ruang bebas berkarya lewat kolase, melukis jari, dan bahan alam untuk melatih imajinasi dan motorik halus.",
    summaryEn:
      "A creative studio for collage, finger painting, clay, and natural materials—building fine motor control and pride.",
    focusId: ["Ekspresi diri & imajinasi", "Koordinasi motorik halus", "Ketekunan & percaya diri"],
    focusEn: ["Creative self-expression", "Fine motor coordination", "Patience & creative pride"],
    registrationFee: "Rp500.000",
    sppFeeId: "Rp400.000 / bln",
    sppFeeEn: "Rp400,000 / mo",
    accent: "coral",
  },
  {
    id: "popup-class",
    category: "beyond",
    name: "Pop-Up Class",
    ageId: "1 – 12 Tahun",
    ageEn: "1 – 12 Years",
    frequencyId: "Sesi Khusus & Liburan",
    frequencyEn: "Special & Holiday Sessions",
    classSizeId: "Kelompok Kecil",
    classSizeEn: "Small Groups",
    durationId: "Tematik",
    durationEn: "Thematic",
    scheduleId: "Sensory Play · Leader Class · Public Speaking",
    scheduleEn: "Sensory Play · Leader Class · Public Speaking",
    sessionsId: "Akhir Pekan & Holiday Season",
    sessionsEn: "Weekends & Holiday Season",
    summaryId:
      "Kelas tematik seru untuk Toddler, Kinder, Kids, hingga Pre-Teen—termasuk Sensory Play dan Public Speaking.",
    summaryEn:
      "Thematic weekend and holiday classes from Toddler to Pre-Teen, featuring Sensory Play, Leader Class, and Public Speaking.",
    focusId: ["Sensory Play Rp150rb (Holiday Rp75rb)", "Leader Class Rp300rb (Holiday Rp150rb)", "Public Speaking"],
    focusEn: ["Sensory Play Rp150k (Holiday Rp75k)", "Leader Class Rp300k (Holiday Rp150k)", "Public Speaking"],
    sppFeeId: "Mulai Rp75.000",
    sppFeeEn: "From Rp75,000",
    accent: "caramel",
  },
  {
    id: "family-series",
    category: "beyond",
    name: "Marbel Family Series",
    ageId: "Untuk Orang Tua",
    ageEn: "For Parents & Families",
    frequencyId: "Berkala",
    frequencyEn: "Periodic Sessions",
    classSizeId: "Komunitas Orang Tua",
    classSizeEn: "Parent Community",
    durationId: "Seminar & Workshop",
    durationEn: "Seminars & Workshops",
    scheduleId: "Seminar Parenting Rutin & Workshop Tematik",
    scheduleEn: "Parenting Seminars & Thematic Workshops",
    sessionsId: "Jadwal Berkala",
    sessionsEn: "Periodic Schedule",
    summaryId:
      "Mendampingi orang tua memahami tumbuh kembang anak—seperti 'Mendampingi Anak Belajar Tanpa Drama' dan 'Stimulasi Bermain di Rumah'.",
    summaryEn:
      "Practical parenting seminars and hands-on workshops helping families grow together with confidence and warmth.",
    focusId: ["Seminar bersama narasumber ahli", "Workshop studi kasus ringan", "Komunitas keluarga suportif"],
    focusEn: ["Expert-led parenting talks", "Interactive practical workshops", "Supportive parent community"],
    sppFeeId: "Sesuai Sesi",
    sppFeeEn: "Per Session",
    accent: "olive",
  },
  {
    id: "psychological-services",
    category: "beyond",
    name: "Psychological Services",
    ageId: "Anak & Keluarga",
    ageEn: "Children & Families",
    frequencyId: "Dengan Janji Temu",
    frequencyEn: "By Appointment",
    classSizeId: "Privat (Ruang Psikolog)",
    classSizeEn: "Private (Psychologist Room)",
    durationId: "Sesuai Asesmen",
    durationEn: "Per Assessment",
    scheduleId: "Psikolog Pendidikan · Psikolog Anak · Keluarga",
    scheduleEn: "Educational · Child · Adult & Family Psychologists",
    sessionsId: "Tersedia Terapi Tumbuh Kembang",
    sessionsEn: "Developmental Therapy Available",
    summaryId:
      "Layanan profesional untuk asesmen psikologis, dukungan emosional keluarga, serta terapi tumbuh kembang anak.",
    summaryEn:
      "Professional psychological assessments, emotional support for parents and children, and child developmental therapy.",
    focusId: ["Psikolog Pendidikan & Anak", "Psikolog Dewasa / Keluarga", "Terapi Tumbuh Kembang Anak"],
    focusEn: ["Educational & Child Psychology", "Family Counseling", "Child Developmental Therapy"],
    sppFeeId: "Konsultasi WA",
    sppFeeEn: "WhatsApp Inquiry",
    accent: "coral",
  },
];

export const MLC_FUNZONES = [
  {
    id: "receptionist",
    nameId: "Resepsionis & Sambutan Hangat",
    nameEn: "Warm Reception",
    image: "/images/mlc/receptionist.jpg",
  },
  {
    id: "playground",
    nameId: "Playground & Area Bermain",
    nameEn: "Indoor Playground",
    image: "/images/mlc/playground.jpg",
  },
  {
    id: "mini-library",
    nameId: "Mini Library",
    nameEn: "Mini Library",
    image: "/images/mlc/mini-library.jpg",
  },
  {
    id: "classroom",
    nameId: "Ruang Kelas Nyaman",
    nameEn: "Bright Classrooms",
    image: "/images/mlc/classroom.jpg",
  },
  {
    id: "locker-room",
    nameId: "Locker Room Anak",
    nameEn: "Kids Locker Room",
    image: "/images/mlc/locker-room.jpg",
  },
  {
    id: "psychologist-room",
    nameId: "Ruang Psikolog",
    nameEn: "Psychologist Room",
    image: "/images/mlc/psychologist-room.jpg",
  },
];

export const BUNDLE_OF_JOY = [
  {
    titleId: "Full Payment",
    titleEn: "Full Payment",
    discountId: "Diskon 15%",
    discountEn: "15% Off",
    detailId: "Biaya Pengembangan Pendidikan · Rp8.750.000 → Rp7.437.500",
    detailEn: "Education Development Fee · Rp8,750,000 → Rp7,437,500",
    periodId: "Sepanjang Tahun",
    periodEn: "Year-round",
  },
  {
    titleId: "Family Package",
    titleEn: "Family Package",
    discountId: "Diskon 10%",
    discountEn: "10% Off",
    detailId: "Untuk kakak-beradik · Rp8.750.000 → Rp7.875.000",
    detailEn: "For siblings · Rp8,750,000 → Rp7,875,000",
    periodId: "Triwulan",
    periodEn: "Quarterly",
  },
  {
    titleId: "Membership",
    titleEn: "Membership",
    discountId: "Hemat Rp750.000",
    discountEn: "Save Rp750,000",
    detailId: "Biaya Pengembangan · Rp8.750.000 → Rp8.000.000",
    detailEn: "Development Fee · Rp8,750,000 → Rp8,000,000",
    periodId: "Periode Pendaftaran",
    periodEn: "Enrollment Period",
  },
  {
    titleId: "Refer-a-Friend",
    titleEn: "Refer-a-Friend",
    discountId: "Diskon 5%",
    discountEn: "5% Off",
    detailId: "Biaya Pendaftaran · Rp800.000 → Rp760.000",
    detailEn: "Registration Fee · Rp800,000 → Rp760,000",
    periodId: "Triwulan",
    periodEn: "Quarterly",
  },
];
