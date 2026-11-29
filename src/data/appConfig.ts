export interface TeamMember {
  name: string;
  role: string;
}

export interface AppConfig {
  projectName: string;
  shortTitle: string;
  courseTitle: string;
  themeTitle: string;
  targetSchool: {
    name: string;
    district: string;
    regency: string;
    province: string;
    address: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  institution: string;
  academicYear: string;
  teamMembers: TeamMember[];
  contact: {
    email: string;
    phone: string;
    address: string;
  };
}

export const appConfig: AppConfig = {
  projectName: "Pengembangan Multimedia Interaktif Berbasis Website — Geografi Kelas X SMA",
  shortTitle: "GeoSpatialX MMI",
  courseTitle: "Mata Pelajaran Geografi Kelas X SMA",
  themeTitle: "Dinamika Geosfer — Manusia, Ruang, dan Lingkungan",
  targetSchool: {
    name: "SMA Negeri 1 Mejayan",
    district: "Kec. Mejayan",
    regency: "Kab. Madiun",
    province: "Jawa Timur",
    address: "Jl. Panglima Sudirman No. 82, Caruban, Kec. Mejayan, Kab. Madiun, Jawa Timur 63153",
    coordinates: {
      lat: -7.5458,
      lng: 111.6601,
    },
  },
  institution: "S-1 Teknologi Pendidikan — Universitas Negeri Surabaya (UNESA)",
  academicYear: "2026",
  teamMembers: [
    { name: "Ridwan P.J.N.", role: "Lead Developer & Instructional Designer" },
    { name: "Genta A.S.", role: "GIS & Spatial Content Specialist" },
    { name: "Adelia S.", role: "Media & Visual Assets Designer" },
    { name: "Novi L.R.", role: "Curriculum & Assessment Evaluator" },
    { name: "Salma A.C.H.", role: "Multimedia & Audio Narrator" },
  ],
  contact: {
    email: "mmi.geografi@unesa.ac.id",
    phone: "0856 0867 3357",
    address: "SMA Negeri 1 Mejayan, Jl. Panglima Sudirman No. 82, Caruban, Kab. Madiun / Gedung O6 FIP UNESA Lidah Wetan, Surabaya",
  },
};
