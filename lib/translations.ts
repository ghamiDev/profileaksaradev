export type Language = "id" | "en" | "ja";

export interface TranslationContent {
  meta: {
    title: string;
  };
  nav: {
    menuAria: string;
    services: string;
    process: string;
    tech: string;
    industries: string;
    portfolio: string;
    viewServices: string;
    consultShort: string;
    consultExtra: string;
    langAria: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    pills: string[];
    mockupUrl: string;
    mockupTitle: string;
    mockupSample: string;
    statToday: string;
    statPending: string;
    statDone: string;
    statusNew: string;
    statusProcessing: string;
    statusCompleted: string;
    phoneTitle: string;
    phoneBtn: string;
  };
  stats: Array<{
    value: string;
    label: string;
  }>;
  whyUs: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      number: string;
      title: string;
      desc: string;
    }>;
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      badge: string;
      title: string;
      desc: string;
    }>;
    ctaTitle: string;
    ctaDesc: string;
    ctaBtn: string;
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: Array<{
      number: string;
      title: string;
      desc: string;
    }>;
    handoverTitle: string;
    handoverItems: string[];
  };
  tech: {
    eyebrow: string;
    title: string;
    subtitle: string;
    categories: Array<{
      title: string;
      items: string[];
    }>;
    codeSample: string;
    apiNote: string;
  };
  industries: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{
      title: string;
      desc: string;
    }>;
  };
  portfolio: {
    eyebrow: string;
    title: string;
    openDemo: string;
    projects: Array<{
      title: string;
      desc: string;
      tags: string[];
      link: string;
    }>;
  };
  contact: {
    title: string;
    subtitle: string;
    location: string;
    formTitle: string;
    labelName: string;
    labelCompany: string;
    labelEmail: string;
    labelType: string;
    labelMessage: string;
    appTypes: string[];
    submitBtn: string;
    waGreeting: (params: {
      nama: string;
      usaha: string;
      email: string;
      jenis: string;
      cerita: string;
    }) => string;
  };
  footer: {
    tagline: string;
    colServices: string;
    allServices: string;
    workProcess: string;
    tech: string;
    colCompany: string;
    industries: string;
    portfolio: string;
    contact: string;
    copyright: string;
    waFloatAria: string;
    waFloatLabel: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  id: {
    meta: {
      title: "AKSARA DEV — Jasa Pembuatan Aplikasi",
    },
    nav: {
      menuAria: "Menu utama",
      services: "Layanan",
      process: "Proses",
      tech: "Teknologi",
      industries: "Industri",
      portfolio: "Portofolio",
      viewServices: "Lihat Layanan",
      consultShort: "Konsultasi",
      consultExtra: "\u00A0Gratis",
      langAria: "Pilih bahasa",
    },
    hero: {
      eyebrow: "AKSARA DEV · Jasa Pembuatan Aplikasi",
      title: "Ide Anda, kami tulis menjadi aplikasi yang siap dipakai.",
      subtitle:
        "AKSARA DEV merancang dan membangun aplikasi web, mobile, dan sistem internal untuk bisnis Anda, dari analisis kebutuhan, desain, pengembangan, sampai perawatan setelah rilis.",
      ctaPrimary: "Konsultasi Gratis",
      ctaSecondary: "Lihat Cara Kerja",
      pills: [
        "Aplikasi Web",
        "Android & iOS",
        "Sistem Internal",
        "API & Integrasi",
      ],
      mockupUrl: "app.contoh-klien.id",
      mockupTitle: "Dashboard Pesanan",
      mockupSample: "Contoh tampilan",
      statToday: "Pesanan hari ini",
      statPending: "Menunggu",
      statDone: "Selesai",
      statusNew: "Baru",
      statusProcessing: "Diproses",
      statusCompleted: "Selesai",
      phoneTitle: "Pesanan Saya",
      phoneBtn: "Lacak Pesanan",
    },
    stats: [
      { value: "150+", label: "proyek selesai" },
      { value: "80+", label: "klien global" },
      { value: "10+", label: "tahun pengalaman" },
      { value: "25+", label: "anggota tim" },
    ],
    whyUs: {
      eyebrow: "Kenapa AKSARA DEV",
      title:
        "Lima masalah umum pembuatan aplikasi, kami tangani sejak hari pertama.",
      subtitle:
        "Ide yang tidak jelas, progres yang tidak terlihat, biaya yang membengkak. Cara kerja kami dirancang supaya Anda selalu tahu apa yang sedang dibangun dan kapan selesai.",
      items: [
        {
          number: "01",
          title: "Spesifikasi yang jelas",
          desc: "Ide diterjemahkan menjadi daftar fitur, alur layar, dan prototipe sebelum pengembangan dimulai.",
        },
        {
          number: "02",
          title: "Progres yang terlihat",
          desc: "Rilis bertahap dengan demo berkala, bukan menunggu berbulan-bulan tanpa kabar.",
        },
        {
          number: "03",
          title: "Lingkup dan biaya terkendali",
          desc: "Setiap perubahan dicatat dan disepakati bersama, jadi tidak ada kejutan di akhir proyek.",
        },
        {
          number: "04",
          title: "Mudah dipakai",
          desc: "Desain dibuat dari alur kerja pengguna nyata dan diuji sebelum diluncurkan.",
        },
        {
          number: "05",
          title: "Dirawat setelah rilis",
          desc: "Pemantauan, perbaikan, dan pengembangan fitur lanjutan tetap berjalan setelah aplikasi live.",
        },
      ],
    },
    services: {
      eyebrow: "Produk & Layanan",
      title:
        "Delapan layanan. Pilih yang Anda butuhkan, tambah saat bisnis tumbuh.",
      subtitle:
        "Mulai dari satu aplikasi sederhana, lalu kembangkan bertahap. Setiap layanan bisa diambil terpisah atau digabung dalam satu proyek.",
      items: [
        {
          badge: "WEB",
          title: "Aplikasi Web",
          desc: "Dashboard, portal pelanggan, hingga sistem manajemen yang bisa diakses dari browser mana pun.",
        },
        {
          badge: "MOBILE",
          title: "Aplikasi Mobile",
          desc: "Android dan iOS dari satu basis kode atau native, sesuai kebutuhan performa dan anggaran.",
        },
        {
          badge: "PWA",
          title: "Progressive Web App",
          desc: "Aplikasi yang bisa dipasang di layar ponsel tanpa toko aplikasi, ringan dan tetap berjalan saat sinyal lemah.",
        },
        {
          badge: "SISTEM",
          title: "Sistem Internal",
          desc: "Gantikan spreadsheet dan kertas dengan sistem yang menyatukan stok, transaksi, dan laporan.",
        },
        {
          badge: "ORDER",
          title: "Ordering & E-commerce",
          desc: "Katalog, keranjang, pembayaran, dan pelacakan pesanan untuk toko maupun usaha kuliner.",
        },
        {
          badge: "API",
          title: "Integrasi & API",
          desc: "Hubungkan aplikasi dengan sistem akuntansi, payment gateway, WhatsApp, dan layanan pihak ketiga.",
        },
        {
          badge: "UI/UX",
          title: "UI/UX Design",
          desc: "Riset pengguna, wireframe, dan prototipe interaktif yang divalidasi sebelum kode ditulis.",
        },
        {
          badge: "CARE",
          title: "Maintenance & Support",
          desc: "Pemantauan, perbaikan bug, pembaruan keamanan, dan pengembangan fitur setelah rilis.",
        },
      ],
      ctaTitle: "Belum yakin aplikasi apa yang tepat?",
      ctaDesc:
        "Ceritakan masalah bisnis Anda, kami bantu rumuskan solusi dan perkiraan lingkupnya.",
      ctaBtn: "Konsultasi gratis",
    },
    process: {
      eyebrow: "Proses Kerja",
      title: "Dari ide sampai aplikasi live, enam tahap yang jelas.",
      subtitle:
        "Setiap tahap punya hasil yang bisa Anda tinjau dan setujui sebelum lanjut ke tahap berikutnya.",
      steps: [
        {
          number: "01",
          title: "Discovery",
          desc: "Memahami tujuan bisnis, pengguna, dan masalah yang ingin diselesaikan melalui sesi diskusi terarah.",
        },
        {
          number: "02",
          title: "Spesifikasi & Desain",
          desc: "Daftar fitur, alur layar, dan prototipe interaktif yang Anda setujui sebelum pengembangan.",
        },
        {
          number: "03",
          title: "Development Bertahap",
          desc: "Pengembangan per sprint dengan demo berkala, sehingga Anda bisa memberi masukan lebih awal.",
        },
        {
          number: "04",
          title: "Quality Assurance",
          desc: "Pengujian fungsi, performa, dan keamanan di berbagai perangkat sebelum aplikasi dirilis.",
        },
        {
          number: "05",
          title: "Peluncuran",
          desc: "Deploy ke server produksi, migrasi data, dan pendampingan saat pertama kali dipakai.",
        },
        {
          number: "06",
          title: "Dukungan Berkelanjutan",
          desc: "Pemantauan, perbaikan, dan pengembangan fitur baru mengikuti kebutuhan bisnis.",
        },
      ],
      handoverTitle: "Saat proyek diserahterimakan, Anda menerima:",
      handoverItems: [
        "Source code dan repositori",
        "Dokumentasi teknis dan panduan pengguna",
        "Akses server, domain, dan akun layanan",
        "Sesi pelatihan untuk tim Anda",
      ],
    },
    tech: {
      eyebrow: "Teknologi",
      title: "Teknologi modern, dipilih sesuai kebutuhan, bukan tren.",
      subtitle:
        "Kami memilih stack yang paling cocok untuk skala, anggaran, dan tim Anda, dengan arsitektur terbuka agar mudah dikembangkan atau dipindahtangankan.",
      categories: [
        {
          title: "Frontend",
          items: ["React", "Next.js", "Vue", "Tailwind CSS"],
        },
        {
          title: "Backend",
          items: ["Node.js", "Laravel", "Go", "Python"],
        },
        {
          title: "Mobile",
          items: ["Flutter", "React Native", "Kotlin", "Swift"],
        },
        {
          title: "Data & Cloud",
          items: ["PostgreSQL", "MySQL", "Redis", "Docker"],
        },
      ],
      codeSample: `{
  "order_id": "ORD-2026-0128",
  "customer": "Contoh Pelanggan",
  "items": [
    { "sku": "PRD-001", "qty": 2 },
    { "sku": "PRD-014", "qty": 1 }
  ],
  "payment": "qris",
  "status": "menunggu_pembayaran"
}`,
      apiNote:
        "API terdokumentasi dan siap dihubungkan ke sistem akuntansi, payment gateway, WhatsApp, atau aplikasi lain milik Anda.",
    },
    industries: {
      eyebrow: "Industri",
      title: "Aplikasi untuk cara kerja industri Anda.",
      subtitle:
        "Setiap industri punya alur kerja sendiri. Kami mulai dari memahami alur itu, baru menulis kode.",
      items: [
        {
          title: "UMKM & F&B",
          desc: "Pemesanan online, kasir, stok bahan, dan laporan penjualan untuk usaha kecil hingga menengah.",
        },
        {
          title: "Logistik & Transportasi",
          desc: "Pelacakan pengiriman, manajemen armada, dan dokumen digital yang terhubung.",
        },
        {
          title: "Pendidikan",
          desc: "Portal akademik, absensi, penilaian, dan pembelajaran daring untuk sekolah dan lembaga kursus.",
        },
        {
          title: "Kesehatan",
          desc: "Pendaftaran pasien, jadwal praktik, rekam layanan, dan manajemen obat.",
        },
        {
          title: "Retail & Distribusi",
          desc: "Inventaris multi-gudang, penjualan, dan integrasi dengan marketplace.",
        },
        {
          title: "Startup & Produk Digital",
          desc: "MVP cepat untuk menguji ide, lalu skalakan produknya bersama tim Anda.",
        },
      ],
    },
    portfolio: {
      eyebrow: "Portofolio",
      title: "Proyek Unggulan",
      openDemo: "Buka Demo",
      projects: [
        {
          title: "Koperasi Desa",
          desc: "Platform digital untuk koperasi desa.",
          tags: ["Next.js", "Firebase", "Tailwind"],
          link: "https://aksaradev.com/demo/koperasi-desa",
        },
        {
          title: "Koperasi Merah Putih",
          desc: "Prototipe koperasi dengan fitur login.",
          tags: ["Next.js", "Auth", "Dashboard"],
          link: "https://aksaradev.com/demo/koperasi-merah-putih",
        },
        {
          title: "Desa Digital",
          desc: "Platform digitalisasi desa.",
          tags: ["React", "API", "CMS"],
          link: "https://aksaradev.com/demo/desa-digital",
        },
        {
          title: "Admin Panel Desa Digital",
          desc: "Panel admin untuk platform Desa Digital.",
          tags: ["React", "Dashboard", "Auth"],
          link: "https://aksaradev.com/demo/admin-desa-digital",
        },
        {
          title: "POS",
          desc: "Sistem point-of-sale modern.",
          tags: ["React", "QRIS", "Printer"],
          link: "https://aksaradev.com/demo/pos",
        },
        {
          title: "Travel & Rental Management",
          desc: "Manajemen perjalanan dan rental kendaraan.",
          tags: ["Next.js", "Booking", "Payment"],
          link: "https://aksaradev.com/demo/travel-rental",
        },
        {
          title: "Joglo Heritage Marketplace",
          desc: "Marketplace untuk produk budaya Joglo.",
          tags: ["Next.js", "E-commerce", "Payment"],
          link: "https://aksaradev.com/demo/joglo-heritage-marketplace",
        },
        {
          title: "TernakKita",
          desc: "Marketplace dan manajemen peternakan.",
          tags: ["Next.js", "E-commerce", "Dashboard"],
          link: "https://aksaradev.com/demo/ternakkita",
        },
        {
          title: "Jepara Furniture",
          desc: "Katalog dan e-commerce furnitur Jepara.",
          tags: ["Next.js", "E-commerce", "Tailwind"],
          link: "https://aksaradev.com/demo/jepara-furniture",
        },
        {
          title: "VilaVinn",
          desc: "Pemesanan vila dan penyewaan liburan.",
          tags: ["Next.js", "Booking", "Payment"],
          link: "https://aksaradev.com/demo/vilavinn",
        },
        {
          title: "Jepata Hub",
          desc: "Hub multi-layanan dan komunitas.",
          tags: ["Next.js", "Full-Stack", "Dashboard"],
          link: "https://aksaradev.com/demo/jepata-hub",
        },
        {
          title: "GuruKita",
          desc: "Asisten AI all-in-one untuk guru SD dengan pembuat soal, modul ajar, dan analisis rapor.",
          tags: ["Next.js", "AI", "Pendidikan"],
          link: "https://aksaradev.com/demo/gurukita",
        },
        {
          title: "Ruko Digital",
          desc: "Marketplace hyperlocal dan layanan kurir instan.",
          tags: ["Next.js", "E-commerce", "Kurir"],
          link: "https://aksaradev.com/demo/rukodigital",
        },
        {
          title: "Mansionite Hotel Kudus",
          desc: "Website hotel minimalis ala Jepang dengan informasi kamar dan pemesanan.",
          tags: ["Next.js", "Hospitality", "Booking"],
          link: "https://aksaradev.com/demo/mansionite",
        },
        {
          title: "Resik Deso",
          desc: "Sistem manajemen dan pengelolaan sampah desa dengan fitur login.",
          tags: ["Next.js", "Dashboard", "Auth"],
          link: "https://aksaradev.com/demo/manage-sampahmu",
        },
      ],
    },
    contact: {
      title: "Siap mengubah ide Anda menjadi aplikasi?",
      subtitle:
        "Jadwalkan konsultasi 30 menit. Ceritakan kebutuhan Anda, kami berikan gambaran solusi, lingkup, dan langkah berikutnya, tanpa biaya.",
      location: "Jepara, Indonesia",
      formTitle: "Minta konsultasi",
      labelName: "Nama lengkap",
      labelCompany: "Perusahaan / usaha",
      labelEmail: "Email kerja",
      labelType: "Jenis aplikasi",
      labelMessage: "Ceritakan singkat kebutuhan Anda",
      appTypes: [
        "Aplikasi web",
        "Aplikasi mobile (Android / iOS)",
        "Progressive Web App",
        "Sistem internal / manajemen",
        "Ordering / e-commerce",
        "Belum tahu, perlu konsultasi",
      ],
      submitBtn: "Kirim via WhatsApp",
      waGreeting: ({ nama, usaha, email, jenis, cerita }) =>
        "Halo AKSARA DEV, saya " +
        nama +
        (usaha ? " dari " + usaha : "") +
        " (" +
        email +
        "). Jenis aplikasi: " +
        jenis +
        ". " +
        cerita,
    },
    footer: {
      tagline:
        "Jasa pembuatan aplikasi web, mobile, dan sistem internal untuk bisnis yang ingin bertumbuh secara digital.",
      colServices: "Layanan",
      allServices: "Semua layanan",
      workProcess: "Proses kerja",
      tech: "Teknologi",
      colCompany: "Perusahaan",
      industries: "Industri",
      portfolio: "Portofolio",
      contact: "Kontak",
      copyright: "© 2026 AKSARA DEV. Seluruh hak cipta dilindungi.",
      waFloatAria: "Chat via WhatsApp",
      waFloatLabel: "Chat WhatsApp",
    },
  },

  en: {
    meta: {
      title: "AKSARA DEV — Custom App Development Services",
    },
    nav: {
      menuAria: "Main menu",
      services: "Services",
      process: "Process",
      tech: "Technology",
      industries: "Industries",
      portfolio: "Portfolio",
      viewServices: "View Services",
      consultShort: "Consult",
      consultExtra: "\u00A0Free",
      langAria: "Select language",
    },
    hero: {
      eyebrow: "AKSARA DEV · App Development Services",
      title: "Your ideas, written into applications ready for real use.",
      subtitle:
        "AKSARA DEV designs and builds web apps, mobile apps, and internal systems for your business—from requirements analysis, design, and engineering to post-launch care.",
      ctaPrimary: "Free Consultation",
      ctaSecondary: "See How We Work",
      pills: [
        "Web Applications",
        "Android & iOS",
        "Internal Systems",
        "API & Integrations",
      ],
      mockupUrl: "app.client-demo.com",
      mockupTitle: "Order Dashboard",
      mockupSample: "Sample preview",
      statToday: "Today's orders",
      statPending: "Pending",
      statDone: "Completed",
      statusNew: "New",
      statusProcessing: "Processing",
      statusCompleted: "Completed",
      phoneTitle: "My Orders",
      phoneBtn: "Track Order",
    },
    stats: [
      { value: "150+", label: "projects completed" },
      { value: "80+", label: "global clients" },
      { value: "10+", label: "years experience" },
      { value: "25+", label: "team members" },
    ],
    whyUs: {
      eyebrow: "Why AKSARA DEV",
      title: "Five common app development pitfalls, solved from day one.",
      subtitle:
        "Unclear specs, invisible progress, and spiraling costs. Our workflow is designed so you always know what is being built and when it ships.",
      items: [
        {
          number: "01",
          title: "Clear specifications",
          desc: "Your idea is translated into a feature list, screen flows, and interactive prototype before development starts.",
        },
        {
          number: "02",
          title: "Visible progress",
          desc: "Incremental releases with regular demos—no waiting months in the dark without updates.",
        },
        {
          number: "03",
          title: "Controlled scope and budget",
          desc: "Every change is documented and agreed upon together, so there are zero surprises at the end.",
        },
        {
          number: "04",
          title: "Easy to use",
          desc: "Designed around real user workflows and tested thoroughly before going live.",
        },
        {
          number: "05",
          title: "Cared for after launch",
          desc: "Monitoring, bug fixes, and ongoing feature development continue well after your app goes live.",
        },
      ],
    },
    services: {
      eyebrow: "Products & Services",
      title: "Eight services. Pick what you need, expand as you grow.",
      subtitle:
        "Start with one focused app, then scale step by step. Each service can be engaged standalone or combined in a single project.",
      items: [
        {
          badge: "WEB",
          title: "Web Applications",
          desc: "Dashboards, customer portals, and management systems accessible from any modern browser.",
        },
        {
          badge: "MOBILE",
          title: "Mobile Applications",
          desc: "Android and iOS apps built cross-platform or natively, matched to your performance goals and budget.",
        },
        {
          badge: "PWA",
          title: "Progressive Web App",
          desc: "Installable directly on phones without app store friction—lightweight and reliable even on weak networks.",
        },
        {
          badge: "SYSTEM",
          title: "Internal Systems",
          desc: "Replace spreadsheets and paperwork with unified systems for inventory, transactions, and reporting.",
        },
        {
          badge: "ORDER",
          title: "Ordering & E-commerce",
          desc: "Product catalogs, carts, payments, and order tracking for retail shops and F&B businesses.",
        },
        {
          badge: "API",
          title: "Integrations & API",
          desc: "Connect your app with accounting software, payment gateways, WhatsApp, and third-party services.",
        },
        {
          badge: "UI/UX",
          title: "UI/UX Design",
          desc: "User research, wireframes, and interactive prototypes validated before writing a single line of code.",
        },
        {
          badge: "CARE",
          title: "Maintenance & Support",
          desc: "Monitoring, bug fixes, security updates, and continuous improvements after launch.",
        },
      ],
      ctaTitle: "Not sure which app fits your business?",
      ctaDesc:
        "Tell us about your business challenge—we will help shape the right solution and estimate its scope.",
      ctaBtn: "Free consultation",
    },
    process: {
      eyebrow: "Work Process",
      title: "From idea to live application, six transparent stages.",
      subtitle:
        "Every stage delivers tangible outputs for you to review and approve before moving forward.",
      steps: [
        {
          number: "01",
          title: "Discovery",
          desc: "Understanding your business goals, users, and core problems through focused discovery sessions.",
        },
        {
          number: "02",
          title: "Specification & Design",
          desc: "Feature list, screen flows, and interactive prototypes approved by you prior to engineering.",
        },
        {
          number: "03",
          title: "Iterative Development",
          desc: "Sprint-based engineering with regular live demos so you can give feedback early.",
        },
        {
          number: "04",
          title: "Quality Assurance",
          desc: "Functional, performance, and security testing across devices before release.",
        },
        {
          number: "05",
          title: "Launch",
          desc: "Production deployment, data migration, and hands-on support during rollout.",
        },
        {
          number: "06",
          title: "Ongoing Support",
          desc: "Monitoring, maintenance, and new feature iterations as your business evolves.",
        },
      ],
      handoverTitle: "Upon project handover, you receive:",
      handoverItems: [
        "Full source code and repository",
        "Technical documentation and user guides",
        "Server, domain, and service account access",
        "Training sessions for your team",
      ],
    },
    tech: {
      eyebrow: "Technology",
      title: "Modern technology, chosen for your needs—not hype.",
      subtitle:
        "We pick the best-fit stack for your scale, budget, and team, built on open architecture that is easy to extend or hand over.",
      categories: [
        {
          title: "Frontend",
          items: ["React", "Next.js", "Vue", "Tailwind CSS"],
        },
        {
          title: "Backend",
          items: ["Node.js", "Laravel", "Go", "Python"],
        },
        {
          title: "Mobile",
          items: ["Flutter", "React Native", "Kotlin", "Swift"],
        },
        {
          title: "Data & Cloud",
          items: ["PostgreSQL", "MySQL", "Redis", "Docker"],
        },
      ],
      codeSample: `{
  "order_id": "ORD-2026-0128",
  "customer": "Sample Customer",
  "items": [
    { "sku": "PRD-001", "qty": 2 },
    { "sku": "PRD-014", "qty": 1 }
  ],
  "payment": "qris",
  "status": "awaiting_payment"
}`,
      apiNote:
        "Well-documented APIs ready to connect with your accounting systems, payment gateways, WhatsApp, or existing applications.",
    },
    industries: {
      eyebrow: "Industries",
      title: "Applications built for how your industry works.",
      subtitle:
        "Every industry has its own workflow. We start by understanding that workflow before writing code.",
      items: [
        {
          title: "SMEs & F&B",
          desc: "Online ordering, POS, ingredient inventory, and sales reports for small to medium businesses.",
        },
        {
          title: "Logistics & Transportation",
          desc: "Shipment tracking, fleet management, and connected digital documentation.",
        },
        {
          title: "Education",
          desc: "Academic portals, attendance, grading, and online learning for schools and training centers.",
        },
        {
          title: "Healthcare",
          desc: "Patient registration, doctor scheduling, visit records, and pharmacy inventory.",
        },
        {
          title: "Retail & Distribution",
          desc: "Multi-warehouse inventory, sales operations, and marketplace integrations.",
        },
        {
          title: "Startups & Digital Products",
          desc: "Fast MVPs to validate your idea, then scale the product together with your team.",
        },
      ],
    },
    portfolio: {
      eyebrow: "Portfolio",
      title: "Featured Projects",
      openDemo: "Open Demo",
      projects: [
        {
          title: "Koperasi Desa",
          desc: "Digital platform for village cooperatives.",
          tags: ["Next.js", "Firebase", "Tailwind"],
          link: "https://aksaradev.com/demo/koperasi-desa",
        },
        {
          title: "Koperasi Merah Putih",
          desc: "Cooperative prototype with authentication.",
          tags: ["Next.js", "Auth", "Dashboard"],
          link: "https://aksaradev.com/demo/koperasi-merah-putih",
        },
        {
          title: "Desa Digital",
          desc: "Village digitalization and public portal platform.",
          tags: ["React", "API", "CMS"],
          link: "https://aksaradev.com/demo/desa-digital",
        },
        {
          title: "Admin Panel Desa Digital",
          desc: "Administration dashboard for the Desa Digital platform.",
          tags: ["React", "Dashboard", "Auth"],
          link: "https://aksaradev.com/demo/admin-desa-digital",
        },
        {
          title: "POS",
          desc: "Modern point-of-sale system.",
          tags: ["React", "QRIS", "Printer"],
          link: "https://aksaradev.com/demo/pos",
        },
        {
          title: "Travel & Rental Management",
          desc: "Travel booking and vehicle rental management.",
          tags: ["Next.js", "Booking", "Payment"],
          link: "https://aksaradev.com/demo/travel-rental",
        },
        {
          title: "Joglo Heritage Marketplace",
          desc: "Marketplace for Joglo cultural and heritage products.",
          tags: ["Next.js", "E-commerce", "Payment"],
          link: "https://aksaradev.com/demo/joglo-heritage-marketplace",
        },
        {
          title: "TernakKita",
          desc: "Livestock marketplace and farm management platform.",
          tags: ["Next.js", "E-commerce", "Dashboard"],
          link: "https://aksaradev.com/demo/ternakkita",
        },
        {
          title: "Jepara Furniture",
          desc: "Catalog and e-commerce for Jepara furniture.",
          tags: ["Next.js", "E-commerce", "Tailwind"],
          link: "https://aksaradev.com/demo/jepara-furniture",
        },
        {
          title: "VilaVinn",
          desc: "Villa booking and vacation rental platform.",
          tags: ["Next.js", "Booking", "Payment"],
          link: "https://aksaradev.com/demo/vilavinn",
        },
        {
          title: "Jepata Hub",
          desc: "Multi-service and community hub platform.",
          tags: ["Next.js", "Full-Stack", "Dashboard"],
          link: "https://aksaradev.com/demo/jepata-hub",
        },
        {
          title: "GuruKita",
          desc: "All-in-one AI assistant for elementary teachers with quiz generator, lesson modules, and report analysis.",
          tags: ["Next.js", "AI", "Education"],
          link: "https://aksaradev.com/demo/gurukita",
        },
        {
          title: "Ruko Digital",
          desc: "Hyperlocal marketplace and instant courier service.",
          tags: ["Next.js", "E-commerce", "Delivery"],
          link: "https://aksaradev.com/demo/rukodigital",
        },
        {
          title: "Mansionite Hotel Kudus",
          desc: "Japanese-inspired minimalist hotel website with room showcase and booking.",
          tags: ["Next.js", "Hospitality", "Booking"],
          link: "https://aksaradev.com/demo/mansionite",
        },
        {
          title: "Resik Deso",
          desc: "Village waste management dashboard and operations system with login.",
          tags: ["Next.js", "Dashboard", "Auth"],
          link: "https://aksaradev.com/demo/manage-sampahmu",
        },
      ],
    },
    contact: {
      title: "Ready to turn your idea into an application?",
      subtitle:
        "Book a 30-minute consultation. Share your needs and we will outline the solution, scope, and next steps—completely free.",
      location: "Jepara, Indonesia",
      formTitle: "Request a consultation",
      labelName: "Full name",
      labelCompany: "Company / business",
      labelEmail: "Work email",
      labelType: "Application type",
      labelMessage: "Briefly describe your needs",
      appTypes: [
        "Web application",
        "Mobile application (Android / iOS)",
        "Progressive Web App",
        "Internal / management system",
        "Ordering / e-commerce",
        "Not sure yet, need consultation",
      ],
      submitBtn: "Send via WhatsApp",
      waGreeting: ({ nama, usaha, email, jenis, cerita }) =>
        "Hello AKSARA DEV, I am " +
        nama +
        (usaha ? " from " + usaha : "") +
        " (" +
        email +
        "). App type: " +
        jenis +
        ". " +
        cerita,
    },
    footer: {
      tagline:
        "Web, mobile, and internal application development for businesses ready to grow digitally.",
      colServices: "Services",
      allServices: "All services",
      workProcess: "Work process",
      tech: "Technology",
      colCompany: "Company",
      industries: "Industries",
      portfolio: "Portfolio",
      contact: "Contact",
      copyright: "© 2026 AKSARA DEV. All rights reserved.",
      waFloatAria: "Chat via WhatsApp",
      waFloatLabel: "WhatsApp Chat",
    },
  },

  ja: {
    meta: {
      title: "AKSARA DEV — アプリ・システム開発サービス",
    },
    nav: {
      menuAria: "メインメニュー",
      services: "サービス",
      process: "開発プロセス",
      tech: "技術スタック",
      industries: "対応業界",
      portfolio: "開発実績",
      viewServices: "サービス一覧",
      consultShort: "無料相談",
      consultExtra: "",
      langAria: "言語を選択",
    },
    hero: {
      eyebrow: "AKSARA DEV · アプリ・システム開発",
      title: "あなたのアイデアを、実用的なアプリへと形にします。",
      subtitle:
        "AKSARA DEVは、Webアプリ、モバイルアプリ、社内業務システムの要件定義・設計・開発からリリース後の保守運用までを一貫してサポートします。",
      ctaPrimary: "無料相談を予約",
      ctaSecondary: "開発の流れを見る",
      pills: [
        "Webアプリ",
        "Android & iOS",
        "社内システム",
        "API・外部連携",
      ],
      mockupUrl: "app.client-demo.jp",
      mockupTitle: "注文管理ダッシュボード",
      mockupSample: "画面サンプル",
      statToday: "本日の注文",
      statPending: "対応待ち",
      statDone: "完了",
      statusNew: "新規",
      statusProcessing: "処理中",
      statusCompleted: "完了",
      phoneTitle: "マイ注文",
      phoneBtn: "注文を追跡",
    },
    stats: [
      { value: "150+", label: "開発実績" },
      { value: "80+", label: "グローバル顧客" },
      { value: "10+", label: "年の開発経験" },
      { value: "25+", label: "チームメンバー" },
    ],
    whyUs: {
      eyebrow: "AKSARA DEVが選ばれる理由",
      title: "アプリ開発でよくある5つの課題を、初日から解決します。",
      subtitle:
        "曖昧な仕様、見えない進捗、膨らむコスト。私たちは常に「何を作っていて、いつ完了するか」が明確にわかる開発体制を整えています。",
      items: [
        {
          number: "01",
          title: "明確な仕様設計",
          desc: "開発に着手する前に、アイデアを機能一覧・画面遷移・プロトタイプへ落とし込みます。",
        },
        {
          number: "02",
          title: "見える進捗管理",
          desc: "数ヶ月待たせることなく、定期的なデモと段階的リリースで進捗を確認できます。",
        },
        {
          number: "03",
          title: "スコープと予算の管理",
          desc: "すべての変更を記録し双方で合意するため、納品時の想定外コストを防ぎます。",
        },
        {
          number: "04",
          title: "使いやすいUI設計",
          desc: "実際の業務フローに基づいて設計し、公開前に十分なユーザビリティ検証を行います。",
        },
        {
          number: "05",
          title: "リリース後の継続保守",
          desc: "公開後も監視・不具合修正・機能追加まで継続的にサポートします。",
        },
      ],
    },
    services: {
      eyebrow: "サービス一覧",
      title: "8つの開発領域。必要なものから始め、成長に合わせて拡張。",
      subtitle:
        "シンプルなアプリからスタートし、段階的に機能拡張が可能。単体でのご依頼も、複数領域の組み合わせも柔軟に対応します。",
      items: [
        {
          badge: "WEB",
          title: "Webアプリケーション",
          desc: "管理画面、顧客ポータル、業務システムまで、あらゆるブラウザから快適に利用可能。",
        },
        {
          badge: "MOBILE",
          title: "モバイルアプリ",
          desc: "パフォーマンスとご予算に合わせ、クロスプラットフォームまたはネイティブでAndroid/iOS開発。",
        },
        {
          badge: "PWA",
          title: "プログレッシブWebアプリ",
          desc: "アプリストア不要でスマホ画面に設置可能。軽量で不安定な通信環境でも動作します。",
        },
        {
          badge: "SYSTEM",
          title: "社内業務システム",
          desc: "スプレッドシートや紙の運用を刷新し、在庫・取引・レポートを一元管理。",
        },
        {
          badge: "ORDER",
          title: "受発注・ECサイト",
          desc: "商品カタログ、カート、オンライン決済、注文追跡まで小売・飲食業向けに構築。",
        },
        {
          badge: "API",
          title: "API・外部システム連携",
          desc: "会計ソフト、決済ゲートウェイ、WhatsApp、各種外部サービスとシームレスに連携。",
        },
        {
          badge: "UI/UX",
          title: "UI/UXデザイン",
          desc: "ユーザー調査、ワイヤーフレーム、インタラクティブなプロトタイプを実装前に検証。",
        },
        {
          badge: "CARE",
          title: "保守・運用サポート",
          desc: "稼働監視、バグ修正、セキュリティ更新、リリース後の機能改善を継続的に実施。",
        },
      ],
      ctaTitle: "どのアプリが最適かわからない方へ",
      ctaDesc:
        "ビジネスの課題をお聞かせください。最適な解決策と概算スコープをご提案します。",
      ctaBtn: "無料相談を申し込む",
    },
    process: {
      eyebrow: "開発プロセス",
      title: "アイデアから本番公開まで、明確な6つのステップ。",
      subtitle:
        "各工程で成果物をご確認・ご承認いただいてから次のステップへ進みます。",
      steps: [
        {
          number: "01",
          title: "ディスカバリー",
          desc: "ヒアリングを通じて、事業目標・ターゲットユーザー・解決すべき課題を明確化します。",
        },
        {
          number: "02",
          title: "仕様定義・デザイン",
          desc: "機能一覧、画面フロー、プロトタイプを作成し、開発前に合意形成を行います。",
        },
        {
          number: "03",
          title: "段階的な開発",
          desc: "スプリント単位で開発を進め、定期デモで早期フィードバックを反映します。",
        },
        {
          number: "04",
          title: "品質保証（QA）",
          desc: "公開前に各デバイスで機能・パフォーマンス・セキュリティを徹底検証します。",
        },
        {
          number: "05",
          title: "リリース・導入",
          desc: "本番環境へのデプロイ、データ移行、初期運用時の立ち上げを支援します。",
        },
        {
          number: "06",
          title: "継続サポート",
          desc: "ビジネスの成長に合わせて、監視・改善・新機能開発を継続的に行います。",
        },
      ],
      handoverTitle: "納品時にお渡しする成果物：",
      handoverItems: [
        "ソースコード一式とリポジトリ",
        "技術ドキュメントおよび操作マニュアル",
        "サーバー・ドメイン・各種サービス権限",
        "貴社チーム向けの操作トレーニング",
      ],
    },
    tech: {
      eyebrow: "技術スタック",
      title: "流行ではなく、課題に最適なモダン技術を選定。",
      subtitle:
        "規模・予算・体制に最適な技術構成を採用し、将来の拡張や引き継ぎがしやすいオープンな設計を行います。",
      categories: [
        {
          title: "フロントエンド",
          items: ["React", "Next.js", "Vue", "Tailwind CSS"],
        },
        {
          title: "バックエンド",
          items: ["Node.js", "Laravel", "Go", "Python"],
        },
        {
          title: "モバイル",
          items: ["Flutter", "React Native", "Kotlin", "Swift"],
        },
        {
          title: "データ・クラウド",
          items: ["PostgreSQL", "MySQL", "Redis", "Docker"],
        },
      ],
      codeSample: `{
  "order_id": "ORD-2026-0128",
  "customer": "サンプル顧客",
  "items": [
    { "sku": "PRD-001", "qty": 2 },
    { "sku": "PRD-014", "qty": 1 }
  ],
  "payment": "qris",
  "status": "awaiting_payment"
}`,
      apiNote:
        "整備されたAPIドキュメントにより、会計システム・決済基盤・WhatsApp・既存システムとの連携がスムーズです。",
    },
    industries: {
      eyebrow: "対応業界",
      title: "各業界の現場フローに寄り添ったアプリ開発。",
      subtitle:
        "業界ごとに独自の業務フローがあります。私たちはコードを書く前に、まず現場の流れを深く理解します。",
      items: [
        {
          title: "中小企業・飲食（F&B）",
          desc: "オンライン注文、POSレジ、食材在庫管理、売上レポートで店舗運営を効率化。",
        },
        {
          title: "物流・運輸",
          desc: "配送追跡、車両管理、デジタル帳票を一元化してリアルタイムに連携。",
        },
        {
          title: "教育",
          desc: "学校や学習塾向けの教務ポータル、出欠管理、成績管理、オンライン学習基盤。",
        },
        {
          title: "医療・ヘルスケア",
          desc: "患者受付、診療予約、対応履歴、薬剤在庫管理をスマートにデジタル化。",
        },
        {
          title: "小売・卸売",
          desc: "複数倉庫の在庫管理、販売管理、外部ECモールとのデータ連携に対応。",
        },
        {
          title: "スタートアップ・新規事業",
          desc: "素早いMVP開発でアイデアを検証し、チームと共にプロダクトをスケール。",
        },
      ],
    },
    portfolio: {
      eyebrow: "ポートフォリオ",
      title: "主な開発実績",
      openDemo: "デモを開く",
      projects: [
        {
          title: "Koperasi Desa",
          desc: "地域協同組合向けのデジタルプラットフォーム。",
          tags: ["Next.js", "Firebase", "Tailwind"],
          link: "https://aksaradev.com/demo/koperasi-desa",
        },
        {
          title: "Koperasi Merah Putih",
          desc: "ログイン認証を備えた協同組合システムプロトタイプ。",
          tags: ["Next.js", "Auth", "Dashboard"],
          link: "https://aksaradev.com/demo/koperasi-merah-putih",
        },
        {
          title: "Desa Digital",
          desc: "地域のデジタル化を支援する住民ポータル。",
          tags: ["React", "API", "CMS"],
          link: "https://aksaradev.com/demo/desa-digital",
        },
        {
          title: "Admin Panel Desa Digital",
          desc: "Desa Digitalプラットフォーム向けの管理パネル。",
          tags: ["React", "Dashboard", "Auth"],
          link: "https://aksaradev.com/demo/admin-desa-digital",
        },
        {
          title: "POS",
          desc: "QRIS決済・レシート印刷対応のモダンPOSシステム。",
          tags: ["React", "QRIS", "Printer"],
          link: "https://aksaradev.com/demo/pos",
        },
        {
          title: "Travel & Rental Management",
          desc: "旅行手配・レンタカー予約管理システム。",
          tags: ["Next.js", "Booking", "Payment"],
          link: "https://aksaradev.com/demo/travel-rental",
        },
        {
          title: "Joglo Heritage Marketplace",
          desc: "伝統文化プロダクト専門のECマーケットプレイス。",
          tags: ["Next.js", "E-commerce", "Payment"],
          link: "https://aksaradev.com/demo/joglo-heritage-marketplace",
        },
        {
          title: "TernakKita",
          desc: "畜産マーケットプレイスおよび農場管理システム。",
          tags: ["Next.js", "E-commerce", "Dashboard"],
          link: "https://aksaradev.com/demo/ternakkita",
        },
        {
          title: "Jepara Furniture",
          desc: "ジェパラ家具のオンラインカタログ・ECサイト。",
          tags: ["Next.js", "E-commerce", "Tailwind"],
          link: "https://aksaradev.com/demo/jepara-furniture",
        },
        {
          title: "VilaVinn",
          desc: "ヴィラ予約・バケーションレンタルサイト。",
          tags: ["Next.js", "Booking", "Payment"],
          link: "https://aksaradev.com/demo/vilavinn",
        },
        {
          title: "Jepata Hub",
          desc: "マルチサービス・地域コミュニティハブ。",
          tags: ["Next.js", "Full-Stack", "Dashboard"],
          link: "https://aksaradev.com/demo/jepata-hub",
        },
        {
          title: "GuruKita",
          desc: "問題作成・授業モジュール・成績分析を備えた小学校教師向けAIアシスタント。",
          tags: ["Next.js", "AI", "教育"],
          link: "https://aksaradev.com/demo/gurukita",
        },
        {
          title: "Ruko Digital",
          desc: "地域密着型マーケットプレイス＆即時配送サービス。",
          tags: ["Next.js", "E-commerce", "配送"],
          link: "https://aksaradev.com/demo/rukodigital",
        },
        {
          title: "Mansionite Hotel Kudus",
          desc: "日本風ミニマルデザインホテルの客室案内・予約サイト。",
          tags: ["Next.js", "Hospitality", "Booking"],
          link: "https://aksaradev.com/demo/mansionite",
        },
        {
          title: "Resik Deso",
          desc: "ログイン認証付きの地域ごみ収集・廃棄物管理システム。",
          tags: ["Next.js", "Dashboard", "Auth"],
          link: "https://aksaradev.com/demo/manage-sampahmu",
        },
      ],
    },
    contact: {
      title: "アイデアをアプリにする準備はできましたか？",
      subtitle:
        "30分の無料相談をご予約ください。ご要望をお伺いし、最適な構成・スコープ・次のステップをご提案します。",
      location: "インドネシア・ジェパラ",
      formTitle: "無料相談のお申し込み",
      labelName: "お名前",
      labelCompany: "会社名・屋号",
      labelEmail: "メールアドレス",
      labelType: "ご希望のアプリ種別",
      labelMessage: "ご相談内容の概要",
      appTypes: [
        "Webアプリケーション",
        "モバイルアプリ（Android / iOS）",
        "プログレッシブWebアプリ（PWA）",
        "社内業務・管理システム",
        "受発注・ECサイト",
        "まだ決まっていない（相談したい）",
      ],
      submitBtn: "WhatsAppで送信",
      waGreeting: ({ nama, usaha, email, jenis, cerita }) =>
        "こんにちは AKSARA DEV様。" +
        nama +
        (usaha ? "（" + usaha + "）" : "") +
        "と申します（" +
        email +
        "）。希望アプリ：" +
        jenis +
        "。" +
        cerita,
    },
    footer: {
      tagline:
        "デジタル成長を目指す企業のためのWeb・モバイル・社内システム開発パートナー。",
      colServices: "サービス",
      allServices: "すべてのサービス",
      workProcess: "開発プロセス",
      tech: "技術スタック",
      colCompany: "企業情報",
      industries: "対応業界",
      portfolio: "開発実績",
      contact: "お問い合わせ",
      copyright: "© 2026 AKSARA DEV. All rights reserved.",
      waFloatAria: "WhatsAppで相談する",
      waFloatLabel: "WhatsApp相談",
    },
  },
};
