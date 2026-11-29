/* ----- LANGUAGE TOGGLE (EN / ID) -----
   Text lives in index.html with data-i18n="key" (or data-i18n-ph for
   placeholders). This file swaps it, remembers the choice in localStorage,
   and keeps <html lang>, <title>, meta description, and the typing effect
   in sync. English stays the source of truth in the markup. */

const I18N_DICT = {
  en: {
    "meta.title": "Gading Ilhams | Full Stack Developer",
    "meta.description": "Portfolio Gading Ilhams — Full Stack Developer, lulusan D4 Universitas Harkat Negeri.",

    "nav.home": "Home",
    "nav.about": "About",
    "nav.services": "Services",
    "nav.projects": "Projects",
    "nav.contact": "Contact",

    "cta.cv": "Download CV",
    "cta.hire": "Hire Me",

    "hero.eyebrow": "hello, world",
    "hero.greeting": "Hi, I'm",
    "hero.role": "I'm a",
    "hero.desc": "Full stack developer who builds applications end-to-end — mobile with Flutter, backend with Laravel & Flask, and data in MySQL and MongoDB.",
    "hero.scroll": "Scroll Down",

    "about.eyebrow": "about",
    "about.title": "About Me",
    "about.heading": "Full stack developer",
    "about.body": "A graduate of D4 Universitas Harkat Negeri focused on becoming a full stack developer. I build applications from frontend to backend — mobile apps with Flutter (Dart), backend APIs and services with Laravel and Flask, and data management in MySQL and MongoDB.",
    "about.fact": "D4 · Universitas Harkat Negeri",

    "services.eyebrow": "services",
    "services.title": "What I can do for you",
    "services.sub": "From idea to launch — I take care of the whole build.",
    "services.mobile.title": "Mobile Apps",
    "services.mobile.desc": "Android & iOS apps with native quality, built with Flutter (Dart).",
    "services.web.title": "Web Development",
    "services.web.desc": "Fast, modern websites and web apps with Laravel and clean frontend code.",
    "services.api.title": "API & Backend",
    "services.api.desc": "Reliable REST APIs and backend services with Laravel and Flask.",
    "services.data.title": "Data & Database",
    "services.data.desc": "Data modeling, queries, and management in MySQL and MongoDB.",

    "process.eyebrow": "how i work",
    "process.title": "A simple, transparent process",
    "process.discover.title": "Discover",
    "process.discover.desc": "I listen to your goal, then map requirements, timeline, and scope.",
    "process.design.title": "Design",
    "process.design.desc": "Wireframes and UI direction agreed before a single line of code.",
    "process.develop.title": "Develop",
    "process.develop.desc": "Clean, maintainable code — mobile, backend, and database.",
    "process.deliver.title": "Deliver",
    "process.deliver.desc": "Testing, deployment, and handover with documentation.",

    "projects.eyebrow": "projects",
    "projects.title": "Projects",
    "featured.eyebrow": "featured project",
    "featured.title": "Ruang Kosong — Coffee ERP & POS",
    "featured.desc": "An ERP and point-of-sale system for a coffee shop: one login for four roles (Owner, Manager, Cashier, Barista), cashier POS with shifts, ingredient stock, purchasing, and double-entry accounting — every menu follows the role of the signed-in account.",

    "shot.login.name": "Login",
    "shot.login.desc": "— A single sign-in for all four roles. After login the menu adapts to the account's role, so cashiers never see accounting screens and owners see everything.",
    "shot.dashboard.name": "Owner / Manager Dashboard",
    "shot.dashboard.desc": "— Today's and this month's sales and profit, break-even and payback estimates, sales-vs-target chart, and payment mix (QRIS, cash, debit).",
    "shot.pos.name": "POS Cashier",
    "shot.pos.desc": "— Category search, cost (HPP) per item, cart with discounts, and QRIS / cash / debit / split payments. Shift open and close is enforced before selling.",
    "shot.stock.name": "Stock Card",
    "shot.stock.desc": "— Ingredient-level stock book: every movement, running balance, and low-stock / out-of-stock flags per item.",
    "shot.journal.name": "General Journal",
    "shot.journal.desc": "— Double-entry journal with date-range filter, search, and an account balance summary for the period.",
    "shot.report.name": "Monthly Report",
    "shot.report.desc": "— Sales, HPP, and expenses for the month with profit charts, a daily recap table, and CSV / Excel export.",
    "shot.dashMobile.name": "Dashboard · mobile",
    "shot.dashMobile.desc": "— KPI cards stack vertically so the owner can check sales from a phone.",
    "shot.posMobile.name": "POS · mobile",
    "shot.posMobile.desc": "— The menu grid adapts to narrow screens for selling without a laptop.",
    "shot.cartMobile.name": "Cart · mobile",
    "shot.cartMobile.desc": "— Order summary, discount, and checkout stay reachable one-handed.",

    "project.eye.title": "Eye Health Detection",
    "project.eye.desc": "A Flutter mobile app with a Flask backend for early eye health detection through image processing.",
    "project.quran.title": "Quran Tajwid Detection",
    "project.quran.desc": "A Flutter app that detects tajwid rules in Quran recitation through audio processing.",
    "project.more.title": "More on GitHub",
    "project.more.desc": "Browse the repositories and other projects I'm currently working on.",

    "contact.eyebrow": "contact",
    "contact.title": "Get in touch",
    "contact.sub": "Have a project in mind? Let's build something together.",
    "contact.find": "Find Me",
    "form.name": "Name",
    "form.email": "Email",
    "form.message": "Message",
    "form.send": "Send",

    "footer.copy": "Copyright",
    "footer.rights": "— All rights reserved",

    typed: ["Full Stack Developer", "Flutter Developer", "Backend Developer"]
  },

  id: {
    "meta.title": "Gading Ilhams | Pengembang Full Stack",
    "meta.description": "Portofolio Gading Ilhams — Full Stack Developer, lulusan D4 Universitas Harkat Negeri.",

    "nav.home": "Beranda",
    "nav.about": "Tentang",
    "nav.services": "Layanan",
    "nav.projects": "Proyek",
    "nav.contact": "Kontak",

    "cta.cv": "Unduh CV",
    "cta.hire": "Rekrut Saya",

    "hero.eyebrow": "halo, dunia",
    "hero.greeting": "Hai, saya",
    "hero.role": "Saya seorang",
    "hero.desc": "Pengembang full stack yang membangun aplikasi dari ujung ke ujung — mobile dengan Flutter, backend dengan Laravel & Flask, dan data di MySQL dan MongoDB.",
    "hero.scroll": "Gulir ke Bawah",

    "about.eyebrow": "tentang",
    "about.title": "Tentang Saya",
    "about.heading": "Pengembang full stack",
    "about.body": "Lulusan D4 Universitas Harkat Negeri yang fokus menjadi pengembang full stack. Saya membangun aplikasi dari frontend ke backend — aplikasi mobile dengan Flutter (Dart), API dan layanan backend dengan Laravel dan Flask, serta pengelolaan data di MySQL dan MongoDB.",
    "about.fact": "D4 · Universitas Harkat Negeri",

    "services.eyebrow": "layanan",
    "services.title": "Apa yang bisa saya lakukan untuk Anda",
    "services.sub": "Dari ide hingga peluncuran — saya tangani seluruh proses pembangunan.",
    "services.mobile.title": "Aplikasi Mobile",
    "services.mobile.desc": "Aplikasi Android & iOS berkualitas native, dibangun dengan Flutter (Dart).",
    "services.web.title": "Pengembangan Web",
    "services.web.desc": "Situs dan web app cepat serta modern dengan Laravel dan kode frontend yang bersih.",
    "services.api.title": "API & Backend",
    "services.api.desc": "API REST dan layanan backend yang andal dengan Laravel dan Flask.",
    "services.data.title": "Data & Basis Data",
    "services.data.desc": "Pemodelan data, query, dan pengelolaan di MySQL dan MongoDB.",

    "process.eyebrow": "cara saya bekerja",
    "process.title": "Proses yang sederhana dan transparan",
    "process.discover.title": "Temukan",
    "process.discover.desc": "Saya mendengar tujuan Anda, lalu memetakan kebutuhan, jadwal, dan lingkup pekerjaan.",
    "process.design.title": "Desain",
    "process.design.desc": "Wireframe dan arah UI disepakati sebelum satu baris kode ditulis.",
    "process.develop.title": "Kembangkan",
    "process.develop.desc": "Kode yang bersih dan mudah dirawat — mobile, backend, dan basis data.",
    "process.deliver.title": "Serahkan",
    "process.deliver.desc": "Pengujian, deployment, dan serah terima disertai dokumentasi.",

    "projects.eyebrow": "proyek",
    "projects.title": "Proyek",
    "featured.eyebrow": "proyek unggulan",
    "featured.title": "Ruang Kosong — ERP & POS Kopi",
    "featured.desc": "Sistem ERP dan point-of-sale untuk kedai kopi: satu login untuk empat peran (Pemilik, Manajer, Kasir, Barista), POS kasir dengan shift, stok bahan, pembelian, dan akuntansi double-entry — setiap menu menyesuaikan peran akun yang masuk.",

    "shot.login.name": "Login",
    "shot.login.desc": "— Satu login untuk semua empat peran. Setelah masuk, menu menyesuaikan peran akun, sehingga kasir tidak pernah melihat layar akuntansi dan pemilik melihat semuanya.",
    "shot.dashboard.name": "Dashboard Pemilik / Manajer",
    "shot.dashboard.desc": "— Penjualan dan laba hari ini serta bulan ini, estimasi break-even dan payback, grafik penjualan vs target, dan komposisi pembayaran (QRIS, tunai, debit).",
    "shot.pos.name": "Kasir POS",
    "shot.pos.desc": "— Pencarian kategori, biaya (HPP) per item, keranjang dengan diskon, serta pembayaran QRIS / tunai / debit / split. Buka dan tutup shift wajib sebelum berjualan.",
    "shot.stock.name": "Kartu Stok",
    "shot.stock.desc": "— Buku stok setingkat bahan: setiap pergerakan, saldo berjalan, dan penanda stok menipis / habis per item.",
    "shot.journal.name": "Jurnal Umum",
    "shot.journal.desc": "— Jurnal double-entry dengan filter rentang tanggal, pencarian, dan ringkasan saldo akun untuk periode tersebut.",
    "shot.report.name": "Laporan Bulanan",
    "shot.report.desc": "— Penjualan, HPP, dan biaya bulan ini dengan grafik laba, tabel rekap harian, dan ekspor CSV / Excel.",
    "shot.dashMobile.name": "Dashboard · seluler",
    "shot.dashMobile.desc": "— Kartu KPI ditumpuk vertikal agar pemilik bisa memeriksa penjualan dari ponsel.",
    "shot.posMobile.name": "POS · seluler",
    "shot.posMobile.desc": "— Grid menu menyesuaikan layar sempit untuk berjualan tanpa laptop.",
    "shot.cartMobile.name": "Keranjang · seluler",
    "shot.cartMobile.desc": "— Ringkasan pesanan, diskon, dan checkout tetap mudah dijangkau dengan satu tangan.",

    "project.eye.title": "Deteksi Kesehatan Mata",
    "project.eye.desc": "Aplikasi mobile Flutter dengan backend Flask untuk deteksi dini kesehatan mata melalui pemrosesan gambar.",
    "project.quran.title": "Deteksi Tajwid Quran",
    "project.quran.desc": "Aplikasi Flutter yang mendeteksi aturan tajwid dalam bacaan Al-Quran melalui pemrosesan audio.",
    "project.more.title": "Lainnya di GitHub",
    "project.more.desc": "Jelajahi repository dan proyek lain yang sedang saya kerjakan.",

    "contact.eyebrow": "kontak",
    "contact.title": "Hubungi Saya",
    "contact.sub": "Punya ide proyek? Mari bangun sesuatu bersama.",
    "contact.find": "Temukan Saya",
    "form.name": "Nama",
    "form.email": "Email",
    "form.message": "Pesan",
    "form.send": "Kirim",

    "footer.copy": "Hak Cipta",
    "footer.rights": "— Semua hak dilindungi",

    typed: ["Pengembang Full Stack", "Pengembang Flutter", "Pengembang Backend"]
  }
};

