import { StaticImageData } from "next/image";
import pkmImg from "@/assets/images/pkm-pendanaan.jpg";
import bnspMobileImg from "@/assets/images/bnsp-mobile.jpg";
import bnspSoftwareImg from "@/assets/images/bnsp-software.jpeg";
import dartImg from "@/assets/images/sertifikat-dart.jpg";
import flutterFundamentalImg from "@/assets/images/sertifikat-fundamental-flutter.jpg";
import flutterPemulaImg from "@/assets/images/sertifikat-membuat-aplikasi.jpg";
import solidImg from "@/assets/images/sertifikat-solid.jpg";

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year: string;
  image: StaticImageData;
}

export const CERTIFICATIONS: Certification[] = [
  {
    id: "pkm-2025",
    name: "PKM Pendanaan",
    issuer: "Kementerian Pendidikan Tinggi, Sains, dan Teknologi",
    year: "2025",
    image: pkmImg,
  },
  {
    id: "bnsp-mobile",
    name: "Junior Mobile Programmer",
    issuer: "BNSP (Badan Nasional Sertifikasi Profesi)",
    year: "2024",
    image: bnspMobileImg,
  },
  {
    id: "bnsp-software",
    name: "Software Development",
    issuer: "BNSP (Badan Nasional Sertifikasi Profesi)",
    year: "2024",
    image: bnspSoftwareImg,
  },
  {
    id: "dicoding-solid",
    name: "Belajar Prinsip Pemrograman SOLID",
    issuer: "Dicoding Indonesia",
    year: "2024",
    image: solidImg,
  },
  {
    id: "dicoding-flutter-fundamental",
    name: "Belajar Fundamental Aplikasi Flutter",
    issuer: "Dicoding Indonesia",
    year: "2023",
    image: flutterFundamentalImg,
  },
  {
    id: "dicoding-flutter-pemula",
    name: "Belajar Membuat Aplikasi Flutter untuk Pemula",
    issuer: "Dicoding Indonesia",
    year: "2023",
    image: flutterPemulaImg,
  },
  {
    id: "dicoding-dart",
    name: "Memulai Pemrograman Dengan Dart",
    issuer: "Dicoding Indonesia",
    year: "2023",
    image: dartImg,
  },
];
