import { IoHomeSharp } from "react-icons/io5";
import { FaFolderOpen } from "react-icons/fa6";
import { FaUser, FaEnvelope } from "react-icons/fa";
import sertiffWebDev from "../assets/about/assistant-web-developer.png";
import sertifOffice from "../assets/about/office.png";
import sertifNetwokAdmin from "../assets/about/associate-network-administrator.png";
import sertifEnglish from "../assets/about/english.png";
import sertifComputerTech from "../assets/about/computer-operator-technician.png";

export const Certificates = [
  {
    id: 1,
    title: "Intermediate Assistant Web Developer - KOMDIGI",
    detail: "Program pelatihan berbasis Standar Kompetensi Kerja Nasional Indonesia (SKKNI), fokus pelatihan ini yaitu membangunm, mengelola, dan melakukan pembaharuan aplikasi berbasis web sesuai dengan standar industri saat ini.",
    materi: ["Memahami HTML, CSS, dan JavaScript", "Memahami sistem CRUD dan database", "Mendeteksi dan memperbaiki kesalahan / error", "Menggunakan library atau component pre-existing"],
    image: sertiffWebDev,
  },
  {
    id: 2,
    title: "Office Administration Management - KEMNAKER",
    detail: "Sertifikat kompetensi oleh Badan Nasional Sertifikasi Profesi (BNSP), pelatihan berlangsung di Balai Besar Pengembangan Latihan Kerja Semarang dengan total 280 jam pelatihan. ",
    materi: ["Melakukan prosedur administrasi", "Memberikan pelayanan kepada client", "Mendokumentasikan hasil kerja", "Mererapkan management waktu", "Menerbitkan dan mengelola dokumen"],
    image: sertifOffice,
  },
  {
    id: 3,
    title: "Associate Network Administrator - KOMDIGI",
    detail:
      "Merupakan salah satu pelatihan dengan program Vocational Blended Learning (VBL) dengan skema Associate Network Administrator, Peserta diharapkan mampu menguasai kompetensi sebagai seorang administrator jaringan sesuaikan dengan standar BNSP.",
    materi: ["Merancang pengalamatan jaringan", "Instalasi perangkat ke sistem jaringan", "Memasang jaringan nirkabel", "Maintenance jaringan secara berkala"],
    image: sertifNetwokAdmin,
  },
  {
    id: 4,
    title: "General English Basic - FLUNGO",
    detail:
      "Pembelajaran mengintegrasikan keterampilan listening, speaking, reading, dan writing melalui dialog, latihan interaktif, kuis, dan evaluasi. Peserta dilatih menggunakan struktur bahasa seperti to be, Present Simple Tense, dan Adjective Comparison agar mampu menerapkan bahasa Inggris secara lebih tepat dalam kehidupan sehari-hari..",
    materi: ["Berkomunikasi menggunakan bahasa inggris sederhana", "Memahami dasar struktur bahasa inggris", "Memahami kosa kata dan ungkapan bahasa inggris"],
    image: sertifEnglish,
  },
  {
    id: 5,
    title: "Computer Operator Technician - KOMDIGI",
    detail:
      "Pelatihan ini dirancang untuk meningkatkan keterampilan esensial dalam pengoperasian komputer sehari-hari sekaligus kemampuan teknis dasar untuk pemeliharaan sistem, seperti troubleshooting hardware untuk menjaga produktivitas kerja tetap optimal",
    materi: ["Mengkonfiguraso Sistem Operasi", "Menggunakan peralatan pheriperal", "Menggunakan software pengolah data", "Melakukan pemeliharaan device"],
    image: sertifComputerTech,
  },
];

export const NavbarMenu = [
  {
    id: 1,
    title: "Home",
    icon: IoHomeSharp,
    link: "#home",
  },
  {
    id: 2,
    title: "About",
    icon: FaUser,
    link: "#about",
  },
  {
    id: 3,
    title: "Work",
    icon: FaFolderOpen,
    link: "#work",
  },
  {
    id: 4,
    title: "Contact",
    icon: FaEnvelope,
    link: "#contact",
  },
];

export const projects = [
  {
    id: 1,
    title: "UKM Universitas Stekom",
    category: "Dynamic Website",
    description: "Website informatif dengan fitur form pendaftaran, login admin, dan CRUD system.",
    technologies: ["HTML", "CSS", "JS", "PHP", "MySQL"],
    artwork: "from-slate-800 via-slate-700 to-slate-500",
  },
  {
    id: 2,
    title: "Renjana Seafood",
    category: "Static Website",
    description: "Modern Landing Page berisi informasi product dan katalog dengan tampilan menarik.",
    technologies: ["Teknologi 1", "Teknologi 2", "Teknologi 3"],
    artwork: "from-stone-700 via-slate-600 to-slate-400",
  },
  {
    id: 3,
    title: "Nama Proyek 03",
    category: "Kategori Proyek",
    description: "Ganti teks ini dengan deskripsi proyek Anda.",
    technologies: ["Teknologi 1", "Teknologi 2", "Teknologi 3"],
    artwork: "from-slate-700 via-slate-600 to-stone-500",
  },
];
