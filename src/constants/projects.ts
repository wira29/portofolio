import { StaticImageData } from "next/image";

// Import images
import growscanImg from "@/assets/projects/portofoolio-growscan-home.jpg";
import anemiacareImg from "@/assets/projects/portofolio-anemiacare-home.jpg";
import mijurnalImg from "@/assets/projects/portofolio-mijurnal-home.jpg";
import smanesaImg from "@/assets/projects/portofolio-smanesa.png";
import azziaImg from "@/assets/projects/portofolio-azzia.png";
import sipjakiImg from "@/assets/projects/portofolio-sipjaki.png";
import rotasiImg from "@/assets/projects/portofolio-rotasi.jpg";
import simpadaImg from "@/assets/projects/portofoliio-simpada.png";
import sijariImg from "@/assets/projects/portofolio-sijari.png";
import dayamediaImg from "@/assets/projects/portofolio-dayamedia.png";
import indianaImg from "@/assets/projects/portofolio-indiana-jones.png";
import kustacareImg from "@/assets/projects/portofolio-kustacare.jpg";

export type ProjectCategory = "Mobile" | "Fullstack" | "IoT";

export interface Project {
  id: string;
  title: string;
  description: string;
  role: string;
  technologies: string[];
  category: ProjectCategory;
  image: StaticImageData;
  problem: string;
  solution: string;
  responsibilities: string[];
  results: string[];
  links?: {
    github?: string;
    demo?: string;
  };
}

