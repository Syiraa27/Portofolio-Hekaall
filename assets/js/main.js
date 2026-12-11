'use strict';

(function () {
  const ROLES_BY_LANG = {
    en: [
      '3D Event & Spatial Designer',
      'Digital Product Builder (Pevita)',
      'Multi-City Field Logistics PIC',
      'Domain & Cloudflare Operations'
    ],
    id: [
      'Desainer 3D Event & Tata Ruang',
      'Builder Produk Digital (Pevita)',
      'PIC Logistik Event Multi-Kota',
      'Operasional Domain & Cloudflare'
    ]
  };

  const HERO_DESC_ID = [
    'Gerbang masuk 3D berbentuk buku terbuka & plaza kedatangan untuk roadshow 6 kota Nestle Dancow.',
    'Aplikasi utilitas & boost game yang dipasarkan ke pembeli di Indonesia dan luar negeri.',
    'Konsol admin khusus untuk manajemen lisensi EXID, konfigurasi raw, dan kontrol server jarak jauh.',
    'Visualisasi 3D potongan arena indoor untuk alur penonton, panggung utama, dan penataan booth.',
    'Katalog 57+ fitur modular, 309+ skin unlock, backup database kota, dan sistem invoice HTML kustom.',
    'Monitor endpoint langsung untuk mengecek latensi gateway Cloudflare, DNS kustom, dan alert login.',
    'Stand display merchandise 3 tingkat yang dimodelkan di SketchUp lengkap dengan gambar kerja ukuran cm.'
  ];

  const SHOWCASE_ID = {
    spatial: {
      title: 'Layout 3D, Panggung & Gambar Kerja',
      desc: 'Seluruh 12 render tata ruang dan lembar ukuran SketchUp dari portofolio 3D saya, beserta jadwal resmi roadshow 6 kota Dancow.',
      highlights: [
        'Dancow Indonesia Cerdas: gerbang masuk buku terbuka, panggung arena indoor & booth eksterior',
        'Denah lokasi bird-eye, alur sirkulasi, dan peta zoning booth partner beranotasi',
        'Render display stand 3 tingkat Pilihan Nikmat + spesifikasi gambar kerja ukuran sentimeter',
        'Mockup 3D merchandise resmi (kotak alat tulis, tumbler insulated, dan tote bag kanvas)'
      ]
    },
    workspace: {
      title: 'Pevita Workspace',
      desc: 'Produk utilitas mobile yang dibangun dengan alur kerja berbantuan AI dan terjual ke pelanggan Indonesia maupun luar negeri. Saya menangani UI/UX, domain & endpoint, rilis update, invoice, serta dukungan dwibahasa.',
      highlights: [
        'Katalog 57+ fitur modular utilitas dan boost akun yang dapat dicari cepat',
        'Pustaka 309+ unlock skin, preset perks/buff, dan alur Top Up By ID',
        'Database kota lokal & arsip save pelanggan lengkap dengan invoice HTML kustom',
        'Konfigurasi endpoint multi-cloud serta layanan pelanggan ID/EN untuk pembeli global'
      ]
    },
    hub: {
      title: 'Pevita Hub (Explicator Hub)',
      desc: 'Aplikasi konsol admin terpisah untuk mengelola lisensi pembeli, mengedit konfigurasi key langsung, mengirim broadcast maintenance jarak jauh, serta memantau latensi Cloudflare dan alert login.',
      highlights: [
        'Pendaftaran lisensi VIP & trial yang terhubung langsung ke EXID pembeli',
        'Editor konfigurasi raw yang langsung tersinkronisasi ke repositori server',
        'Tombol mode maintenance jarak jauh dan broadcast pengumuman pop-up',
        'Monitor latensi langsung (GitHub API, Cloudflare Gateway, Telegram) & alert login'
      ]
    },
    reels: {
      title: 'Produksi Lapangan & Roadshow',
      desc: 'Seluruh 9 video dokumentasi lapangan berformat Baseline H.264 30fps beserta foto produksi dari Djarum 76 Festival IAK (6 kota), Dancow Indonesia Cerdas (6 kota), Samsung Quest (#GalaxyS25), dan Himbara Gala Dinner.',
      highlights: [
        'Djarum 76 Festival IAK: meja kontrol FOH, tata lampu panggung malam, dan keramaian Surabaya',
        'Dancow Indonesia Cerdas: GOR Cipulir Jakarta, UPN Yogyakarta & parade arena',
        'Samsung Quest (#GalaxyS25): dokumentasi produksi komersial di 2 kota',
        'Himbara Gala Dinner: dukungan panggung korporat BRI, Bank Mandiri, dan BNI'
      ]
    }
  };

  const I18N = {
    en: {
      'nav.brandSub': '3D & Digital Product',
      'nav.work': 'Work',
      'nav.about': 'About',
      'nav.contact': 'Contact',
      'nav.resume': 'Resume',
      'nav.home': 'Home',
      'nav.profile': 'Profile',
      'nav.archiveLink': 'Work, Capabilities & Timeline',
      'nav.readResume2026': 'Read Resume (2026)',
      'hero.focus': 'Focus',
      'hero.exploreWork': 'Explore Work',
      'hero.readResume': 'Read Resume',
      'about.index': '01 / Profile',
      'about.heading': 'Spatial stagecraft meets shipped mobile software.',
      'about.lead': 'Based in Mojokerto, East Java, I design 3D event environments, coordinate multi-city festival logistics, and ship independent mobile utility software.',
      'about.text': 'A UIN SATU Tulungagung graduate combining SketchUp venue architecture and centimeter POSM shop drawings (Dancow Indonesia Cerdas, Pilihan Nikmat) with 6-city field operations (Festival 76, Samsung Quest) and commercial mobile products (Pevita Workspace & Pevita Hub) serving buyers in Indonesia and abroad.',
      'about.m1Label': 'Project Suites',
      'about.m1Sub': '3D, apps & live reels',
      'about.m2Label': 'Roadshow Cities',
      'about.m2Sub': 'Dancow, 76 & Samsung',
      'about.m3Label': 'Shipped Modules',
      'about.m3Sub': 'ID & overseas buyers',
      'about.readResume': 'Read Resume',
      'about.capabilities': 'Capabilities',
      'archive.index': '02 / Archive',
      'archive.heading': 'Selected Work & Background',
      'archive.tabWork': 'Work (4)',
      'archive.tabSkills': 'Capabilities (12)',
      'archive.tabTimeline': 'Timeline (6)',
      'p1.title': '3D Event & Spatial Design',
      'p1.desc': 'Dancow Indonesia Cerdas (6 cities) entrance gates, indoor arena stages, booth zoning, merch mockups, and Pilihan Nikmat centimeter elevation specs.',
      'p1.cta': 'Inspect 13 Renders',
      'p2.desc': 'Game utility & boost app sold across Indonesia and abroad: 57+ modular features, 309+ skin library, local database, HTML invoicing, and bilingual care.',
      'p2.cta': 'Inspect 9 App Screens',
      'p3.desc': 'Companion operator console for buyer license & EXID registration, raw config sync, remote maintenance broadcast toggles, and Cloudflare/GitHub latency checks.',
      'p3.cta': 'Inspect 5 Admin Screens',
      'p4.title': 'Field Production & Roadshows',
      'p4.desc': 'FOH control & field logistics across Djarum 76 Festival IAK (6 cities), Dancow Indonesia Cerdas (6 cities), Samsung Quest (#GalaxyS25), and Himbara Gala.',
      'p4.cta': 'Watch 9 Field Reels',
      'timeline.cvCta': 'Read Full ATS Resume (2026)',
      'contact.index': '03 / Contact',
      'contact.heading': 'Start a conversation.',
      'contact.directTitle': 'Direct Channels',
      'contact.directSub': 'Available for 3D event spatial planning, multi-city production logistics, responsive HTML/CSS builds, or utility product collaborations.',
      'contact.profilesLabel': 'Profiles & Messaging',
      'contact.baseLabel': 'Base',
      'contact.nameLabel': 'Name',
      'contact.emailLabel': 'Email',
      'contact.msgLabel': 'Brief or Inquiry',
      'contact.sendWa': 'Send via WhatsApp',
      'contact.sendEmail': 'Email Draft',
      'footer.top': 'Back to top',
      'modal.lightboxHint': 'Tap image or press Zoom to inspect details'
    },
    id: {
      'nav.brandSub': '3D & Produk Digital',
      'nav.work': 'Karya',
      'nav.about': 'Profil',
      'nav.contact': 'Kontak',
      'nav.resume': 'CV / Resume',
      'nav.home': 'Beranda',
      'nav.profile': 'Profil',
      'nav.archiveLink': 'Karya, Keahlian & Pengalaman',
      'nav.readResume2026': 'Lihat CV ATS (2026)',
      'hero.focus': 'Fokus',
      'hero.exploreWork': 'Lihat Karya',
      'hero.readResume': 'Buka CV ATS',
      'about.index': '01 / Profil',
      'about.heading': 'Desain ruang 3D berpadu dengan produk mobile siap pakai.',
      'about.lead': 'Berdomisili di Mojokerto, Jawa Timur, saya merancang tata ruang event 3D, mengoordinasikan logistik festival multi-kota, dan merilis aplikasi utilitas mobile mandiri.',
      'about.text': 'Lulusan UIN SATU Tulungagung yang menggabungkan perencanaan venue SketchUp dan gambar kerja POSM sentimeter (Dancow Indonesia Cerdas, Pilihan Nikmat), operasional lapangan 6 kota (Festival 76, Samsung Quest), serta produk digital komersial (Pevita Workspace & Pevita Hub) untuk pelanggan Indonesia maupun luar negeri.',
      'about.m1Label': 'Arsip Proyek',
      'about.m1Sub': '3D, aplikasi & reel',
      'about.m2Label': 'Kota Roadshow',
      'about.m2Sub': 'Dancow, 76 & Samsung',
      'about.m3Label': 'Modul Dirilis',
      'about.m3Sub': 'Klien ID & mancanegara',
      'about.readResume': 'Buka CV ATS',
      'about.capabilities': 'Keahlian',
      'archive.index': '02 / Arsip',
      'archive.heading': 'Karya Pilihan & Pengalaman',
      'archive.tabWork': 'Karya (4)',
      'archive.tabSkills': 'Keahlian (12)',
      'archive.tabTimeline': 'Pengalaman (6)',
      'p1.title': 'Desain 3D Event & Tata Ruang',
      'p1.desc': 'Gerbang masuk Dancow Indonesia Cerdas (6 kota), panggung arena indoor, zoning booth, mockup merch, serta gambar kerja sentimeter Pilihan Nikmat.',
      'p1.cta': 'Lihat 13 Render 3D',
      'p2.desc': 'Aplikasi utilitas & boost game terjual di Indonesia dan luar negeri: 57+ fitur modular, 309+ pustaka skin, database lokal, invoice HTML, dan layanan dwibahasa.',
      'p2.cta': 'Lihat 9 Layar Aplikasi',
      'p3.desc': 'Konsol operator terpisah untuk registrasi lisensi & EXID pembeli, sinkronisasi config raw, tombol maintenance broadcast, serta cek latensi Cloudflare/GitHub.',
      'p3.cta': 'Lihat 5 Layar Admin',
      'p4.title': 'Produksi Lapangan & Roadshow',
      'p4.desc': 'Kontrol FOH & logistik lapangan di Djarum 76 Festival IAK (6 kota), Dancow Indonesia Cerdas (6 kota), Samsung Quest (#GalaxyS25), dan Himbara Gala.',
      'p4.cta': 'Tonton 9 Reel Lapangan',
      'timeline.cvCta': 'Buka CV ATS Lengkap (2026)',
      'contact.index': '03 / Kontak',
      'contact.heading': 'Mari berdiskusi.',
      'contact.directTitle': 'Kontak Langsung',
      'contact.directSub': 'Tersedia untuk proyek layout event 3D, logistik produksi multi-kota, pembuatan web HTML/CSS responsif, atau kolaborasi produk utilitas digital.',
      'contact.profilesLabel': 'Profil & Pesan Cepat',
      'contact.baseLabel': 'Domisili',
      'contact.nameLabel': 'Nama',
      'contact.emailLabel': 'Email',
      'contact.msgLabel': 'Detail Proyek / Pesan',
      'contact.sendWa': 'Kirim via WhatsApp',
      'contact.sendEmail': 'Draft Email',
      'footer.top': 'Kembali ke atas',
      'modal.lightboxHint': 'Tap gambar atau tombol Zoom untuk melihat detail'
    }
  };

  let currentLang = 'en';
  const getActiveRoles = () => ROLES_BY_LANG[currentLang] || ROLES_BY_LANG.en;

  const HERO_DECK = [
    {
      src: 'assets/images/projects/dancow-gate-front.jpg',
      portrait: false,
      kicker: '01 / 07 · Dancow 3D Entrance Gate',
      desc: 'Open-book SketchUp entrance archway and arrival plaza engineered for the 6-city Nestle Dancow roadshow.'
    },
    {
      src: 'assets/images/pevita-workspace/02-main-menu.jpg',
      portrait: true,
      kicker: '02 / 07 · Pevita Workspace App',
      desc: 'Game utility and boost workspace shipped via AI-assisted workflows to buyers in Indonesia and abroad.'
    },
    {
      src: 'assets/images/pevita-hub/01-licenses.jpg',
      portrait: true,
      kicker: '03 / 07 · Pevita Hub Console',
      desc: 'Dedicated license console for registering buyer EXIDs, raw key configs, and remote server controls.'
    },
    {
      src: 'assets/images/projects/dancow-indoor-stage.jpg',
      portrait: false,
      kicker: '04 / 07 · Indoor Arena Main Stage',
      desc: 'Cutaway aerial 3D visualization planning spectator flow, stage lighting, and interior hall booths.'
    },
    {
      src: 'assets/images/pevita-workspace/03-catalog.jpg',
      portrait: true,
      kicker: '05 / 07 · 57+ Modular Feature Suite',
      desc: 'Searchable utility suite with 309+ skin unlocks, city save backups, and custom HTML invoicing.'
    },
    {
      src: 'assets/images/pevita-hub/04-traffic.jpg',
      portrait: true,
      kicker: '06 / 07 · Cloudflare & GitHub Telemetry',
      desc: 'Live endpoint monitor tracking gateway latency, custom DNS routing, and remote login alerts.'
    },
    {
      src: 'assets/images/projects/display-stand-render.jpg',
      portrait: false,
      kicker: '07 / 07 · Pilihan Nikmat POSM 3D',
      desc: '3-tier exhibition merchandise display stand modeled in SketchUp with centimeter shop specs.'
    }
  ];

  const SHOWCASES = {
    spatial: {
      kicker: '01 · Spatial & POSM',
      title: '3D Layouts, Stages & Specs',
      desc: 'All 12 spatial renders and SketchUp dimension sheets from my 3D design portfolio, paired with the official 6-city Dancow roadshow schedule.',
      highlights: [
        'Dancow Indonesia Cerdas: open-book entrance gate, arena main stage & exterior booths',
        'Bird-eye site plans, traffic circulation, and annotated partner zoning maps',
        'Pilihan Nikmat 3-tier display stand render + exact centimeter technical specs',
        '3D merchandise mockups (stationery boxes, insulated tumblers, canvas tote bag)'
      ],
      items: [
        { type: 'image', label: 'Gate Front', src: 'assets/images/projects/dancow-gate-front.jpg', alt: '3D render of the Dancow Indonesia Cerdas open-book entrance archway' },
        { type: 'image', label: 'Plaza View', src: 'assets/images/projects/dancow-gate-plaza.jpg', alt: 'Exterior plaza perspective looking through the Dancow entrance gate' },
        { type: 'image', label: 'Arena Stage', src: 'assets/images/projects/dancow-indoor-stage.jpg', alt: 'Cutaway aerial 3D render of indoor sports hall main stage and seating' },
        { type: 'image', label: 'Facade Booths', src: 'assets/images/projects/dancow-facade-booths.jpg', alt: 'Arena exterior facade panels with interactive yellow Dancow booths' },
        { type: 'image', label: 'Venue Aerial', src: 'assets/images/projects/dancow-venue-aerial.jpg', alt: 'Elevated aerial 3D render of sports arena and outdoor canopy tents' },
        { type: 'image', label: 'Site Plan', src: 'assets/images/projects/dancow-site-plan.jpg', alt: 'Orthographic site plan showing arena roof, tents, and parking' },
        { type: 'image', label: '3D Overview', src: 'assets/images/projects/dancow-overview.jpg', alt: 'Clean isometric 3D overview of the full event area' },
        { type: 'image', label: 'Zoning Plan', src: 'assets/images/projects/dancow-zoning-plan.jpg', alt: 'Annotated SketchUp zoning diagram with partner booth callouts' },
        { type: 'image', label: 'Merch Desk', src: 'assets/images/projects/dancow-merch-desk.jpg', alt: '3D mockup of Dancow stationery boxes and insulated tumblers' },
        { type: 'image', label: 'Merch Tote', src: 'assets/images/projects/dancow-merch-tote.jpg', alt: '3D interior mockup of branded Dancow canvas tote bag' },
        { type: 'image', label: 'Display 3D', src: 'assets/images/projects/display-stand-render.jpg', alt: '3D interior render of 3-tier red Pilihan Nikmat stepped display stand' },
        { type: 'image', label: 'Display Spec', src: 'assets/images/projects/display-stand-spec.jpg', alt: 'SketchUp orthographic elevation drawing measured in centimeters' },
        { type: 'image', label: '6-City Poster', src: 'assets/images/field/dancow-roadshow-poster.jpg', alt: 'Official 6-city roadshow schedule poster for Nestle Dancow Indonesia Cerdas 2025' }
      ]
    },
    workspace: {
      kicker: '02 · Consumer Mobile App',
      title: 'Pevita Workspace',
      desc: 'Mobile utility product built via AI-assisted workflows and sold to customers across Indonesia and abroad. I handled product UI/UX, domain and endpoint connections, release updates, invoicing, and bilingual support.',
      highlights: [
        '57+ modular game-boost and account utility feature catalog',
        '309+ skin unlock library, perks/buff presets, and Top Up By ID workflow',
        'Local city database & customer save archive with custom HTML invoicing',
        'Multi-cloud endpoint setup and bilingual ID/EN support for global buyers'
      ],
      items: [
        { type: 'image', label: '01 Broadcast', src: 'assets/images/pevita-workspace/01-broadcast.jpg', alt: 'Official broadcast and changelog popup inside Pevita Workspace' },
        { type: 'image', label: '02 Main Menu', src: 'assets/images/pevita-workspace/02-main-menu.jpg', alt: 'Main menu dashboard showing town card, quick actions, and invoice button' },
        { type: 'image', label: '03 Catalog 57+', src: 'assets/images/pevita-workspace/03-catalog.jpg', alt: 'Searchable catalog displaying 57 modular utility features' },
        { type: 'image', label: '04 Unlock Skin', src: 'assets/images/pevita-workspace/04-unlock-skin.jpg', alt: 'Skin selection library screen inside Pevita Workspace' },
        { type: 'image', label: '05 Database', src: 'assets/images/pevita-workspace/05-database.jpg', alt: 'Saved city database profiles and backup manager' },
        { type: 'image', label: '06 Customers', src: 'assets/images/pevita-workspace/06-customers.jpg', alt: 'Customer accounts manager screen' },
        { type: 'image', label: '07 Multi-Cloud', src: 'assets/images/pevita-workspace/07-multi-cloud.jpg', alt: 'Multi-cloud stack overview listing Cloudflare, Vercel, Exabytes, and GitHub' },
        { type: 'image', label: '08 Credentials', src: 'assets/images/pevita-workspace/08-credentials.jpg', alt: 'Account credentials and digital QR card view' },
        { type: 'image', label: '09 Perks Buffs', src: 'assets/images/pevita-workspace/09-perks-buffs.jpg', alt: 'Perks, buffs, and event token preset controls' }
      ]
    },
    hub: {
      kicker: '03 · Admin & Server Console',
      title: 'Pevita Hub (Explicator Hub)',
      desc: 'Separate mobile admin application built to manage licenses, edit raw key configs, push remote maintenance broadcasts, and inspect Cloudflare latency and login alerts.',
      highlights: [
        'VIP & trial license registration mapped to buyer EXIDs',
        'Direct raw config editor synced straight to the hosted repository',
        'Remote maintenance mode toggle and popup announcement broadcast',
        'Live latency monitor (GitHub API, Cloudflare Gateway, Telegram) & login alerts'
      ],
      items: [
        { type: 'image', label: '01 Licenses', src: 'assets/images/pevita-hub/01-licenses.jpg', alt: 'Explicator Hub license counters and registration form' },
        { type: 'image', label: '02 Raw Editor', src: 'assets/images/pevita-hub/02-editor.jpg', alt: 'Direct logic script and license key raw editor' },
        { type: 'image', label: '03 Controls', src: 'assets/images/pevita-hub/03-controls.jpg', alt: 'Remote maintenance mode toggle and broadcast editor' },
        { type: 'image', label: '04 Live Traffic', src: 'assets/images/pevita-hub/04-traffic.jpg', alt: 'Server latency monitor and Cloudflare live telemetry panel' },
        { type: 'image', label: '05 Login Alerts', src: 'assets/images/pevita-hub/05-alerts.jpg', alt: 'Device notification and login monitor feed' }
      ]
    },
    reels: {
      kicker: '04 · Live Field Reels',
      title: 'Multi-City Events & Production',
      desc: 'All 9 event clips encoded in mobile-compatible Baseline H.264 30fps alongside field photography from Djarum 76 Festival IAK (6 cities), Dancow Indonesia Cerdas (6 cities), Samsung Quest (#GalaxyS25), and Himbara Back to 80s Gala Dinner.',
      highlights: [
        'Djarum 76 Festival IAK: FOH show control desk, night stage rig, and Surabaya crowd',
        'Dancow Indonesia Cerdas: GOR Cipulir Jakarta, UPN Yogyakarta & arena parade',
        'Samsung Quest (#GalaxyS25): commercial behind-the-scenes shoot across 2 cities',
        'Himbara Gala Dinner: corporate stage supporting BRI, Bank Mandiri, and BNI'
      ],
      items: [
        { type: 'video', label: '76 FOH Desk', src: 'assets/videos/djarum76-foh.mp4', poster: 'assets/images/field/djarum76-foh-poster.jpg', alt: 'Festival 76 Surabaya FOH desk and live stage' },
        { type: 'video', label: '76 Crowd', src: 'assets/videos/djarum76-crowd.mp4', poster: 'assets/images/field/djarum76-crowd-poster.jpg', alt: 'Festival 76 Surabaya crowd and beam lighting' },
        { type: 'video', label: '76 Stage Rig', src: 'assets/videos/djarum76-stage.mp4', poster: 'assets/images/field/djarum76-stage-poster.jpg', alt: 'Festival 76 night stage lighting rig' },
        { type: 'video', label: '76 Lineup', src: 'assets/videos/djarum76-lineup.mp4', poster: 'assets/images/field/djarum76-lineup-poster.jpg', alt: 'Festival 76 Indonesia Adalah Kita event lineup reel' },
        { type: 'video', label: 'Dancow Jakarta', src: 'assets/videos/dancow-cipulir.mp4', poster: 'assets/images/field/dancow-cipulir-poster.jpg', alt: 'Dancow Indonesia Cerdas at GOR Cipulir Jakarta' },
        { type: 'video', label: 'Dancow Yogya', src: 'assets/videos/dancow-yogyakarta.mp4', poster: 'assets/images/field/dancow-yogyakarta-poster.jpg', alt: 'Dancow Indonesia Cerdas at Auditorium UPN Yogyakarta' },
        { type: 'video', label: 'Dancow Arena', src: 'assets/videos/dancow-arena.mp4', poster: 'assets/images/field/dancow-arena-poster.jpg', alt: 'Dancow arena floor and marching band parade' },
        { type: 'video', label: 'Samsung Quest', src: 'assets/videos/samsung-quest-bts.mp4', poster: 'assets/images/field/samsung-quest-bts-poster.jpg', alt: 'Samsung Quest Galaxy S25 behind the scenes shoot' },
        { type: 'video', label: 'Himbara Gala', src: 'assets/videos/himbara-gala.mp4', poster: 'assets/images/field/himbara-gala-poster.jpg', alt: 'Himbara Back to 80s Gala Dinner stage' },
        { type: 'image', label: '76 Load-In', src: 'assets/images/field/djarum76-loadin.jpg', alt: 'Daytime aluminum truss stage, LED screens, and ramp fabrication' }
      ]
    }
  };

  const cardSelectedIndex = { spatial: 0, workspace: 1, hub: 0, reels: 0 };
  let heroDeckIndex = 0;
  let activeTrigger = null;
  let historyPushed = false;

  const lockBody = (locked) => document.body.classList.toggle('modal-open', locked);

  const themeBtn = document.getElementById('theme-toggle');
  const moonIco = document.querySelector('.theme-ico-moon');
  const sunIco = document.querySelector('.theme-ico-sun');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#09090B' : '#FAFAFA');
    }
    if (themeBtn && moonIco && sunIco) {
      const isDark = theme === 'dark';
      themeBtn.setAttribute('aria-pressed', String(isDark));
      themeBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      moonIco.hidden = isDark;
      sunIco.hidden = !isDark;
    }
  };

  applyTheme('dark');
  try {
    const savedTheme = localStorage.getItem('hekaall_theme_v2');
    if (savedTheme === 'dark' || savedTheme === 'light') applyTheme(savedTheme);
  } catch (_e) {}

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('hekaall_theme_v2', next); } catch (_e) {}
    });
  }

  const langBtn = document.getElementById('lang-toggle');
  const applyLang = (lang) => {
    currentLang = lang === 'id' ? 'id' : 'en';
    document.documentElement.setAttribute('lang', currentLang);
    const dict = I18N[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict && dict[key]) el.textContent = dict[key];
    });
    if (langBtn) {
      langBtn.textContent = currentLang === 'en' ? 'ID' : 'EN';
      langBtn.setAttribute(
        'aria-label',
        currentLang === 'en' ? 'Switch language to Indonesian' : 'Ganti bahasa ke Inggris'
      );
    }
    const roles = getActiveRoles();
    if (typedEl) typedEl.textContent = roles[roleIdx % roles.length];
    if (heroDescEl && HERO_DECK[heroDeckIndex]) {
      heroDescEl.textContent =
        currentLang === 'id' && HERO_DESC_ID[heroDeckIndex]
          ? HERO_DESC_ID[heroDeckIndex]
          : HERO_DECK[heroDeckIndex].desc;
    }
  };

  /* Slot-Reel Role Rotator: fixed line height, zero empty text gaps */
  const typedEl = document.getElementById('typed-role');
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let roleIdx = 0;
  if (typedEl && !prefersReduced) {
    setInterval(() => {
      if (document.hidden) return;
      const roles = getActiveRoles();
      roleIdx = (roleIdx + 1) % roles.length;
      typedEl.classList.add('is-switching');
      setTimeout(() => {
        typedEl.textContent = getActiveRoles()[roleIdx % getActiveRoles().length];
        typedEl.classList.remove('is-switching');
      }, 210);
    }, 3400);
  }

  try {
    const savedLang = localStorage.getItem('hekaall_lang');
    if (savedLang === 'id' || savedLang === 'en') currentLang = savedLang;
  } catch (_e) {}

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      const nextLang = currentLang === 'en' ? 'id' : 'en';
      applyLang(nextLang);
      try { localStorage.setItem('hekaall_lang', nextLang); } catch (_e) {}
    });
  }

  const progressBar = document.getElementById('scroll-progress-bar');
  const siteHeader = document.getElementById('site-header');
  let scrollTicking = false;
  const syncScrollUI = () => {
    scrollTicking = false;
    const y = window.scrollY || window.pageYOffset;
    if (progressBar) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
      progressBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    }
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', y > 40);
    }
  };
  const onScroll = () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(syncScrollUI);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  syncScrollUI();

  // Assign staggered reveal indices across individual feature cards for choreographed scroll entrances.
  const staggerTargets = document.querySelectorAll(
    '.about-photo-box, .about-content, .metric-item, .project-card, .tech-tile, .timeline-row, .contact-shell'
  );
  staggerTargets.forEach((el, idx) => {
    el.classList.add('reveal-stagger');
    const siblingIdx = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : idx;
    el.style.setProperty('--ri', String(Math.min(5, Math.max(0, siblingIdx))));
  });

  const revealTargets = document.querySelectorAll('.reveal-block, .reveal-stagger');
  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    revealTargets.forEach((el) => revealObs.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  /* Dual backdrop layers prevent flicker during crossfade; pause GPU Ken Burns & rail when Hero scrolls offscreen. */
  const heroSection = document.getElementById('top');
  const heroBgA = document.getElementById('hero-bg-a');
  const heroBgB = document.getElementById('hero-bg-b');
  const heroKickerEl = document.getElementById('hero-slide-kicker');
  const heroDescEl = document.getElementById('hero-slide-desc');
  const heroNameTitle = document.getElementById('hero-name-title');
  const heroRailSegs = document.querySelectorAll('#hero-progress-rail .hero-rail-seg');

  const syncHeroRail = (activeIdx) => {
    heroRailSegs.forEach((seg, idx) => {
      seg.classList.remove('is-active');
      seg.classList.toggle('is-passed', idx < activeIdx);
      if (idx === activeIdx) {
        void seg.offsetWidth;
        seg.classList.add('is-active');
      }
    });
  };

  if (heroSection && 'IntersectionObserver' in window) {
    const heroVisObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          heroSection.classList.toggle('is-paused', !entry.isIntersecting);
        });
      },
      { threshold: 0.05 }
    );
    heroVisObs.observe(heroSection);
  }

  const triggerNameWave = () => {
    if (!heroNameTitle || prefersReduced) return;
    heroNameTitle.classList.remove('is-waving');
    void heroNameTitle.offsetWidth;
    heroNameTitle.classList.add('is-waving');
  };

  if (heroSection && heroBgA && heroBgB && HERO_DECK.length > 1) {
    let frontIsA = true;
    let autoTimer = null;

    HERO_DECK.slice(1).forEach((slide) => {
      const preloadImg = new Image();
      preloadImg.src = slide.src;
    });

    const showNextHeroBg = () => {
      heroDeckIndex = (heroDeckIndex + 1) % HERO_DECK.length;
      const slide = HERO_DECK[heroDeckIndex];
      const incoming = frontIsA ? heroBgB : heroBgA;
      const outgoing = frontIsA ? heroBgA : heroBgB;
      frontIsA = !frontIsA;

      const commitSlide = () => {
        incoming.classList.toggle('is-portrait-ui', Boolean(slide.portrait));
        incoming.classList.remove('is-animating');
        void incoming.offsetWidth;
        incoming.classList.add('is-active', 'is-animating');
        outgoing.classList.remove('is-active');
      };

      incoming.src = slide.src;
      if (incoming.decode) {
        incoming.decode().then(commitSlide).catch(commitSlide);
      } else {
        commitSlide();
      }

      syncHeroRail(heroDeckIndex);

      if (heroKickerEl && heroDescEl) {
        heroKickerEl.classList.add('is-fading');
        heroDescEl.classList.add('is-fading');
        setTimeout(() => {
          heroKickerEl.textContent = slide.kicker;
          heroDescEl.textContent =
            currentLang === 'id' && HERO_DESC_ID[heroDeckIndex]
              ? HERO_DESC_ID[heroDeckIndex]
              : slide.desc;
          heroKickerEl.classList.remove('is-fading');
          heroDescEl.classList.remove('is-fading');
        }, 180);
      }

      triggerNameWave();
    };

    const scheduleHeroCycle = () => {
      if (prefersReduced) return;
      if (autoTimer) clearInterval(autoTimer);
      autoTimer = setInterval(showNextHeroBg, 5800);
    };

    syncHeroRail(0);
    applyLang(currentLang);
    scheduleHeroCycle();

    heroSection.addEventListener('click', (e) => {
      if (e.target.closest('a, button')) return;
      showNextHeroBg();
      scheduleHeroCycle();
    });
  }

  /* Portfolio Showcase 3-Tab Switcher (Projects | Skills | Experience) */
  const showcaseTabs = document.querySelectorAll('.showcase-tab');
  const tabPanels = document.querySelectorAll('.tab-panel[role="tabpanel"]');
  const activateShowcaseTab = (tabId) => {
    showcaseTabs.forEach((b) => {
      const active = b.id === tabId;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    const targetPanelId = document.getElementById(tabId) && document.getElementById(tabId).getAttribute('aria-controls');
    tabPanels.forEach((panel) => {
      const isMatch = panel.id === targetPanelId;
      panel.hidden = !isMatch;
      if (isMatch) {
        panel.querySelectorAll('.reveal-stagger').forEach((card, i) => {
          card.style.setProperty('--ri', String(Math.min(5, i)));
          card.classList.remove('is-visible');
        });
        void panel.offsetWidth;
        requestAnimationFrame(() => {
          panel.querySelectorAll('.reveal-stagger').forEach((card) => {
            card.classList.add('is-visible');
          });
        });
      }
    });
  };

  showcaseTabs.forEach((btn) => {
    btn.addEventListener('click', () => activateShowcaseTab(btn.id));
  });

  const jumpSkills = document.getElementById('jump-to-skills');
  if (jumpSkills) {
    jumpSkills.addEventListener('click', () => activateShowcaseTab('tab-btn-skills'));
  }

  /* Inline Multi-Tap Image Switchers on Showcases 01, 02, 03 */
  document.querySelectorAll('.mini-tab[data-card]').forEach((tab) => {
    tab.addEventListener('click', (e) => {
      e.stopPropagation();
      const cardKey = tab.getAttribute('data-card');
      const idx = Number(tab.getAttribute('data-index') || 0);
      const group = SHOWCASES[cardKey];
      if (!group || !group.items[idx]) return;

      const item = group.items[idx];
      cardSelectedIndex[cardKey] = idx;

      const imgEl = document.getElementById('card-img-' + cardKey);
      const labelEl = document.getElementById('card-label-' + cardKey);
      if (imgEl) {
        imgEl.style.opacity = '0.35';
        imgEl.src = item.src;
        imgEl.alt = item.alt || item.label;
        requestAnimationFrame(() => {
          imgEl.style.opacity = '1';
        });
      }
      if (labelEl) {
        labelEl.textContent = item.label + ' · ' + (idx + 1) + ' / ' + group.items.length;
      }

      document.querySelectorAll('.mini-tab[data-card="' + cardKey + '"]').forEach((btn) => {
        btn.classList.toggle('is-active', btn === tab);
      });
    });
  });

  /* Live Video Switcher in Project 04 */
  const dashVideo = document.getElementById('dashboard-reel-video');
  const dashPlayToggle = document.getElementById('dashboard-reel-toggle');
  const dashReelLabel = document.getElementById('card-label-reels');

  const tryPlayVideo = (videoEl, onPlayState) => {
    if (!videoEl) return;
    videoEl.muted = true;
    videoEl.defaultMuted = true;
    videoEl.playsInline = true;
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => { if (onPlayState) onPlayState(true); })
        .catch(() => { if (onPlayState) onPlayState(false); });
    }
  };

  if (dashVideo && dashPlayToggle) {
    let userPausedReel = false;

    if ('IntersectionObserver' in window && !prefersReduced) {
      const reelObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !userPausedReel) {
              tryPlayVideo(dashVideo, (playing) => {
                dashPlayToggle.textContent = playing ? 'Pause' : 'Play';
              });
            } else if (!entry.isIntersecting && !dashVideo.paused) {
              dashVideo.pause();
              dashPlayToggle.textContent = 'Play';
            }
          });
        },
        { threshold: 0.25 }
      );
      reelObs.observe(dashVideo);
    }

    dashPlayToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      if (dashVideo.paused) {
        userPausedReel = false;
        tryPlayVideo(dashVideo, (ok) => { dashPlayToggle.textContent = ok ? 'Pause' : 'Play'; });
      } else {
        userPausedReel = true;
        dashVideo.pause();
        dashPlayToggle.textContent = 'Play';
      }
    });

    document.querySelectorAll('.mini-tab-reel[data-reel-index]').forEach((tab) => {
      tab.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = Number(tab.getAttribute('data-reel-index') || 0);
        const reelsGroup = SHOWCASES.reels;
        const item = reelsGroup.items[idx];
        if (!item || item.type !== 'video') return;

        cardSelectedIndex.reels = idx;
        dashVideo.pause();
        dashVideo.poster = item.poster || '';
        dashVideo.src = item.src;
        dashVideo.load();
        tryPlayVideo(dashVideo, (playing) => {
          dashPlayToggle.textContent = playing ? 'Pause' : 'Play';
        });

        if (dashReelLabel) {
          dashReelLabel.textContent = item.label + ' · ' + (idx + 1) + ' / ' + reelsGroup.items.length;
        }
        document.querySelectorAll('.mini-tab-reel').forEach((btn) => {
          btn.classList.toggle('is-active', btn === tab);
        });
      });
    });
  }

  /* Pop-Up Modals + Android Back Button Support */
  const navSheet = document.getElementById('nav-sheet');
  const openNavBtn = document.getElementById('open-nav-sheet');
  const closeNavBtn = document.getElementById('close-nav-sheet');
  const cvModal = document.getElementById('cv-modal');
  const cvPanel = document.getElementById('cv-panel');
  const closeCvBtn = document.getElementById('close-cv-modal');
  const showcaseModal = document.getElementById('showcase-modal');
  const showcasePanel = document.getElementById('showcase-panel');
  const closeShowcaseBtn = document.getElementById('close-showcase');
  const showcaseKicker = document.getElementById('showcase-kicker');
  const showcaseTitle = document.getElementById('showcase-title');
  const showcaseDesc = document.getElementById('showcase-desc');
  const showcaseHighlights = document.getElementById('showcase-highlights');
  const viewerStage = document.getElementById('viewer-stage');
  const viewerImg = document.getElementById('viewer-img');
  const viewerVideo = document.getElementById('viewer-video');
  const viewerVideoStatus = document.getElementById('viewer-video-status');
  const viewerVideoActions = document.getElementById('viewer-video-actions');
  const viewerPlayToggle = document.getElementById('viewer-play-toggle');
  const viewerDirectLink = document.getElementById('viewer-direct-link');
  const viewerItemTitle = document.getElementById('viewer-item-title');
  const viewerCounter = document.getElementById('viewer-counter');
  const viewerPrev = document.getElementById('viewer-prev');
  const viewerNext = document.getElementById('viewer-next');
  const viewerThumbs = document.getElementById('viewer-thumbs');
  const viewerExpandBtn = document.getElementById('viewer-expand-btn');
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxCanvas = document.getElementById('lightbox-canvas');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxZoomBtn = document.getElementById('lightbox-zoom-btn');
  const lightboxRawLink = document.getElementById('lightbox-raw-link');
  const closeLightboxBtn = document.getElementById('close-lightbox');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let currentKey = 'spatial';
  let currentIndex = 0;
  let lightboxHistoryPushed = false;
  let lightboxZoomed = false;

  const isAnyPopupOpen = () =>
    Boolean(
      (showcaseModal && !showcaseModal.hidden) ||
        (cvModal && !cvModal.hidden) ||
        (navSheet && !navSheet.hidden)
    );

  const setLightboxZoom = (zoomed) => {
    lightboxZoomed = Boolean(zoomed);
    if (lightboxCanvas) lightboxCanvas.classList.toggle('is-zoomed', lightboxZoomed);
    if (lightboxZoomBtn) {
      lightboxZoomBtn.textContent = lightboxZoomed ? 'Fit 1x' : 'Zoom 2x';
      lightboxZoomBtn.setAttribute('aria-pressed', String(lightboxZoomed));
    }
    if (lightboxZoomed && lightboxCanvas) {
      window.requestAnimationFrame(() => {
        lightboxCanvas.scrollLeft = Math.max(0, (lightboxCanvas.scrollWidth - lightboxCanvas.clientWidth) / 2);
        lightboxCanvas.scrollTop = Math.max(0, (lightboxCanvas.scrollHeight - lightboxCanvas.clientHeight) / 4);
      });
    }
  };

  const syncLightboxItem = () => {
    if (!lightboxModal) return;
    const group = SHOWCASES[currentKey];
    const item = group && group.items[currentIndex];
    if (!item || item.type !== 'image') {
      lightboxModal.hidden = true;
      setLightboxZoom(false);
      return;
    }
    if (lightboxImg) {
      lightboxImg.src = item.src;
      lightboxImg.alt = item.alt || item.label;
    }
    if (lightboxTitle) lightboxTitle.textContent = item.label;
    if (lightboxCounter) lightboxCounter.textContent = (currentIndex + 1) + ' / ' + group.items.length;
    if (lightboxRawLink) lightboxRawLink.href = item.src;
    const imageCount = group.items.filter((entry) => entry.type === 'image').length;
    if (lightboxPrev) lightboxPrev.disabled = imageCount <= 1;
    if (lightboxNext) lightboxNext.disabled = imageCount <= 1;
    setLightboxZoom(false);
  };

  const openLightbox = () => {
    const group = SHOWCASES[currentKey];
    const item = group && group.items[currentIndex];
    if (!lightboxModal || !item || item.type !== 'image') return;
    syncLightboxItem();
    lightboxModal.hidden = false;
    if (window.history && window.history.pushState) {
      window.history.pushState({ popupOpen: true, lightboxOpen: true }, '');
      lightboxHistoryPushed = true;
    }
    if (closeLightboxBtn) closeLightboxBtn.focus({ preventScroll: true });
  };

  const closeLightbox = (fromPopState) => {
    if (!lightboxModal || lightboxModal.hidden) return;
    if (!fromPopState && lightboxHistoryPushed && window.history && window.history.state && window.history.state.lightboxOpen) {
      window.history.back();
      return;
    }
    lightboxHistoryPushed = false;
    setLightboxZoom(false);
    lightboxModal.hidden = true;
    if (viewerExpandBtn) viewerExpandBtn.focus({ preventScroll: true });
  };

  const stepLightbox = (dir) => {
    const group = SHOWCASES[currentKey];
    if (!group || !group.items.length) return;
    const len = group.items.length;
    for (let step = 1; step <= len; step += 1) {
      const candidate = (currentIndex + dir * step + len * 2) % len;
      if (group.items[candidate].type === 'image') {
        currentIndex = candidate;
        renderShowcaseItem();
        syncLightboxItem();
        return;
      }
    }
  };

  const pushModalHistory = () => {
    if (!historyPushed && window.history && window.history.pushState) {
      window.history.pushState({ popupOpen: true }, '');
      historyPushed = true;
    }
  };

  const popModalHistoryIfActive = () => {
    if (historyPushed && window.history && window.history.state && window.history.state.popupOpen) {
      historyPushed = false;
      window.history.back();
    } else {
      historyPushed = false;
    }
  };

  const hideAllPopups = (fromPopState) => {
    if (lightboxModal && !lightboxModal.hidden) {
      lightboxHistoryPushed = false;
      setLightboxZoom(false);
      lightboxModal.hidden = true;
    }
    if (navSheet && !navSheet.hidden) {
      navSheet.hidden = true;
      if (openNavBtn) {
        openNavBtn.setAttribute('aria-expanded', 'false');
        openNavBtn.focus();
      }
    }
    if (cvModal && !cvModal.hidden) {
      cvModal.hidden = true;
      if (activeTrigger) activeTrigger.focus();
    }
    if (showcaseModal && !showcaseModal.hidden) {
      if (viewerVideo) {
        viewerVideo.pause();
        viewerVideo.removeAttribute('src');
        viewerVideo.load();
      }
      showcaseModal.hidden = true;
      if (activeTrigger) activeTrigger.focus();
    }
    lockBody(false);
    if (!fromPopState) {
      popModalHistoryIfActive();
    } else {
      historyPushed = false;
    }
  };

  window.addEventListener('popstate', () => {
    if (lightboxModal && !lightboxModal.hidden) {
      closeLightbox(true);
      return;
    }
    if (isAnyPopupOpen()) hideAllPopups(true);
  });

  if (openNavBtn && navSheet && closeNavBtn) {
    openNavBtn.addEventListener('click', () => {
      navSheet.hidden = false;
      openNavBtn.setAttribute('aria-expanded', 'true');
      lockBody(true);
      pushModalHistory();
      closeNavBtn.focus();
    });
    closeNavBtn.addEventListener('click', () => hideAllPopups(false));
    navSheet.addEventListener('click', (e) => {
      if (e.target === navSheet) hideAllPopups(false);
    });
    navSheet.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetHash = link.getAttribute('href');
        navSheet.hidden = true;
        if (openNavBtn) openNavBtn.setAttribute('aria-expanded', 'false');
        lockBody(false);
        // Replace modal state instead of history.back() so hash scroll is never canceled.
        if (historyPushed && window.history && window.history.replaceState) {
          historyPushed = false;
          window.history.replaceState(null, '', targetHash);
        }
        const targetEl = targetHash ? document.querySelector(targetHash) : null;
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
        }
      });
    });
  }

  /* Open Updated ATS CV Pop-Up */
  const openCvModal = (triggerEl) => {
    if (!cvModal) return;
    if (navSheet && !navSheet.hidden) {
      navSheet.hidden = true;
      if (openNavBtn) openNavBtn.setAttribute('aria-expanded', 'false');
    }
    activeTrigger = triggerEl;
    if (cvPanel) cvPanel.scrollTop = 0;
    cvModal.hidden = false;
    lockBody(true);
    pushModalHistory();
    if (closeCvBtn) closeCvBtn.focus({ preventScroll: true });
  };

  document.querySelectorAll('.open-cv-modal').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openCvModal(btn);
    });
  });

  if (closeCvBtn && cvModal) {
    closeCvBtn.addEventListener('click', () => hideAllPopups(false));
    cvModal.addEventListener('click', (e) => {
      if (e.target === cvModal) hideAllPopups(false);
    });
  }

  const copyCvBtn = document.getElementById('copy-cv-text-btn');
  const cvCopyStatus = document.getElementById('cv-copy-status');
  const cvPaper = document.getElementById('cv-ats-document');
  if (copyCvBtn && cvPaper && cvCopyStatus) {
    copyCvBtn.addEventListener('click', async () => {
      const plain = cvPaper.innerText.trim();
      try {
        await navigator.clipboard.writeText(plain);
        cvCopyStatus.textContent = 'ATS CV copied to clipboard.';
      } catch (_e) {
        cvCopyStatus.textContent = 'Select text in box to copy.';
      }
      setTimeout(() => { cvCopyStatus.textContent = ''; }, 3000);
    });
  }

  /* Bulletproof Showcase Video Events */
  if (viewerVideo) {
    viewerVideo.addEventListener('loadstart', () => {
      if (!viewerVideo.hidden && viewerVideoStatus) {
        viewerVideoStatus.textContent = 'Loading video...';
        viewerVideoStatus.hidden = false;
      }
    });
    viewerVideo.addEventListener('canplay', () => {
      if (viewerVideoStatus) viewerVideoStatus.hidden = true;
    });
    viewerVideo.addEventListener('playing', () => {
      if (viewerVideoStatus) viewerVideoStatus.hidden = true;
      if (viewerPlayToggle) viewerPlayToggle.textContent = 'Pause Video';
    });
    viewerVideo.addEventListener('pause', () => {
      if (viewerPlayToggle) viewerPlayToggle.textContent = 'Play Video';
    });
    viewerVideo.addEventListener('error', () => {
      if (!viewerVideo.hidden && viewerVideoStatus) {
        viewerVideoStatus.textContent = 'Stream error: tap Open MP4 File below';
        viewerVideoStatus.hidden = false;
      }
    });
  }

  if (viewerPlayToggle && viewerVideo) {
    viewerPlayToggle.addEventListener('click', () => {
      if (viewerVideo.paused) {
        tryPlayVideo(viewerVideo);
      } else {
        viewerVideo.pause();
      }
    });
  }

  const renderShowcaseItem = () => {
    const group = SHOWCASES[currentKey];
    if (!group || !group.items.length) return;
    const item = group.items[currentIndex];

    if (viewerVideo) {
      viewerVideo.pause();
      viewerVideo.removeAttribute('src');
      viewerVideo.load();
    }

    if (item.type === 'video') {
      viewerImg.hidden = true;
      viewerVideo.hidden = false;
      viewerVideo.poster = item.poster || '';
      viewerVideo.src = item.src;
      viewerVideo.setAttribute('aria-label', item.alt || item.label);
      viewerVideo.load();

      if (viewerVideoStatus) {
        viewerVideoStatus.textContent = 'Loading video...';
        viewerVideoStatus.hidden = false;
      }
      if (viewerVideoActions) viewerVideoActions.hidden = false;
      if (viewerDirectLink) viewerDirectLink.href = item.src;

      tryPlayVideo(viewerVideo, (playing) => {
        if (viewerPlayToggle) viewerPlayToggle.textContent = playing ? 'Pause Video' : 'Play Video';
      });
    } else {
      viewerVideo.hidden = true;
      if (viewerVideoStatus) viewerVideoStatus.hidden = true;
      if (viewerVideoActions) viewerVideoActions.hidden = true;
      viewerImg.hidden = false;
      viewerImg.src = item.src;
      viewerImg.alt = item.alt || item.label;
    }

    viewerItemTitle.textContent = item.label;
    viewerCounter.textContent = (currentIndex + 1) + ' / ' + group.items.length;

    viewerThumbs.querySelectorAll('.viewer-thumb-btn').forEach((btn, idx) => {
      const isCurrent = idx === currentIndex;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-pressed', String(isCurrent));
      if (isCurrent) {
        const targetLeft = btn.offsetLeft - (viewerThumbs.clientWidth - btn.clientWidth) / 2;
        viewerThumbs.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
      }
    });
  };

  function openShowcase(key, triggerEl) {
    const group = SHOWCASES[key];
    if (!group || !showcaseModal) return;

    currentKey = key;
    currentIndex = cardSelectedIndex[key] || 0;
    activeTrigger = triggerEl;

    const localized = currentLang === 'id' && SHOWCASE_ID[key] ? SHOWCASE_ID[key] : group;
    showcaseKicker.textContent = group.kicker;
    showcaseTitle.textContent = localized.title;
    showcaseDesc.textContent = localized.desc;

    showcaseHighlights.innerHTML = '';
    localized.highlights.forEach((point) => {
      const li = document.createElement('li');
      li.textContent = point;
      showcaseHighlights.appendChild(li);
    });

    const isPortraitSuite = key === 'workspace' || key === 'hub';
    const stageEl = document.getElementById('viewer-stage');
    if (stageEl) stageEl.classList.toggle('is-portrait-stage', isPortraitSuite);
    viewerThumbs.classList.toggle('is-portrait-thumbs', isPortraitSuite);

    viewerThumbs.innerHTML = '';
    group.items.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'viewer-thumb-btn';
      btn.setAttribute('aria-label', item.label + ' (' + (idx + 1) + ' of ' + group.items.length + ')');
      btn.setAttribute('aria-pressed', String(idx === currentIndex));

      const img = document.createElement('img');
      img.src = item.type === 'video' ? (item.poster || '') : item.src;
      img.alt = '';

      btn.appendChild(img);
      btn.addEventListener('click', () => {
        currentIndex = idx;
        renderShowcaseItem();
      });
      viewerThumbs.appendChild(btn);
    });

    if (showcasePanel) showcasePanel.scrollTop = 0;
    renderShowcaseItem();
    showcaseModal.hidden = false;
    lockBody(true);
    pushModalHistory();
    closeShowcaseBtn.focus({ preventScroll: true });
  }

  document.querySelectorAll('.open-showcase').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openShowcase(btn.getAttribute('data-showcase'), btn);
    });
  });

  document.querySelectorAll('.work-stage[data-showcase]').forEach((stage) => {
    stage.addEventListener('click', () => openShowcase(stage.getAttribute('data-showcase'), stage));
  });

  if (viewerPrev && viewerNext) {
    viewerPrev.addEventListener('click', () => {
      const len = SHOWCASES[currentKey].items.length;
      currentIndex = (currentIndex - 1 + len) % len;
      renderShowcaseItem();
    });
    viewerNext.addEventListener('click', () => {
      const len = SHOWCASES[currentKey].items.length;
      currentIndex = (currentIndex + 1) % len;
      renderShowcaseItem();
    });
  }

  if (viewerStage) {
    let touchStartX = 0;
    let touchStartY = 0;
    viewerStage.addEventListener('touchstart', (e) => {
      if (e.target.closest('video, button') || !e.changedTouches || !e.changedTouches[0]) {
        touchStartX = 0;
        return;
      }
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
    }, { passive: true });
    viewerStage.addEventListener('touchend', (e) => {
      if (!touchStartX || !e.changedTouches || !e.changedTouches[0]) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      touchStartX = 0;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        const len = SHOWCASES[currentKey].items.length;
        currentIndex = dx < 0 ? (currentIndex + 1) % len : (currentIndex - 1 + len) % len;
        renderShowcaseItem();
      }
    }, { passive: true });
  }

  if (closeShowcaseBtn && showcaseModal) {
    closeShowcaseBtn.addEventListener('click', () => hideAllPopups(false));
    showcaseModal.addEventListener('click', (e) => {
      if (e.target === showcaseModal) hideAllPopups(false);
    });
  }

  if (viewerImg) {
    viewerImg.addEventListener('click', openLightbox);
  }

  if (viewerExpandBtn) {
    viewerExpandBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const group = SHOWCASES[currentKey];
      const item = group && group.items[currentIndex];
      if (!item) return;
      if (item.type === 'video' && viewerVideo) {
        if (viewerVideo.requestFullscreen) {
          viewerVideo.requestFullscreen().catch(() => {});
        } else if (viewerVideo.webkitEnterFullscreen) {
          viewerVideo.webkitEnterFullscreen();
        }
        return;
      }
      openLightbox();
    });
  }

  if (lightboxZoomBtn) {
    lightboxZoomBtn.addEventListener('click', () => setLightboxZoom(!lightboxZoomed));
  }

  if (lightboxImg) {
    lightboxImg.addEventListener('click', () => setLightboxZoom(!lightboxZoomed));
  }

  if (closeLightboxBtn) {
    closeLightboxBtn.addEventListener('click', () => closeLightbox(false));
  }

  if (lightboxPrev && lightboxNext) {
    lightboxPrev.addEventListener('click', () => stepLightbox(-1));
    lightboxNext.addEventListener('click', () => stepLightbox(1));
  }

  if (lightboxCanvas) {
    let lbTouchX = 0;
    let lbTouchY = 0;
    lightboxCanvas.addEventListener('touchstart', (e) => {
      if (lightboxZoomed || !e.changedTouches || !e.changedTouches[0]) {
        lbTouchX = 0;
        return;
      }
      lbTouchX = e.changedTouches[0].clientX;
      lbTouchY = e.changedTouches[0].clientY;
    }, { passive: true });
    lightboxCanvas.addEventListener('touchend', (e) => {
      if (lightboxZoomed || !lbTouchX || !e.changedTouches || !e.changedTouches[0]) return;
      const dx = e.changedTouches[0].clientX - lbTouchX;
      const dy = e.changedTouches[0].clientY - lbTouchY;
      lbTouchX = 0;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        stepLightbox(dx < 0 ? 1 : -1);
      }
    }, { passive: true });
  }

  const copyBtn = document.getElementById('copy-email-btn');
  const copyStatus = document.getElementById('copy-status');
  if (copyBtn && copyStatus) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email');
      try {
        await navigator.clipboard.writeText(email);
        copyStatus.textContent = 'Copied to clipboard.';
      } catch (_e) {
        copyStatus.textContent = email;
      }
      setTimeout(() => { copyStatus.textContent = ''; }, 3000);
    });
  }

  /* Contact Form Validation with Direct WhatsApp & Email Draft Handoff */
  const contactForm = document.getElementById('contact-form');
  const sendEmailBtn = document.getElementById('send-email-btn');
  if (contactForm) {
    const nameInput = document.getElementById('sender-name');
    const emailInput = document.getElementById('sender-email');
    const msgInput = document.getElementById('sender-message');
    const errName = document.getElementById('err-name');
    const errEmail = document.getElementById('err-email');
    const errMsg = document.getElementById('err-message');
    const feedback = document.getElementById('form-feedback');

    const validateForm = () => {
      errName.textContent = '';
      errEmail.textContent = '';
      errMsg.textContent = '';
      feedback.textContent = '';

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const msgVal = msgInput.value.trim();
      let valid = true;

      if (nameVal.length < 2) {
        errName.textContent = currentLang === 'id' ? 'Mohon isi nama Anda.' : 'Please enter your name.';
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        errEmail.textContent = currentLang === 'id' ? 'Mohon isi alamat email yang valid.' : 'Please enter a valid email address.';
        valid = false;
      }
      if (msgVal.length < 10) {
        errMsg.textContent = currentLang === 'id' ? 'Mohon tuliskan pesan singkat minimal 10 karakter.' : 'Please add at least a brief sentence (10+ characters).';
        valid = false;
      }
      return valid ? { nameVal, emailVal, msgVal } : null;
    };

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = validateForm();
      if (!data) return;

      const waText =
        'Halo Hekaall, saya ' +
        data.nameVal +
        ' (' +
        data.emailVal +
        ').\n\n' +
        data.msgVal;
      feedback.textContent =
        currentLang === 'id'
          ? 'Membuka chat WhatsApp dengan pesan yang sudah terisi...'
          : 'Opening WhatsApp chat with your pre-filled brief...';
      window.open('https://wa.me/6287751651123?text=' + encodeURIComponent(waText), '_blank', 'noopener');
    });

    if (sendEmailBtn) {
      sendEmailBtn.addEventListener('click', () => {
        const data = validateForm();
        if (!data) return;

        const subject = encodeURIComponent('Portfolio Inquiry from ' + data.nameVal);
        const body = encodeURIComponent('Name: ' + data.nameVal + '\nEmail: ' + data.emailVal + '\n\n' + data.msgVal);
        feedback.textContent =
          currentLang === 'id'
            ? 'Membuka draft email ke cemenkoi27@gmail.com...'
            : 'Opening email draft to cemenkoi27@gmail.com...';
        window.location.href = 'mailto:cemenkoi27@gmail.com?subject=' + subject + '&body=' + body;
      });
    }
  }

  /* Keyboard Shortcuts for All Modals */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightboxModal && !lightboxModal.hidden) {
        closeLightbox(false);
      } else if (isAnyPopupOpen()) {
        hideAllPopups(false);
      }
    } else if (lightboxModal && !lightboxModal.hidden) {
      if (e.key === 'ArrowRight') stepLightbox(1);
      else if (e.key === 'ArrowLeft') stepLightbox(-1);
    } else if (showcaseModal && !showcaseModal.hidden) {
      const len = SHOWCASES[currentKey].items.length;
      if (e.key === 'ArrowRight') {
        currentIndex = (currentIndex + 1) % len;
        renderShowcaseItem();
      } else if (e.key === 'ArrowLeft') {
        currentIndex = (currentIndex - 1 + len) % len;
        renderShowcaseItem();
      }
    }
  });
})();
