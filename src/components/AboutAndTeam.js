"use client";

import Image from "next/image";

const COPY = {
  en: {
    aboutLabel: "01 / ABOUT & PHILOSOPHY",
    aboutTitleStart: "Precision Steps Toward",
    aboutTitleAccent: "Limitless Digital Solutions",
    estLabel: "ESTABLISHED",
    estDate: "13 February 2025",
    modelLabel: "STUDIO MODEL",
    modelValue: "Independent Software Studio",
    aboutP1:
      "Founded on 13 February 2025, NineTen Infinity Lab is an independent software engineering studio focused on developing reliable web platforms, mobile applications, and custom operational systems.",
    aboutP2:
      "The name \"NineTen Infinity\" symbolizes accelerated achievement, starting from one precise step toward sustainable digital solutions that eliminate manual processes.",
    visionLabel: "02 / VISION",
    visionText:
      "Creating fast, efficient, and sustainable technology innovations to drive limitless digital transformation.",
    missionLabel: "03 / MISSION",
    missions: [
      "Develop ready-to-use digital solutions rapidly without compromising system quality and reliability.",
      "Build software products that deliver instant operational impact while remaining easy to scale long-term.",
      "Foster a collaborative work ecosystem oriented toward measurable results for clients and partners.",
    ],
    teamLabel: "04 / CORE TEAM",
    teamTitleStart: "The Builders Behind",
    teamTitleAccent: "the Studio",
    hybridBadge: "HYBRID OPERATIONS • REMOTE & ON-SITE",
    teamSubtitle:
      "Our team operates in a hybrid model, serving remote engineering collaboration as well as on-site client meetings and system implementations.",
    team: [
      {
        name: "Ardian Abdul Hanan",
        role: "Co-Founder & Lead Developer",
        img: "/team/ardian.jpeg",
        imgClass: "object-cover object-top",
        tags: ["System Architecture", "Web & Mobile", "Database & Prod"],
        focus:
          "Focused on system architecture, web & mobile application development, database integration, and production reliability.",
      },
      {
        name: "Ratna Nur Aeni Fillah",
        role: "Co-Founder & Product / Operations Lead",
        img: "/team/ratna.jpeg",
        imgClass: "object-cover object-[center_35%]",
        tags: ["Business Analysis", "System Flow", "Product & Ops"],
        focus:
          "Focused on business requirements analysis, system flow design, technical documentation, and project operations management.",
      },
    ],
    docsLabel: "05 / DOCUMENTATION & PROCESS",
    docsTitleStart: "Engineering Workflow &",
    docsTitleAccent: "Client Collaboration",
    docsSubtitle:
      "A transparent look at how we align requirements, design system blueprints, and deliver live implementations with our partners.",
    docs: [
      {
        src: "/docs/doc-1.jpeg",
        caption: "Live System Demo & Discussion",
        span: "md:col-span-2 aspect-[16/10] md:aspect-[16/9]",
      },
      {
        src: "/docs/doc-2.jpeg",
        caption: "On-Site Client Visit",
        span: "md:col-span-1 aspect-[4/3] md:aspect-auto md:h-full",
      },
      {
        src: "/docs/doc-3.jpeg",
        caption: "Client Coordination & Alignment",
        span: "md:col-span-1 aspect-[4/3] md:aspect-auto md:h-full",
      },
      {
        src: "/docs/doc-4.jpeg",
        caption: "UI/UX Interface Design",
        span: "md:col-span-2 aspect-[16/10] md:aspect-[16/9]",
      },
      {
        src: "/docs/doc-5.jpeg",
        caption: "System Flow & Architecture",
        span: "md:col-span-2 aspect-[16/10] md:aspect-[16/9]",
      },
      {
        src: "/docs/doc-6.jpeg",
        caption: "Database & Class Diagram Modeling",
        span: "md:col-span-1 aspect-[4/3] md:aspect-auto md:h-full",
      },
    ],
  },
  id: {
    aboutLabel: "01 / TENTANG & FILOSOFI",
    aboutTitleStart: "Langkah Presisi Menuju",
    aboutTitleAccent: "Solusi Digital Berkelanjutan",
    estLabel: "BERDIRI SEJAK",
    estDate: "13 Februari 2025",
    modelLabel: "MODEL STUDIO",
    modelValue: "Studio Perangkat Lunak Independen",
    aboutP1:
      "Didirikan pada 13 Februari 2025, NineTen Infinity Lab adalah studio rekayasa perangkat lunak independen yang berfokus pada pengembangan platform web, aplikasi mobile, dan sistem operasional kustom yang andal.",
    aboutP2:
      "Filosofi nama \"NineTen Infinity\" melambangkan percepatan pencapaian, berawal dari satu langkah presisi menuju solusi digital berkelanjutan yang memangkas proses manual.",
    visionLabel: "02 / VISI",
    visionText:
      "Menciptakan inovasi teknologi yang cepat, efisien, dan berkelanjutan untuk mendorong transformasi digital tanpa batas.",
    missionLabel: "03 / MISI",
    missions: [
      "Mengembangkan solusi digital siap pakai secara cepat tanpa mengorbankan kualitas dan keandalan sistem.",
      "Membangun produk perangkat lunak yang berdampak operasional instan sekaligus mudah dikembangkan dalam jangka panjang.",
      "Menciptakan ekosistem kerja kolaboratif yang berorientasi pada hasil terukur bagi klien dan mitra.",
    ],
    teamLabel: "04 / TIM INTI",
    teamTitleStart: "Tim Inti",
    teamTitleAccent: "Pengembang Studio",
    hybridBadge: "OPERASIONAL HYBRID • REMOTE & ON-SITE",
    teamSubtitle:
      "Tim kami beroperasi secara hybrid, melayani kolaborasi teknis secara remote maupun pertemuan serta implementasi langsung (on-site) bersama klien.",
    team: [
      {
        name: "Ardian Abdul Hanan",
        role: "Co-Founder & Lead Developer",
        img: "/team/ardian.jpeg",
        imgClass: "object-cover object-top",
        tags: ["Arsitektur Sistem", "Web & Mobile", "Database & Produksi"],
        focus:
          "Fokus pada arsitektur sistem, pengembangan aplikasi web & mobile, integrasi database, serta keandalan produksi.",
      },
      {
        name: "Ratna Nur Aeni Fillah",
        role: "Co-Founder & Product / Operations Lead",
        img: "/team/ratna.jpeg",
        imgClass: "object-cover object-[center_35%]",
        tags: ["Analisis Bisnis", "Alur Sistem", "Produk & Ops"],
        focus:
          "Fokus pada analisis kebutuhan bisnis, perancangan alur sistem, dokumentasi teknis, dan manajemen operasional proyek.",
      },
    ],
    docsLabel: "05 / DOKUMENTASI & PROSES",
    docsTitleStart: "Alur Rekayasa &",
    docsTitleAccent: "Kolaborasi Klien",
    docsSubtitle:
      "Dokumentasi proses kerja kami mulai dari penyelarasan kebutuhan, perancangan arsitektur sistem, hingga implementasi langsung bersama mitra.",
    docs: [
      {
        src: "/docs/doc-1.jpeg",
        caption: "Demo Sistem & Diskusi Bersama Klien",
        span: "md:col-span-2 aspect-[16/10] md:aspect-[16/9]",
      },
      {
        src: "/docs/doc-2.jpeg",
        caption: "Kunjungan On-Site Klien",
        span: "md:col-span-1 aspect-[4/3] md:aspect-auto md:h-full",
      },
      {
        src: "/docs/doc-3.jpeg",
        caption: "Koordinasi & Penyelarasan Klien",
        span: "md:col-span-1 aspect-[4/3] md:aspect-auto md:h-full",
      },
      {
        src: "/docs/doc-4.jpeg",
        caption: "Perancangan Antarmuka UI/UX",
        span: "md:col-span-2 aspect-[16/10] md:aspect-[16/9]",
      },
      {
        src: "/docs/doc-5.jpeg",
        caption: "Perancangan Alur Sistem",
        span: "md:col-span-2 aspect-[16/10] md:aspect-[16/9]",
      },
      {
        src: "/docs/doc-6.jpeg",
        caption: "Pemodelan Database & Class Diagram",
        span: "md:col-span-1 aspect-[4/3] md:aspect-auto md:h-full",
      },
    ],
  },
};