(function () {
  const STORAGE_KEY = "lang";
  const langButtons = document.querySelectorAll(".lang-btn");

  function restartTyping(strings) {
    if (typeof Typed === "undefined") return;
    try {
      if (window.typedInstance) {
        window.typedInstance.destroy();
        window.typedInstance = null;
      }
      window.typedInstance = new Typed(".typedText", {
        strings: strings,
        loop: true,
        typeSpeed: 90,
        backSpeed: 50,
        backDelay: 1800
      });
    } catch (e) {
      /* typed.js not loaded — hero keeps static text */
    }
  }

  function applyLanguage(lang) {
    const dict = I18N_DICT[lang] || I18N_DICT.en;

    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const value = dict[el.getAttribute("data-i18n")];
      if (value === undefined) return;
      if (el.tagName === "META") {
        el.setAttribute("content", value);
      } else {
        el.textContent = value;
      }
    });

    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      const value = dict[el.getAttribute("data-i18n-ph")];
      if (value !== undefined) el.setAttribute("placeholder", value);
    });

    langButtons.forEach(function (btn) {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    restartTyping(dict.typed);
  }

  function setLanguage(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* private mode — choice just won't persist */
    }
    applyLanguage(lang);
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLanguage(btn.getAttribute("data-lang"));
    });
  });

  /* Pick starting language: saved choice, else browser preference, else English. */
  let initial = "en";
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "id") {
      initial = saved;
    } else if ((navigator.language || "").toLowerCase().indexOf("id") === 0) {
      initial = "id";
    }
  } catch (e) {
    /* storage unavailable — fall through to English */
  }

  applyLanguage(initial);
})();