export const PROJECTS: Project[] = [
  {
    id: "growscan",
    title: "GrowScan",
    description: "Agricultural mobile application for plant disease detection and growth monitoring using AI.",
    role: "Mobile Developer",
    technologies: ["Flutter", "Dart", "TensorFlow Lite", "Firebase"],
    category: "Mobile",
    image: growscanImg,
    problem: "Farmers often struggle to identify crop diseases early, leading to significant yield losses. Manual identification is time-consuming and prone to error.",
    solution: "GrowScan uses on-device machine learning (TensorFlow Lite) to analyze leaf images in real-time and provide instant diagnosis and treatment recommendations.",
    responsibilities: [
      "Integrated TensorFlow Lite model for plant disease classification.",
      "Developed high-performance camera interface for image capture.",
      "Implemented offline-first data synchronization with Firebase.",
      "Architected clean and scalable Flutter codebase using BLoC pattern."
    ],
    results: [
      "Reduced disease identification time by 90%.",
      "Achieved 94% accuracy in identifying 15 common crop diseases.",
      "Supported over 500+ active users during pilot testing phase."
    ]
  },
  {
    id: "rotasi-news",
    title: "Aplikasi Berita ROTASI",
    description: "Digital news platform providing up-to-date information and featured articles for the community.",
    role: "Mobile Developer",
    technologies: ["Flutter", "Dart", "REST API", "OneSignal"],
    category: "Mobile",
    image: rotasiImg,
    problem: "Delivering real-time news updates with high engagement across different user segments in a performant manner.",
    solution: "Built a high-performance news app with category-based browsing, real-time push notifications, and a clean reading interface.",
    responsibilities: [
      "Developed the entire mobile frontend using Flutter and Dart.",
      "Integrated secure REST APIs for news fetching and category management.",
      "Implemented OneSignal for targeted real-time push notifications.",
      "Optimized image caching and content loading for smooth performance."
    ],
    results: [
      "Improved news delivery speed with instant notifications.",
      "Increased user engagement by 40% through personalized categories.",
      "Highly stable application with 99.9% crash-free sessions."
    ]
  },
  {
    id: "sipjaki",
    title: "SIPJAKI (GIS Jalan & Jembatan)",
    description: "Geographic Information System for monitoring road and bridge conditions.",
    role: "Fullstack Developer",
    technologies: ["Next.js", "Laravel", "Leaflet", "PostgreSQL"],
    category: "Fullstack",
    image: sipjakiImg,
    problem: "Infrastructure monitoring was previously managed through fragmented spreadsheets, making it difficult for the public and government to visualize road conditions.",
    solution: "Built a centralized GIS platform that maps road and bridge conditions in real-time, allowing for efficient maintenance planning and transparent reporting.",
    responsibilities: [
      "Developed interactive map dashboard using Leaflet.js.",
      "Built robust REST API with Laravel for spatial data management.",
      "Implemented secure admin panel for field surveyors.",
      "Optimized database queries for high-volume spatial data."
    ],
    results: [
      "Streamlined maintenance reporting process for local authorities.",
      "Provided 100% visibility of bridge conditions across the region.",
      "Enabled faster response times for critical road repairs."
    ]
  },
  {
    id: "anemiacare",
    title: "AnemiaCare",
    description: "Health-tech solution for anemia monitoring and dietary management with AI insights.",
    role: "Mobile Developer",
    technologies: ["Flutter", "Dart", "Provider", "REST API"],
    category: "Mobile",
    image: anemiacareImg,
    problem: "Patients with anemia often find it difficult to track their iron intake and correlate it with their symptoms over time.",
    solution: "AnemiaCare provides an intuitive interface for tracking nutrition, medication, and symptoms, coupled with AI-driven dietary advice.",
    responsibilities: [
      "Developed iron-tracking logic based on nutritional databases.",
      "Implemented symptom logging and trend visualization.",
      "Integrated third-party APIs for food data retrieval.",
      "Ensured data privacy and secure storage of health records."
    ],
    results: [
      "Improved patient compliance with iron supplements by 40%.",
      "Helped users identify nutritional gaps through clear reporting.",
      "Featured as a recommended app in health monitoring pilots."
    ]
  },
  {
    id: "mijurnal",
    title: "MiJurnal",
    description: "Internship journaling platform for vocational students and industry mentors.",
    role: "Mobile Developer",
    technologies: ["Flutter", "Dart", "Clean Architecture"],
    category: "Mobile",
    image: mijurnalImg,
    problem: "Traditional paper-based internship journals were difficult for teachers to verify and for students to maintain.",
    solution: "A digital journaling platform that allows students to log activities, upload photos, and receive verified industry mentor feedback.",
    responsibilities: [
      "Applied Clean Architecture principles for better maintainability.",
      "Built offline journaling mode using local database storage.",
      "Developed mentor approval and feedback workflow.",
      "Implemented push notifications for deadline reminders."
    ],
    results: [
      "Digitized journaling for over 200+ vocational students.",
      "Reduced teacher verification time by over 60%.",
      "Achieved 98% student adoption rate in participating schools."
    ]
  },
  {
    id: "azzia",
    title: "Azzia",
    description: "Integrated inventory and sales management system for retail businesses.",
    role: "Fullstack Developer",
    technologies: ["Laravel", "Flutter", "MySQL"],
    category: "Fullstack",
    image: azziaImg,
    problem: "Small retail businesses often lose track of inventory across multiple outlets without an integrated POS system.",
    solution: "A comprehensive solution featuring a Laravel web admin for stock management and a Flutter mobile app for point-of-sale operations.",
    responsibilities: [
      "Developed multi-tenant database structure for inventory tracking.",
      "Built real-time sales reporting and dashboard analytics.",
      "Implemented barcode scanning feature for faster checkouts.",
      "Managed deployment and server configuration on VPS."
    ],
    results: [
      "Improved inventory accuracy by 30% for local businesses.",
      "Enabled real-time sales tracking across multiple locations.",
      "Reduced time spent on daily stock auditing."
    ]
  },
  {
    id: "simpada",
    title: "SIMPADA",
    description: "Sistem Informasi Manajemen Pajak Daerah for efficient regional tax collection.",
    role: "Fullstack Developer",
    technologies: ["Laravel", "Bootstrap", "MySQL", "PHP"],
    category: "Fullstack",
    image: simpadaImg,
    problem: "Regional tax collection was manual and prone to leakage, with difficult reporting for local governments.",
    solution: "Developed a comprehensive tax management system that digitizes the entire collection and reporting process.",
    responsibilities: [
      "Designed regional tax database schema.",
      "Built multi-level user access for various tax departments.",
      "Developed automated tax invoice generation.",
      "Implemented real-time collection dashboards."
    ],
    results: [
      "Increased regional tax transparency.",
      "Reduced reporting time for government officials.",
      "Improved data accuracy in regional financial planning."
    ]
  },
  {
    id: "sijari",
    title: "SIJARI",
    description: "Specialized tracking and reporting system for industrial and regional management.",
    role: "Fullstack Developer",
    technologies: ["Next.js", "Laravel", "MySQL"],
    category: "Fullstack",
    image: sijariImg,
    problem: "Coordinating field activities and reporting across multiple departments was inefficient and lacked real-time synchronization.",
    solution: "A unified platform for data entry, task tracking, and instant reporting with multi-platform synchronization.",
    responsibilities: [
      "Architected real-time data sync between web and mobile.",
      "Built dynamic reporting module for department heads.",
      "Implemented automated task assignment logic.",
      "Optimized performance for high-concurrency usage."
    ],
    results: [
      "Improved cross-department coordination speed by 50%.",
      "Enabled 24/7 real-time reporting accessibility.",
      "Centralized critical data into a single source of truth."
    ]
  },
  {
    id: "perizinan-smanesa",
    title: "Perizinan SMANESA",
    description: "Comprehensive school management and student licensing system.",
    role: "Mobile Developer",
    technologies: ["Flutter", "Dart", "GetX"],
    category: "Mobile",
    image: smanesaImg,
    problem: "Managing student leave permissions manually led to communication gaps between teachers, students, and parents.",
    solution: "A digital licensing system where students request leave, teachers approve, and parents are notified instantly via the app.",
    responsibilities: [
      "Designed and implemented permission request workflows.",
      "Developed automated QR code generation for gate verification.",
      "Integrated real-time notification system for approvals.",
      "Optimized mobile app performance for older devices."
    ],
    results: [
      "Eliminated paper waste for school permission letters.",
      "Enhanced student security through digital gate verification.",
      "Received positive feedback from 95% of parents and faculty."
    ]
  },
  {
    id: "indiana-jones",
    title: "Indiana Jones Tech Adventure",
    description: "Interactive narrative-driven technical platform for media and educational engagement.",
    role: "Fullstack Developer",
    technologies: ["Next.js", "GSAP", "Tailwind CSS"],
    category: "Fullstack",
    image: indianaImg,
    problem: "Static technical content often fails to engage users, leading to lower retention and information absorption.",
    solution: "An immersive, gamified technical showcase using advanced GSAP animations and narrative-driven UI components.",
    responsibilities: [
      "Developed complex scroll-triggered animations with GSAP.",
      "Designed immersive narrative UI elements.",
      "Implemented high-performance asset loading.",
      "Optimized for 60FPS motion performance."
    ],
    results: [
      "Significantly increased user engagement time.",
      "Created a memorable, interactive brand experience.",
      "Awarded for creative technical implementation."
    ]
  }
];