export default function AboutAndTeam({ lang = "en" }) {
  const t = COPY[lang === "id" ? "id" : "en"];

  return (
    <section
      id="about"
      className="relative py-20 md:py-28 px-6 bg-slate-50/70 border-t border-slate-200 overflow-hidden"
    >
      {/* Subtle architectural dot-grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage: "radial-gradient(#cbd5e1 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative max-w-6xl mx-auto space-y-20">
        {/* 1. Asymmetric Bento Grid: About, Philosophy & Vision/Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Bento Card 1 (col-span-2): About Company & Philosophy */}
          <div className="lg:col-span-2 p-6 md:p-8 rounded-2xl bg-white/90 backdrop-blur-sm border border-slate-200/80 shadow-sm hover:shadow-lg hover:border-indigo-200 transition-all duration-300 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-indigo-600">
                {t.aboutLabel}
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 leading-[1.15]">
                {t.aboutTitleStart}{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
                  {t.aboutTitleAccent}
                </span>
              </h2>
              <div className="space-y-3 text-slate-600 text-sm md:text-base leading-relaxed pt-1">
                <p>{t.aboutP1}</p>
                <p>{t.aboutP2}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-200/80">
              <div className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/80">
                <p className="text-[11px] font-mono uppercase tracking-wider text-indigo-600">
                  {t.estLabel}
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {t.estDate}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/80">
                <p className="text-[11px] font-mono uppercase tracking-wider text-indigo-600">
                  {t.modelLabel}
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  {t.modelValue}
                </p>
              </div>
            </div>
          </div>

          {/* Bento Card 2 (col-span-1): Dark-Accent Focal Point for Vision */}
          <div className="lg:col-span-1 relative overflow-hidden p-6 md:p-8 rounded-2xl bg-slate-900 text-white shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between gap-8">
            {/* Subtle radial indigo/blue glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at top right, rgba(99, 102, 241, 0.32), transparent 60%), radial-gradient(circle at bottom left, rgba(59, 130, 246, 0.18), transparent 55%)",
              }}
            />
            <div className="relative flex items-center justify-between gap-3">
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-indigo-300">
                {t.visionLabel}
              </p>
              <span className="w-8 h-8 rounded-lg bg-white/10 text-indigo-300 border border-white/15 flex items-center justify-center shrink-0">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              </span>
            </div>

            <p className="relative text-lg md:text-xl font-medium text-white leading-relaxed">
              &ldquo;{t.visionText}&rdquo;
            </p>

            <div className="relative pt-4 border-t border-white/10 flex items-center gap-2 text-[11px] font-mono text-slate-400">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
              <span>NINETEN INFINITY LAB</span>
            </div>
          </div>

          {/* Bento Card 3 (col-span-3): Mission with 3 Monospace Pillars */}
          <div className="lg:col-span-3 relative overflow-hidden p-6 md:p-8 rounded-2xl bg-white/90 backdrop-blur-sm border border-slate-200/80 shadow-sm hover:shadow-lg hover:border-indigo-200 transition-all duration-300 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center shrink-0">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </span>
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-indigo-600">
                {t.missionLabel}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {t.missions.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/80 space-y-2.5"
                >
                  <span className="inline-block font-mono text-xs font-semibold text-indigo-600 bg-indigo-50 border border-indigo-200 rounded px-2 py-0.5">
                    0{idx + 1}
                  </span>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Technical Section Divider */}
        <div aria-hidden="true" className="flex items-center gap-3">
          <div className="h-px flex-1 bg-slate-200" />
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
          <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-slate-400">
            CORE_TEAM
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
          <div className="h-px flex-1 bg-slate-200" />
        </div>

        {/* 2. Core Team (Glassmorphism + Top Gradient Hover + Pill Tags) */}
        <div className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-indigo-600">
                {t.teamLabel}
              </p>
              <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
                {t.teamTitleStart}{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
                  {t.teamTitleAccent}
                </span>
              </h3>
              <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                {t.teamSubtitle}
              </p>
            </div>

            <div className="inline-flex items-center gap-2 self-start md:self-auto px-3.5 py-1.5 rounded-full bg-white/90 border border-indigo-200 shadow-sm text-[11px] font-mono font-medium uppercase tracking-wider text-indigo-700 shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
              <span>{t.hybridBadge}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.team.map((member) => (
              <article
                key={member.name}
                className="group relative overflow-hidden p-6 md:p-8 rounded-2xl bg-white/80 backdrop-blur-sm border border-slate-200/80 shadow-sm hover:-translate-y-1 hover:shadow-lg hover:border-indigo-200 transition-all duration-300 flex flex-col sm:flex-row gap-6 items-center sm:items-start"
              >
                {/* Thin top gradient accent on hover */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-indigo-600 via-blue-500 to-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />

                <div className="relative w-28 h-28 rounded-xl overflow-hidden border border-slate-200 ring-2 ring-slate-100 group-hover:ring-indigo-200 transition-all duration-300 bg-slate-100 shrink-0">
                  <Image
                    src={member.img}
                    alt={member.name}
                    fill
                    sizes="112px"
                    className={member.imgClass}
                  />
                </div>

                <div className="space-y-2.5 text-center sm:text-left">
                  <div>
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                      <h4 className="text-lg font-semibold text-slate-900">
                        {member.name}
                      </h4>
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-indigo-50 text-indigo-600 border border-indigo-100">
                        Hybrid
                      </span>
                    </div>
                    <p className="text-xs font-mono uppercase tracking-wider text-indigo-600 mt-0.5">
                      {member.role}
                    </p>
                  </div>

                  <div className="flex flex-wrap justify-center sm:justify-start gap-1.5">
                    {member.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-md bg-slate-100/90 border border-slate-200/80 text-[11px] font-mono text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed pt-0.5">
                    {member.focus}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Technical Section Divider */}
        <div aria-hidden="true" className="flex items-center gap-3">
          <div className="h-px flex-1 bg-slate-200" />
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
          <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-slate-400">
            PROCESS_LOG
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
          <div className="h-px flex-1 bg-slate-200" />
        </div>

        {/* 3. Asymmetric Documentation & Process Gallery with Floating Glass Badges */}
        <div id="documentation" className="space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-indigo-600">
              {t.docsLabel}
            </p>
            <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
              {t.docsTitleStart}{" "}
              <span className="bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
                {t.docsTitleAccent}
              </span>
            </h3>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              {t.docsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {t.docs.map((doc, idx) => (
              <figure
                key={doc.src}
                className={`group relative rounded-2xl bg-slate-100 border border-slate-200/90 shadow-sm hover:-translate-y-1 hover:shadow-xl hover:border-indigo-200 transition-all duration-300 overflow-hidden ${doc.span}`}
              >
                <Image
                  src={doc.src}
                  alt={doc.caption}
                  fill
                  sizes="(max-width: 768px) 100vw, 66vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-900/10 to-transparent opacity-70 group-hover:opacity-85 transition-opacity duration-300"
                />
                <figcaption className="absolute inset-x-3 bottom-3 px-3.5 py-2.5 rounded-xl bg-white/85 backdrop-blur-md border border-white/70 shadow-sm flex items-center justify-between gap-3">
                  <span className="text-xs sm:text-sm font-semibold text-slate-900 truncate">
                    {doc.caption}
                  </span>
                  <span className="text-[11px] font-mono font-semibold text-indigo-600 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded shrink-0">
                    0{idx + 1}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
