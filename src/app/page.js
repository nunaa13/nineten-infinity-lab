"use client";

import { useState } from "react";
import AboutAndTeam from "@/components/AboutAndTeam";

const CONTENT = {
  en: {
    nav: {
      overview: "Overview",
      products: "Products",
      scopes: "Collaboration",
      about: "About & Team",
      contact: "Contact",
      cta: "Consult via WhatsApp",
    },
    hero: {
      badge: "EST. 13 FEB 2025 • INDEPENDENT SOFTWARE ENGINEERING STUDIO",
      titleStart: "Accelerating Digital Transformation",
      titleAccent: "Without Limits.",
      desc: "NineTen Infinity Lab designs and engineers reliable software systems to eliminate manual workflows, structure operational data, and accelerate institutional efficiency.",
      primaryCta: "Explore Products",
      secondaryCta: "Schedule Consultation",
      metrics: [
        { label: "FOCUS", value: "Web, Mobile & Custom Systems" },
        { label: "DEPLOYMENT", value: "Production-Ready Architecture" },
        { label: "BASE", value: "Indonesia (Hybrid)" },
      ],
    },
    productsSection: {
      label: "PRODUCTS & TRACK RECORD",
      title: "Ready-to-Deploy Digital Products",
      subtitle:
        "Beyond concepts, we build tested software products ready to be adapted to your clinic, organization, or business workflow.",
      featuresLabel: "Key Capabilities",
      demoCta: "Request Product Demo",
      items: [
        {
          name: "Clinic Reservation & Electronic Medical Record System",
          category: "HealthTech / Web System",
          clientRef: "Implementation: Klinik Pratama Amanah",
          status: "Ready to Deploy",
          desc: "An integrated clinic operations platform combining self-service patient registration, polyclinic queue management, and structured electronic medical records (EMR) to reduce wait times and manual entry errors.",
          features: [
            "Integrated Patient Reservation & Scheduling",
            "Structured Electronic Medical Records (EMR)",
            "Real-time Queue & Visit History Management",
            "Operational & Administrative Clinic Reports",
          ],
        },
        {
          name: "TBcarekids",
          category: "HealthTech / Mobile & Web App",
          clientRef: "Focus: Pediatric TB Monitoring & Education",
          status: "Ready to Deploy",
          desc: "A dedicated health companion app helping parents and medical staff track medication adherence, routine checkup schedules, and verified pediatric Tuberculosis (TB) care education.",
          features: [
            "Medication & Routine Checkup Reminders",
            "Child Health & Symptom Progress Tracking",
            "Verified TB Information & Education Hub",
            "Monitoring Dashboard for Health Workers",
          ],
        },
      ],
    },
    scopesSection: {
      label: "COLLABORATION SCOPES",
      title: "Structured Engineering for Real Operations",
      subtitle:
        "Tailored collaboration models from initial system blueprinting to production deployment and long-term maintenance.",
      items: [
        {
          code: "01",
          title: "Custom Information Systems",
          desc: "End-to-end internal management systems (clinics, SMEs, inventory, finance, and reservations) tailored to your exact operational workflow.",
        },
        {
          code: "02",
          title: "Web & Mobile App Development",
          desc: "Responsive, secure, and maintainable web and Android applications engineered for daily reliability and smooth user adoption.",
        },
        {
          code: "03",
          title: "System Analysis & UI/UX Blueprint",
          desc: "Business process mapping, functional requirement specification, and interactive interface prototyping before entering production code.",
        },
      ],
    },
    clientsSection: {
      label: "TRUSTED BY OUR CLIENTS",
      title: "Partners & Institutional Implementations",
      subtitle:
        "Collaborating with healthcare facilities, independent digital initiatives, and growing organizations.",
      items: [
        {
          name: "Klinik Pratama Amanah",
          type: "Healthcare Partner",
          note: "Clinic Reservation & EMR Implementation",
        },
        {
          name: "TBcarekids Initiative",
          type: "HealthTech Platform",
          note: "Pediatric TB Monitoring & Education",
        },
        {
          name: "Healthcare & SME Partners",
          type: "Custom Digitalization",
          note: "Operational & Workflow Automation",
        },
      ],
    },
    footer: {
      headline: "Ready to Digitalize Your Operations?",
      subtext:
        "Discuss your custom web application, information system, or product demo directly with the NineTen Infinity Lab team.",
      channelsTitle: "Direct Channels",
      emailLabel: "Email",
      whatsappLabel: "WhatsApp",
      navTitle: "Navigation",
      locationTitle: "Studio Location",
      locationText: "Indonesia (Hybrid)",
      studioTag: "Independent Software Engineering Studio",
      copyright: "© 2025 2026 NineTen Infinity Lab. All rights reserved.",
    },
  },
  id: {
    nav: {
      overview: "Ringkasan",
      products: "Produk",
      scopes: "Ruang Lingkup",
      about: "Tentang & Tim",
      contact: "Kontak",
      cta: "Konsultasi WhatsApp",
    },
    hero: {
      badge: "EST. 13 FEB 2025 • STUDIO REKAYASA PERANGKAT LUNAK INDEPENDEN",
      titleStart: "Mempercepat Transformasi Digital",
      titleAccent: "Tanpa Batas.",
      desc: "NineTen Infinity Lab merancang dan membangun sistem perangkat lunak yang andal untuk memangkas pekerjaan manual, merapikan data operasional, dan meningkatkan efisiensi institusi Anda.",
      primaryCta: "Lihat Produk",
      secondaryCta: "Jadwalkan Konsultasi",
      metrics: [
        { label: "FOKUS", value: "Web, Mobile & Sistem Kustom" },
        { label: "IMPLEMENTASI", value: "Arsitektur Siap Produksi" },
        { label: "BASIS", value: "Indonesia (Hybrid)" },
      ],
    },
    productsSection: {
      label: "PRODUK & REKAM JEJAK",
      title: "Produk Digital Siap Terap",
      subtitle:
        "Bukan sekadar konsep, kami membangun produk perangkat lunak teruji yang siap diadaptasi untuk kebutuhan klinik, organisasi, maupun bisnis Anda.",
      featuresLabel: "Kapabilitas Utama",
      demoCta: "Jadwalkan Demo Produk",
      items: [
        {
          name: "Sistem Reservasi & Rekam Medis Klinik",
          category: "HealthTech / Web System",
          clientRef: "Implementasi: Klinik Pratama Amanah",
          status: "Siap Terap",
          desc: "Solusi digitalisasi operasional klinik yang mengintegrasikan pendaftaran pasien mandiri, manajemen antrean poliklinik, hingga pengarsipan rekam medis elektronik (RME) untuk memangkas waktu tunggu dan kesalahan pencatatan manual.",
          features: [
            "Reservasi & Penjadwalan Pasien Terintegrasi",
            "Rekam Medis Elektronik (RME) Terstruktur",
            "Manajemen Antrean & Riwayat Kunjungan Real-time",
            "Laporan Operasional & Administrasi Klinik",
          ],
        },
        {
          name: "TBcarekids",
          category: "HealthTech / Mobile & Web App",
          clientRef: "Fokus: Pemantauan & Edukasi Kesehatan Anak",
          status: "Siap Terap",
          desc: "Aplikasi pendampingan kesehatan yang dirancang khusus untuk membantu orang tua dan tenaga medis memantau kepatuhan pengobatan, jadwal kontrol, serta edukasi penanganan Tuberkulosis (TB) pada anak secara terarah.",
          features: [
            "Pengingat Jadwal Minum Obat & Kontrol Rutin",
            "Pemantauan Perkembangan Kesehatan & Gejala Anak",
            "Pusat Informasi & Edukasi TB Tervalidasi",
            "Dashboard Monitoring untuk Pendamping / Tenaga Kesehatan",
          ],
        },
      ],
    },
    scopesSection: {
      label: "COLLABORATION SCOPES",
      title: "Rekayasa Terstruktur untuk Operasional Nyata",
      subtitle:
        "Skema kolaborasi terarah mulai dari pemetaan alur sistem hingga implementasi produksi dan pemeliharaan jangka panjang.",
      items: [
        {
          code: "01",
          title: "Custom Information Systems",
          desc: "Perancangan dan pengembangan sistem manajemen internal (klinik, UMKM, inventaris, keuangan, dan reservasi) yang disesuaikan dengan alur kerja unik bisnis Anda.",
        },
        {
          code: "02",
          title: "Web & Mobile App Development",
          desc: "Pembangunan aplikasi berbasis web maupun mobile (Android) yang responsif, aman, dan mudah digunakan oleh pengguna akhir.",
        },
        {
          code: "03",
          title: "System Analysis & UI/UX Blueprint",
          desc: "Pemetaan alur proses bisnis, analisis kebutuhan fungsional, serta pembuatan prototipe antarmuka sebelum masuk ke tahap pengodean.",
        },
      ],
    },
    clientsSection: {
      label: "TRUSTED BY OUR CLIENTS",
      title: "Mitra & Implementasi Institusi",
      subtitle:
        "Berkolaborasi bersama fasilitas kesehatan, inisiatif digital independen, dan organisasi yang terus berkembang.",
      items: [
        {
          name: "Klinik Pratama Amanah",
          type: "Mitra Layanan Kesehatan",
          note: "Implementasi Sistem Reservasi & RME",
        },
        {
          name: "Inisiatif TBcarekids",
          type: "Platform HealthTech",
          note: "Pemantauan & Edukasi Kesehatan Anak",
        },
        {
          name: "Mitra Kesehatan & UMKM",
          type: "Digitalisasi Kustom",
          note: "Otomatisasi Alur Kerja & Operasional",
        },
      ],
    },
    footer: {
      headline: "Siap Mendigitalkan Operasional Anda?",
      subtext:
        "Diskusikan kebutuhan pembuatan website, sistem informasi kustom, atau permintaan demo produk langsung bersama tim NineTen Infinity Lab.",
      channelsTitle: "Direct Channels",
      emailLabel: "Email",
      whatsappLabel: "WhatsApp",
      navTitle: "Navigasi",
      locationTitle: "Lokasi Studio",
      locationText: "Indonesia (Hybrid)",
      studioTag: "Studio Rekayasa Perangkat Lunak Independen",
      copyright: "© 2025–2026 NineTen Infinity Lab. Seluruh hak cipta dilindungi.",
    },
  },
};

