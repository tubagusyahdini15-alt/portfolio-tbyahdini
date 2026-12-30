/*
 * data.js — seluruh isi portofolio TB Yahdini terkumpul di file ini.
 *
 * Cara memperbarui isi:
 * - Tambah/ubah film     -> array `films`
 * - Tambah/ubah peran    -> array `roles`
 * - Kontak               -> array `profile.contacts` di bawah; tampilan
 *   statisnya ada di index.html (Penutup + footer) dan JSON-LD,
 *   jadi ubah ketiganya bila kontak berganti.
 * - Foto BTS asli nanti  -> isi field `image` pada film terkait
 *   (contoh: "assets/img/daan-mogot-01.jpg"). Selama kosong,
 *   kartu memakai panel grafis film-strip/viewfinder.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "TB Yahdini",
    identity: "Art Department & Production Support",
    community: "Kremov Pictures",
    period: "2021—2026",
    tagline: "Di balik layar, dari persiapan sampai produksi berjalan.",
    contacts: [
      { channel: "Email", label: "tbyahdini6@gmail.com", href: "mailto:tbyahdini6@gmail.com" },
      { channel: "Instagram", label: "@bagustb__", href: "https://www.instagram.com/bagustb__/" },
      { channel: "WhatsApp", label: "0895-3582-73485", href: "https://wa.me/62895358273485" },
      { channel: "LinkedIn", label: "tb-yahdini", href: "https://www.linkedin.com/in/tb-yahdini" },
    ],
    heroSummary:
      "Lima edisi Festival Film Banten dan enam film bersama Kremov Pictures — dari dekorasi panggung, artistik, properti, lokasi, sampai logistik.",
    about: [
      "Saya adalah seorang independent filmmaker yang memiliki ketertarikan terhadap dunia perfilman, khususnya proses kreatif dan kolaboratif dalam menghasilkan sebuah karya audiovisual. Sejak 2021, saya aktif terlibat dalam berbagai produksi film bersama Kremov Pictures.",
      "Pengalaman tersebut membawa saya mengenal berbagai aspek produksi, mulai dari persiapan artistik, penataan set, pengelolaan properti, pengelolaan lokasi, hingga kebutuhan logistik di lapangan. Saya percaya bahwa proses pembuatan film bukan hanya tentang hasil akhir, tetapi juga tentang bagaimana setiap individu, ide, dan departemen bekerja sama untuk membangun sebuah cerita.",
    ],
    stats: [
      { value: 6, suffix: "", label: "Proyek film" },
      { value: 5, suffix: "", label: "Edisi Festival Film Banten" },
      { value: 4, suffix: "", label: "Bidang keahlian" },
      { value: 2021, suffix: "—2026", label: "Periode pengalaman", plain: true },
    ],
  },

  marqueeRoles: [
    "Art Director",
    "Assistant Art Director",
    "Artistik",
    "Hand Props",
    "Location Management",
    "Logistics",
    "Art & Stage Decoration",
    "Hospitality",
  ],

  roles: [
    {
      title: "Art Department",
      roles: "Art Director · Assistant Art Director · Artistik · Hand Props",
      description:
        "Menyiapkan tampilan ruang dan properti agar sesuai kebutuhan adegan, dari riset dan persiapan sampai penataan di lokasi syuting.",
      detailGroups: [
        {
          items: [
            "Riset visual dan properti",
            "Pencarian serta persiapan properti",
            "Hand props dan pembuatan properti bersama tim",
            "Set dressing dan dekorasi lokasi",
          ],
        },
      ],
    },
    {
      title: "Production Support",
      roles: "Logistics · Location Management",
      description:
        "Mengurus pencarian dan perizinan lokasi, konsumsi, anggaran logistik, serta kebutuhan operasional selama produksi berlangsung.",
      detailGroups: [
        {
          title: "Location Management",
          items: [
            "Pencarian dan survei lokasi, termasuk lokasi alternatif",
            "Komunikasi dan perizinan lokasi",
            "Koordinasi penggunaan lokasi selama syuting",
            "Menjaga kondisi lokasi selama produksi",
          ],
        },
        {
          title: "Logistics",
          items: [
            "Pengelolaan konsumsi crew dan talent",
            "Pengaturan kebutuhan operasional produksi",
            "Pengelolaan anggaran logistik",
            "Negosiasi dengan vendor dan penyedia catering",
          ],
        },
      ],
    },
    {
      title: "Event & Stage",
      roles: "Art & Stage Decoration · Hospitality",
      description:
        "Menyiapkan backdrop, photo booth, dan area panggung festival, berkoordinasi dengan vendor teknis, serta mengurus tamu undangan.",
      detailGroups: [
        {
          items: [
            "Dekorasi panggung, backdrop, dan photo booth",
            "Koordinasi vendor dekorasi, sound, LED, dan lighting",
            "Hospitality tamu undangan dan pemenang nominasi",
            "Kebutuhan operasional festival",
          ],
        },
      ],
    },
  ],

  filters: [
    { id: "semua", label: "Semua Film" },
    { id: "art", label: "Art Department" },
    { id: "location", label: "Lokasi" },
    { id: "logistics", label: "Logistik" },
    { id: "commissioned", label: "Proyek Pesanan" },
  ],

  films: [
    {
      id: "daan-mogot",
      scene: "Scene 01",
      setting: "Hutan karet · 1946",
      title: "Daan Mogot (Tragedi Senja di Lengkong)",
      year: 2026,
      role: "Art Director · Location Manager · Extras",
      categories: ["art", "location", "commissioned"],
      productionHouse: "Kremov Pictures",
      commissionedBy: "Balai Pelestarian Kebudayaan Banten",
      image: "assets/img/daan-mogot/daan-mogot-01.jpg",
      gallery: [
        { src: "assets/img/daan-mogot/daan-mogot-01.jpg", caption: "Adegan pertempuran di hutan karet, pasukan membawa bendera merah putih" },
        { src: "assets/img/daan-mogot/daan-mogot-02.jpg", caption: "TB sebagai extras tentara Jepang (kiri) dalam adegan di dalam ruangan" },
        { src: "assets/img/daan-mogot/daan-mogot-03.jpg", caption: "Extras tentara Jepang dengan replika senapan Arisaka di depan bendera Jepang" },
        { src: "assets/img/daan-mogot/daan-mogot-04.jpg", caption: "Di balik layar: persiapan properti dan dokumen adegan di set dalam ruangan" },
        { src: "assets/img/daan-mogot/daan-mogot-05.jpg", caption: "Di balik layar: pengambilan gambar adegan hutan karet dengan asap" },
        { src: "assets/img/daan-mogot/daan-mogot-06.jpg", caption: "Adegan setelah pertempuran di hutan karet saat senja" },
      ],
      synopsis:
        "Film pendek berlatar sejarah tahun 1946 yang membutuhkan pendekatan artistik untuk membangun representasi visual periode tersebut, khususnya suasana peperangan di kawasan hutan karet.",
      shortSynopsis: "Film sejarah berlatar 1946: suasana peperangan di hutan karet dibangun lewat riset historis dan properti periode.",
      contributions: [
        "Riset historis untuk kebutuhan visual periode 1946",
        "Pencarian dan persiapan properti: perlengkapan militer dan pendukung peperangan, perabot, benda antik, dan material dekorasi",
        "Tiga properti khusus dipesan melalui pengrajin: satu replika pistol Nambu untuk karakter Daan Mogot dan dua replika senapan Arisaka Type 38 — replika film, bukan senjata operasional",
        "Pengembangan konsep visual lokasi, penataan, dan dekorasi set",
        "Koordinasi dengan anggota crew untuk kebutuhan artistik selama persiapan dan produksi",
        "Penyesuaian kebutuhan properti dengan perlengkapan yang tersedia karena keterbatasan anggaran, tanpa mengklaim akurasi historis penuh",
        "Pencarian dan survei lokasi alternatif, pengurusan surat perizinan, serta koordinasi penggunaan lokasi syuting",
        "Juga tampil di depan kamera sebagai extras tentara Jepang",
      ],
      trailerUrl: "https://youtu.be/zPPSEaPz3YY",
      watchUrl: "https://youtu.be/nsTN2K7KCRY",
      watchLabel: "Tonton Filmnya",
    },
    {
      id: "leuit-sang-alang",
      scene: "Scene 02",
      setting: "Kasepuhan Banten Kidul",
      title: "Leuit Sang Alang",
      year: 2023,
      role: "Art Department · Hand Props",
      categories: ["art"],
      productionHouse: "Kremov Pictures",
      commissionedBy: null,
      image: "assets/img/leuit-sang-alang/leuit-sang-alang-01.jpg",
      gallery: [
        { src: "assets/img/leuit-sang-alang/leuit-sang-alang-01.jpg", caption: "Prosesi penari dan warga adat di depan leuit dan rumah adat Kasepuhan" },
        { src: "assets/img/leuit-sang-alang/leuit-sang-alang-02.jpg", caption: "Di balik layar: set interior rumah bilik dengan penataan lighting malam" },
        { src: "assets/img/leuit-sang-alang/leuit-sang-alang-03.jpg", caption: "Pengambilan gambar pemain gamelan dengan pencahayaan ungu" },
        { src: "assets/img/leuit-sang-alang/leuit-sang-alang-04.jpg", caption: "Di balik layar: kru berlindung di bawah payung saat adegan hujan malam" },
        { src: "assets/img/leuit-sang-alang/leuit-sang-alang-05.jpg", caption: "Di balik layar: persiapan pengambilan gambar di lapangan dekat bangunan adat" },
        { src: "assets/img/leuit-sang-alang/leuit-sang-alang-06.jpg", caption: "Foto bersama kru dan pemain setelah produksi" },
      ],
      synopsis:
        "Film pendek berlatar wilayah Kasepuhan Banten Kidul, termasuk Kasepuhan Ciptamulya. Ceritanya mengangkat budaya dan tradisi masyarakat Sunda di Banten Selatan melalui kisah Nadin yang melanggar aturan adat pada sebuah leuit — lumbung padi tradisional yang disakralkan — kemudian bertemu Alang.",
      shortSynopsis: "Nadin melanggar aturan adat pada leuit sakral di Kasepuhan Banten Kidul, lalu bertemu Alang.",
      contributions: [
        "Persiapan dan penanganan hand props untuk pemain maupun figuran: gelang, kalung, golok, peralatan pertanian, dan perlengkapan pendukung lainnya",
        "Dekorasi lokasi dan kebutuhan artistik",
        "Mendampingi Assistant Director menjaga continuity hand props agar penggunaan dan penempatan properti konsisten dengan adegan dan naskah",
      ],
      trailerUrl: "https://youtu.be/Y0XM5zvdgOQ",
      watchUrl: "",
      watchLabel: "",
    },
    {
      id: "rumi",
      scene: "Scene 03",
      setting: "Pesantren · Banten Lama",
      title: "Rumi",
      year: 2022,
      role: "Logistics · Location Manager",
      categories: ["logistics", "location"],
      productionHouse: "Kremov Pictures",
      commissionedBy: null,
      image: "assets/img/rumi/rumi-01.jpg",
      gallery: [
        { src: "assets/img/rumi/rumi-01.jpg", caption: "Di balik layar: set interior kaligrafi dengan rel dolly dan monitor produksi" },
        { src: "assets/img/rumi/rumi-02.jpg", caption: "Di balik layar: pengambilan gambar adegan luar di halaman pesantren" },
        { src: "assets/img/rumi/rumi-03.jpg", caption: "Di balik layar: persiapan pemain dan clapper sebelum pengambilan gambar" },
        { src: "assets/img/rumi/rumi-04.jpg", caption: "Di balik layar: kru menyiapkan pengambilan gambar di area pasar" },
        { src: "assets/img/rumi/rumi-05.jpg", caption: "Foto bersama kru dan pemain produksi Rumi" },
      ],
      synopsis:
        "Film pendek berlatar kehidupan pesantren. Rumi adalah santri cerdas dan kreatif yang kerap mendapat hukuman karena melanggar aturan. Kekagumannya terhadap kelompok penari sufi yang dilihat di Menara Banten setelah perjalanan ziarah mengubah arah hidupnya dan melahirkan gagasan yang membawanya menuju Festival Kaligrafi ASEAN di Istanbul.",
      shortSynopsis: "Santri cerdas yang terinspirasi penari sufi di Menara Banten, hingga gagasannya menuju Festival Kaligrafi ASEAN di Istanbul.",
      contributions: [
        "Logistik konsumsi crew dan talent: makanan, camilan, kopi, minuman, dan es",
        "Pengelolaan anggaran logistik agar mencukupi sampai akhir syuting",
        "Negosiasi harga dengan penyedia catering",
        "Persiapan kebutuhan operasional seperti spidol, pulpen, dan kertas",
        "Pencarian lokasi makam dan jalan untuk adegan kejar-kejaran, bersama rekan",
        "Koordinasi izin penutupan jalan sementara, serta koordinasi dengan tim lain agar lokasi tetap kondusif",
        "Menghadapi tantangan utama di lapangan: keramaian kawasan ziarah Banten Lama dan komunikasi dengan pengguna jalan saat penutupan sementara",
      ],
      trailerUrl: "https://youtu.be/SD1vm-rRxbQ",
      btsUrls: [
        { label: "Video BTS 1", url: "https://youtu.be/lX5bVAiuwSc" },
        { label: "Video BTS 2", url: "https://youtu.be/KYnT0qloU3c" },
      ],
      watchUrl: "",
      watchLabel: "",
    },
    {
      id: "istana-untuk-bunda",
      scene: "Scene 04",
      setting: "Keraton Kaibon · Banten",
      title: "Istana Untuk Bunda",
      year: 2022,
      role: "Art Director · Logistics",
      categories: ["art", "logistics", "commissioned"],
      productionHouse: "Kremov Pictures",
      commissionedBy: "Balai Pelestarian Kebudayaan Banten",
      image: "assets/img/istana-untuk-bunda/istana-untuk-bunda-01.jpg",
      synopsis:
        "Film pendek berlatar masa kini dengan lingkungan visual yang beragam, mulai dari kamar, ruang tamu, sekolah, jalanan, hingga kawasan bersejarah Keraton Kaibon, Banten.",
      shortSynopsis: "Lingkungan visual beragam dari kamar hingga Keraton Kaibon, dengan miniatur kardus Menara Banten dan Keraton Kaibon.",
      contributions: [
        "Pengembangan konsep properti dan pemilihan hand props",
        "Penataan dan dekorasi seluruh lokasi syuting",
        "Pembuatan properti tiga dimensi berbahan kardus bersama tim: miniatur Menara Banten dan Keraton Kaibon",
        "Pengelolaan konsumsi crew selama produksi pada bulan Ramadan, termasuk persiapan sahur dan berbuka puasa",
        "Penyediaan perlengkapan pendukung dan kebutuhan operasional lain",
      ],
      teaserUrl: "https://youtu.be/M3ouqg_hrPQ",
      watchUrl: "https://youtu.be/66oqDSnu85U",
      watchLabel: "",
    },
    {
      id: "jalan-menuju-kemuliaan",
      scene: "Scene 05",
      setting: "Pondok pesantren",
      title: "Jalan Menuju Kemuliaan",
      year: 2022,
      role: "Assistant Art Director",
      categories: ["art", "commissioned"],
      productionHouse: "Kremov Pictures",
      commissionedBy: "Pesantren Manahijussadat",
      image: "assets/img/jalan-menuju-kemuliaan/jalan-menuju-kemuliaan-01.jpg",
      synopsis:
        "Film pendek mengenai kehidupan santri di lingkungan pondok pesantren: perjalanan, kedisiplinan, persahabatan, ujian, serta hubungan emosional antara anak dan orang tua. Rentang waktu ceritanya bergerak dari era 1990-an hingga masa sekarang.",
      shortSynopsis: "Kehidupan santri dari era 1990-an hingga kini: kedisiplinan, persahabatan, dan hubungan anak–orang tua.",
      contributions: [
        "Pengembangan konsep visual bersama Art Director",
        "Riset referensi dan properti",
        "Pencarian serta pembuatan properti dan penanganan hand props",
        "Penataan dan dekorasi lokasi syuting, dikerjakan bersama Art Director dan dua anggota tim lainnya",
      ],
      trailerUrl: "https://youtu.be/UzGrYy6_0iM",
      watchUrl: "https://youtu.be/eW3LufOOnp4",
      watchLabel: "",
    },
    {
      id: "elena",
      scene: "Scene 06",
      setting: "Rumah tinggal",
      title: "Elena",
      year: 2021,
      role: "Art Department · Location Manager",
      categories: ["art", "location"],
      productionHouse: "Kremov Pictures",
      commissionedBy: null,
      image: "assets/img/elena/elena-01.jpg",
      gallery: [
        { src: "assets/img/elena/elena-01.jpg", caption: "Di balik layar: pengambilan gambar adegan pesta malam dengan lampu warna-warni" },
        { src: "assets/img/elena/elena-02.jpg", caption: "Di balik layar: kru memasang struktur scaffolding di teras rumah lokasi syuting" },
      ],
      synopsis:
        "Film pendek drama psikologis mengenai seorang remaja berusia 17 tahun yang menghadapi tekanan keluarga, kehilangan sosok ayah, dan pergulatan emosional dalam menemukan jati dirinya.",
      shortSynopsis: "Drama psikologis remaja 17 tahun di tengah tekanan keluarga dan kehilangan sosok ayah.",
      contributions: [
        "Pembuatan properti bersama tim, penataan dekorasi, dan persiapan kebutuhan visual",
        "Pembuatan sangkar burung berukuran besar yang dapat dimasuki satu orang",
        "Pencarian rumah tinggal berkarakter hunian menengah atas sesuai arahan naskah dan sutradara",
        "Pencarian lokasi alternatif pada masa pandemi COVID-19 hingga mendapatkan rumah contoh di kawasan perumahan, setelah lokasi awal memiliki persyaratan tes harian yang sulit dipenuhi",
        "Perizinan lokasi dan menjaga kondisi lokasi selama syuting",
      ],
      teaserUrl: "https://youtu.be/rx6TovhZnY4",
      btsUrls: [
        { label: "Video BTS", url: "https://youtu.be/xQKg4wMYTY4" },
      ],
      watchUrl: "",
      watchLabel: "",
    },
  ],

  timeline: [
    {
      year: "2021",
      title: "Elena · Festival Film Banten",
      description:
        "Art Department dan Location Manager pada film Elena, serta keterlibatan pertama dalam penyelenggaraan Festival Film Banten.",
    },
    {
      year: "2022",
      title: "Rumi · Istana Untuk Bunda · Jalan Menuju Kemuliaan",
      description:
        "Tiga produksi dalam satu tahun dengan peran bergantian: logistik, lokasi, art director, dan assistant art director. Keterlibatan kedua saya di Festival Film Banten.",
    },
    {
      year: "2023",
      title: "Leuit Sang Alang · Festival Film Banten",
      description:
        "Art Department dan hand props untuk cerita berlatar Kasepuhan Banten Kidul. Keterlibatan ketiga saya di Festival Film Banten.",
    },
    {
      year: "2025",
      title: "Festival Film Banten",
      description:
        "Keterlibatan keempat saya di Festival Film Banten, terutama di bidang art & stage decoration.",
    },
    {
      year: "2026",
      title: "Daan Mogot · Festival Film Banten",
      description:
        "Art Director dan Location Manager untuk film sejarah berlatar 1946. Keterlibatan kelima saya di Festival Film Banten.",
    },
  ],

  festival: {
    title: "Festival Film Banten",
    organizer: "Kremov Pictures",
    editions: [2021, 2022, 2023, 2025, 2026],
    intro:
      "Terlibat dalam lima edisi Festival Film Banten sebagai bagian dari tim pelaksana Kremov Pictures. Tugas berbeda pada setiap tahun, dengan pengalaman yang paling sering berada di bidang Art & Stage Decoration serta pengalaman tambahan di Hospitality.",
    areas: [
      {
        title: "Art & Stage Decoration",
        items: [
          "Membuat atau menyiapkan backdrop dan photo booth",
          "Riset lokasi, survei, pengukuran, dan persiapan area acara",
          "Koordinasi dengan vendor dekorasi panggung, sound, LED, lighting, dan vendor pendukung lainnya",
          "Memastikan properti dan elemen dekorasi aman digunakan selama acara",
          "Menjaga kondisi panggung agar tetap kondusif selama kegiatan",
        ],
      },
      {
        title: "Hospitality",
        items: [
          "Membuat denah tempat duduk untuk tamu undangan dan pemenang nominasi",
          "Mendata tamu undangan dan mengelola daftar kehadiran",
          "Mengantarkan surat undangan kepada pihak terkait",
        ],
      },
    ],
  },

  process: [
    {
      step: "01",
      title: "Riset & Persiapan",
      description:
        "Membaca naskah dan kebutuhan adegan, riset referensi visual, lalu menyusun daftar properti, lokasi, dan kebutuhan produksi.",
    },
    {
      step: "02",
      title: "Properti & Penataan Set",
      description:
        "Mencari, membuat, dan menyiapkan properti bersama tim, kemudian menata set dan dekorasi lokasi sesuai konsep visual.",
    },
    {
      step: "03",
      title: "Lokasi & Logistik",
      description:
        "Survei dan perizinan lokasi, pengaturan konsumsi, anggaran, dan kebutuhan operasional agar hari produksi berjalan lancar.",
    },
    {
      step: "04",
      title: "Hari Produksi & Event",
      description:
        "Menjaga continuity properti, kondisi lokasi dan panggung, serta berkoordinasi dengan departemen lain selama kegiatan berlangsung.",
    },
  ],
};