export default function HomePage() {
  const [lang, setLang] = useState("en");
  const t = CONTENT[lang];

  return (
    <main className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-slate-900 selection:text-white">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <a href="#overview" className="flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 rounded-lg bg-slate-900 text-white flex items-center justify-center font-semibold text-lg">
              ∞
            </div>
            <div>
              <span className="font-semibold text-slate-900 tracking-tight text-base block leading-none">
                NINETEN INFINITY
              </span>
              <span className="text-[10px] font-mono text-slate-500 tracking-[0.22em] uppercase">
                Software Lab
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#overview" className="hover:text-indigo-600 transition-colors">
              {t.nav.overview}
            </a>
            <a href="#products" className="hover:text-indigo-600 transition-colors">
              {t.nav.products}
            </a>
            <a href="#scopes" className="hover:text-indigo-600 transition-colors">
              {t.nav.scopes}
            </a>
            <a href="#about" className="hover:text-indigo-600 transition-colors">
              {t.nav.about}
            </a>
            <a href="#contact" className="hover:text-indigo-600 transition-colors">
              {t.nav.contact}
            </a>
          </nav>

          <div className="flex items-center gap-3">
            {/* Language Switcher (EN / ID) */}
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 border border-slate-200 text-xs font-mono"
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${lang === "en"
                  ? "bg-slate-900 text-white font-semibold"
                  : "text-slate-600 hover:text-slate-900"
                  }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("id")}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${lang === "id"
                  ? "bg-slate-900 text-white font-semibold"
                  : "text-slate-600 hover:text-slate-900"
                  }`}
              >
                ID
              </button>
            </div>

            <a
              href="https://wa.me/62895406428938"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium shadow-sm transition-colors"
            >
              {t.nav.cta}
            </a>
          </div>
        </div>
      </header>

      {/* OVERVIEW / HERO SECTION */}
      <section
        id="overview"
        className="relative py-20 md:py-28 px-6 bg-white overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative max-w-6xl mx-auto space-y-12">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-[11px] font-mono font-medium uppercase tracking-[0.18em] text-indigo-700">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-900 leading-[1.1]">
              {t.hero.titleStart}{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
                {t.hero.titleAccent}
              </span>
            </h1>

            <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {t.hero.desc}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#products"
                className="px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium shadow-sm transition-colors"
              >
                {t.hero.primaryCta}
              </a>
              <a
                href="https://wa.me/62895406428938"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 hover:border-indigo-200 text-slate-900 text-sm font-medium transition-colors"
              >
                {t.hero.secondaryCta}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200">
            {t.hero.metrics.map((m) => (
              <div key={m.label} className="pt-4">
                <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-indigo-600">
                  {m.label}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-900">
                  {m.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section
        id="products"
        className="py-20 md:py-24 px-6 bg-slate-50/70 border-t border-slate-200"
      >
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-indigo-600">
              {t.productsSection.label}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
              {t.productsSection.title}
            </h2>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              {t.productsSection.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.productsSection.items.map((prod) => (
              <article
                key={prod.name}
                className="p-6 md:p-8 rounded-2xl bg-white border border-slate-200 hover:-translate-y-1 hover:shadow-lg hover:border-indigo-200 transition-all duration-300 flex flex-col justify-between gap-8"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-1 rounded-md">
                      {prod.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      {prod.status}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">
                      {prod.name}
                    </h3>
                    <p className="text-xs font-mono text-slate-500 mt-1">
                      {prod.clientRef}
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {prod.desc}
                  </p>

                  <div className="pt-2 space-y-2.5">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                      {t.productsSection.featuresLabel}
                    </p>
                    <ul className="space-y-2">
                      {prod.features.map((feat) => (
                        <li
                          key={feat}
                          className="text-sm text-slate-700 flex items-start gap-2.5"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <a
                    href={`https://wa.me/62895406428938?text=${encodeURIComponent(
                      `Halo NineTen Infinity Lab, saya tertarik untuk demo produk ${prod.name}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
                  >
                    <span>{t.productsSection.demoCta}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* COLLABORATION SCOPES */}
      <section
        id="scopes"
        className="py-20 md:py-24 px-6 bg-white border-t border-slate-200"
      >
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-indigo-600">
              {t.scopesSection.label}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
              {t.scopesSection.title}
            </h2>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              {t.scopesSection.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.scopesSection.items.map((srv) => (
              <div
                key={srv.code}
                className="p-6 md:p-8 rounded-2xl bg-slate-50/70 border border-slate-200 hover:-translate-y-1 hover:shadow-lg hover:border-indigo-200 hover:bg-white transition-all duration-300 space-y-4"
              >
                <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-indigo-50 border border-indigo-200 text-xs font-mono font-semibold text-indigo-600">
                  {srv.code}
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  {srv.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {srv.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT & TEAM (Directly below Collaboration Scopes & above Trusted by our clients) */}
      <AboutAndTeam lang={lang} />

      {/* TRUSTED BY OUR CLIENTS */}
      <section
        id="clients"
        className="py-20 px-6 bg-white border-t border-slate-200"
      >
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-indigo-600">
              {t.clientsSection.label}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
              {t.clientsSection.title}
            </h2>
            <p className="text-sm md:text-base text-slate-600">
              {t.clientsSection.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {t.clientsSection.items.map((client) => (
              <div
                key={client.name}
                className="p-6 rounded-xl bg-slate-50/70 border border-slate-200 hover:-translate-y-1 hover:shadow-md hover:border-indigo-200 hover:bg-white transition-all duration-300 space-y-1.5"
              >
                <p className="text-[11px] font-mono uppercase tracking-wider text-indigo-600">
                  {client.type}
                </p>
                <h3 className="text-base font-semibold text-slate-900">
                  {client.name}
                </h3>
                <p className="text-xs text-slate-600">{client.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        id="contact"
        className="py-16 md:py-20 px-6 bg-slate-50/70 border-t border-slate-200"
      >
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200">
            <div className="lg:col-span-6 space-y-3">
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-indigo-600">
                NINETEN INFINITY LAB
              </p>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-900">
                {t.footer.headline}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed max-w-md">
                {t.footer.subtext}
              </p>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-indigo-600">
                {t.footer.channelsTitle}
              </p>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <span className="block text-[11px] font-mono text-slate-500">
                    {t.footer.emailLabel}
                  </span>
                  <a
                    href="mailto:nineten.lab@gmail.com"
                    className="font-medium text-slate-900 hover:text-indigo-600 transition-colors"
                  >
                    nineten.lab@gmail.com
                  </a>
                </li>
                <li>
                  <span className="block text-[11px] font-mono text-slate-500">
                    {t.footer.whatsappLabel}
                  </span>
                  <a
                    href="https://wa.me/62895406428938"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-slate-900 hover:text-indigo-600 transition-colors"
                  >
                    0895-4064-28938
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-indigo-600">
                {t.footer.locationTitle}
              </p>
              <p className="text-sm font-medium text-slate-900">
                {t.footer.locationText}
              </p>
              <p className="text-xs text-slate-500 font-mono">
                {t.footer.studioTag}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-mono">
            <span>{t.footer.copyright}</span>
            <span>EST. 13 FEB 2025</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
