"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Brain,
  Sparkles,
  Zap,
  CheckCircle2,
  Clock,
  ArrowRight,
  ChevronDown,
  Globe,
  Star,
  LayoutDashboard,
  Check,
  X,
  Menu,
  X as CloseIcon,
} from "lucide-react";

interface LandingPageProps {
  user: {
    id: string;
    email?: string;
  } | null;
}

// Scroll Reveal Component using IntersectionObserver
function ScrollReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-10 pointer-events-none"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function LandingPage({ user }: LandingPageProps) {
  const [lang, setLang] = useState<"id" | "en">("id");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Interactive Demo State
  const [demoBoxState, setDemoBoxState] = useState<{
    box1: number;
    box2: number;
    box3: number;
    box4: number;
    box5: number;
    currentCardIndex: number;
    feedbackMsg: string | null;
  }>({
    box1: 4,
    box2: 2,
    box3: 1,
    box4: 0,
    box5: 5,
    currentCardIndex: 0,
    feedbackMsg: null,
  });

  const demoCards = [
    {
      q_id: "Apa penyebab utama kita lupa 70% materi dalam 24 jam?",
      a_id: "Kurva Lupa Ebbinghaus (akibat belajar tanpa pengulangan berjarak).",
      q_en: "What causes us to forget 70% of material within 24 hours?",
      a_en: "The Ebbinghaus Forgetting Curve (due to cramming without spaced repetition).",
    },
    {
      q_id: "Apa fungsi utama Active Recall saat mengingat?",
      a_id: "Memaksa otak menarik memori, memperkuat sinapsis 4x lebih efektif.",
      q_en: "What is the primary function of Active Recall during learning?",
      a_en: "Forces the brain to retrieve memory, strengthening neural synapses 4x more effectively.",
    },
    {
      q_id: "Bagaimana cara kartu naik ke Kotak 2 dalam Leitner System?",
      a_id: "Dengan menjawab kartu tersebut secara BENAR saat sesi kuis.",
      q_en: "How does a card move up to Box 2 in the Leitner System?",
      a_en: "By answering the card CORRECTLY during a study session.",
    },
  ];

  const handleDemoAnswer = (isCorrect: boolean) => {
    setDemoBoxState((prev) => {
      let nextBox1 = prev.box1;
      let nextBox2 = prev.box2;

      if (isCorrect) {
        if (nextBox1 > 0) nextBox1--;
        nextBox2++;
      } else {
        if (nextBox2 > 0) nextBox2--;
        nextBox1++;
      }

      const nextCardIndex = (prev.currentCardIndex + 1) % demoCards.length;
      const feedback = isCorrect
        ? lang === "id"
          ? "🎉 Benar! Kartu naik ke Kotak 2 (Jadwal ulas: 3 Hari)."
          : "🎉 Correct! Card moved up to Box 2 (Review schedule: 3 Days)."
        : lang === "id"
        ? "⚠️ Kurang tepat. Kartu kembali ke Kotak 1 untuk ulasan besok."
        : "⚠️ Not quite. Card returned to Box 1 for review tomorrow.";

      return {
        ...prev,
        box1: nextBox1,
        box2: nextBox2,
        currentCardIndex: nextCardIndex,
        feedbackMsg: feedback,
      };
    });
  };

  const toggleLanguage = () => {
    setLang((prev) => (prev === "id" ? "en" : "id"));
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  // Language Dictionary (Min font size: base 16px)
  const content = {
    id: {
      badge: "⚡ METODE MEMORI JANGKA PANJANG TERBUKTI",
      heroTitlePrefix: "Kuasai Apapun Lebih Cepat dengan ",
      heroTitleHighlight: "Leitner System",
      heroSub:
        "Tingkatkan ingatan hingga 95% dan pangkas waktu belajar hingga 80%. Leitner Space mengotomatiskan Pengulangan Berjarak (Spaced Repetition) & Active Recall agar Anda tidak pernah lupa lagi.",
      ctaPrimary: "Daftar Gratis",
      ctaSecondary: "Pelajari Cara Kerja",
      dashboardBtn: "Ke Dashboard",
      loginBtn: "Masuk",
      navLinks: {
        method: "Metode Leitner",
        howItWorks: "Cara Kerja",
        features: "Fitur Utama",
        testimonials: "Testimoni",
        faq: "FAQ",
      },
      howItWorksSection: {
        pill: "ALUR 5 KOTAK LEITNER",
        title: "Cara Kerja 5 Kotak Pembelajaran",
        desc: "Kartu hafalan Anda dikelompokkan ke dalam 5 interval review. Setiap kali berhasil menjawab benar, kartu naik ke interval yang lebih panjang.",
        steps: [
          {
            num: "01",
            title: "Kotak 1: Setiap Hari",
            desc: "Tempat kartu baru dan kartu yang perlu sering diulas kembali.",
            bg: "bg-[#F5F2EA]",
          },
          {
            num: "02",
            title: "Kotak 2: Setiap 3 Hari",
            desc: "Kartu yang mulai difahami naik ke tahap penguatan awal.",
            bg: "bg-[#EBF5F8]",
          },
          {
            num: "03",
            title: "Kotak 3: Setiap 7 Hari",
            desc: "Ingatan menengah mulai terbentuk secara konsisten.",
            bg: "bg-[#F0EDF8]",
          },
          {
            num: "04",
            title: "Kotak 4: Setiap 14 Hari",
            desc: "Penguasaan konsep mendalam tanpa gangguan lupa.",
            bg: "bg-[#F8F5EB]",
          },
          {
            num: "05",
            title: "Kotak 5: Setiap 30 Hari",
            desc: "Puncak memori jangka panjang permanen!",
            bg: "bg-[#EBF8F2]",
          },
        ],
      },
      pastelFeatures: {
        title: "Dukungan Pintar untuk Pembelajar & Profesional",
        cards: [
          {
            tag: "SPACED REPETITION",
            title: "Penjadwalan Otomatis Kritis",
            desc: "Tidak perlu mencatat jadwal review manual. Algoritma kami secara presisi menentukan waktu ulas tepat sebelum Anda melupakan materi.",
            btn: "Daftar Gratis",
            bg: "bg-[#E3E0F0]",
            text: "text-[#1C1836]",
          },
          {
            tag: "EDITOR FLASHCARD",
            title: "Teks, Gambar & Rumus Matematika",
            desc: "Buat flashcard kaya materi dengan notasi rumus KaTeX, tabel, dan gambar resolusi tinggi tanpa hambatan.",
            btn: "Daftar Gratis",
            bg: "bg-[#D4EEF6]",
            text: "text-[#0A2833]",
          },
          {
            tag: "ANALITIK REAL-TIME",
            title: "Grafik & Statistik Kemajuan",
            desc: "Pantau retensi memori, durasi belajar harian, dan tingkat penguasaan tiap dek secara jelas melalui dashboard.",
            btn: "Daftar Gratis",
            bg: "bg-[#FFF3C4]",
            text: "text-[#332B00]",
          },
        ],
      },
      darkSection: {
        title: "Sistem Leitner vs Kurva Lupa Ebbinghaus",
        sub: "Mengapa belajar tanpa Spaced Repetition tidak efisien untuk jangka panjang",
        c1Title: "Kurva Lupa Ebbinghaus",
        c1Desc:
          "Manusia kehilangan hingga 70% informasi baru dalam 24 jam pertama jika belajar secara acak atau menumpuk materi sebelum ujian.",
        c2Title: "Algoritma Digital Leitner Space",
        c2Desc:
          "Memberikan intervensi kuis di momen paling krusial sebelum daya ingat Anda menurun, memaksa saraf otak merekatkan memori secara permanen.",
        c3Title: "Efisiensi Belajar Maksimal",
        c3Desc:
          "Fokus hanya pada kartu yang sulit. Kartu yang sudah dikuasai cukup diulas sebulan sekali. Waktu belajar berkurang pesat.",
      },
      showcaseSection: {
        title: "Tampilan Antarmuka Bersih & Fokus",
        sub: "Dirancang untuk memberikan kenyamanan maksimal saat belajar.",
        cards: [
          {
            title: "Manajemen Dek Terorganisir",
            desc: "Kelola materi berdasarkan kategori: Bahasa, Medis, Hukum, UTBK, atau Programming.",
            img: "/designs/decks list.png",
          },
          {
            title: "Sesi Active Recall Interaktif",
            desc: "Mode kuis dengan fokus tinggi, pembalik kartu instan, dan evaluasi mandiri jujur.",
            img: "/designs/flashcard test.png",
          },
          {
            title: "Laporan Kemajuan Belajar",
            desc: "Visualisasi perkembangan memori jangka panjang Anda dari hari ke hari.",
            img: "/designs/reports.png",
          },
        ],
      },
      testimonials: {
        title: "Kisah Sukses Pengguna Leitner Space",
        sub: "Bagaimana Leitner Space membantu ribuan pembelajar meraih hasil terbaik.",
        items: [
          {
            quote:
              "Dulu saya sering lupa istilah anatomi kedokteran. Dengan Leitner Space, cukup 20 menit sehari dan hasil ujian saya naik drastis!",
            author: "Dr. Amanda Rizky",
            role: "Dokter Muda",
          },
          {
            quote:
              "Menghafal 1.500 Kanji Jepang jadi sangat mudah karena sistem otomatis menjadwalkan kartu tepat di saat saya hampir lupa.",
            author: "Budi Santoso",
            role: "Software Engineer & JLPT N2 Learner",
          },
          {
            quote:
              "Antarmuka yang sangat bersih dan dukungan rumus matematika KaTeX sempurna untuk materi teknik elektro.",
            author: "Sarah Jenkins",
            role: "Mahasiswa Teknik Elektro",
          },
        ],
      },
      faq: {
        title: "Pertanyaan yang Sering Diajukan",
        items: [
          {
            q: "Apakah Leitner Space benar-benar gratis?",
            a: "Ya! Anda dapat mendaftar dan menggunakan Leitner Space secara gratis tanpa biaya tersembunyi.",
          },
          {
            q: "Bagaimana Leitner Space menentukan waktu review?",
            a: "Sistem mengukur performa Anda saat kuis. Kartu yang dijawab benar akan dipindahkan ke interval waktu lebih panjang secara otomatis.",
          },
          {
            q: "Apakah bisa memasukkan rumus matematika?",
            a: "Tentu. Editor kami mendukung penulisan rumus KaTeX/LaTeX dan gambar untuk mendukung materi eksakta.",
          },
          {
            q: "Apakah nyaman digunakan di smartphone?",
            a: "Ya, Leitner Space dirancang fully responsive sehingga nyaman diakses di smartphone, tablet, maupun laptop.",
          },
        ],
      },
      ctaBanner: {
        title: "Mulai Kuasai Pengetahuan Baru Hari Ini",
        sub: "Bergabunglah sekarang dan rasakan cara belajar yang jauh lebih efektif.",
        btn: "Daftar Gratis",
      },
      footer: {
        tagline: "Platform Pengulangan Berjarak & Active Recall Pintar.",
        copyright: "© 2026 Leitner Space. Hak Cipta Dilindungi.",
      },
    },
    en: {
      badge: "⚡ PROVEN LONG-TERM MEMORY METHOD",
      heroTitlePrefix: "Master Anything Faster with the ",
      heroTitleHighlight: "Leitner System",
      heroSub:
        "Boost retention up to 95% and cut study time by 80%. Leitner Space automates Spaced Repetition & Active Recall so you never forget again.",
      ctaPrimary: "Sign Up Free",
      ctaSecondary: "Learn How It Works",
      dashboardBtn: "Go to Dashboard",
      loginBtn: "Log In",
      navLinks: {
        method: "Leitner Method",
        howItWorks: "How It Works",
        features: "Features",
        testimonials: "Testimonials",
        faq: "FAQ",
      },
      howItWorksSection: {
        pill: "5-BOX LEITNER WORKFLOW",
        title: "How the 5-Box Learning System Works",
        desc: "Your flashcards are categorized into 5 review intervals. Every correct answer advances the card to a longer timing interval.",
        steps: [
          {
            num: "01",
            title: "Box 1: Every Day",
            desc: "New cards and cards requiring frequent review stay here.",
            bg: "bg-[#F5F2EA]",
          },
          {
            num: "02",
            title: "Box 2: Every 3 Days",
            desc: "Cards starting to stick advance to early memory consolidation.",
            bg: "bg-[#EBF5F8]",
          },
          {
            num: "03",
            title: "Box 3: Every 7 Days",
            desc: "Intermediate long-term memory starts forming consistently.",
            bg: "bg-[#F0EDF8]",
          },
          {
            num: "04",
            title: "Box 4: Every 14 Days",
            desc: "Deep concept mastery without memory decay.",
            bg: "bg-[#F8F5EB]",
          },
          {
            num: "05",
            title: "Box 5: Every 30 Days",
            desc: "Permanent long-term memory mastery!",
            bg: "bg-[#EBF8F2]",
          },
        ],
      },
      pastelFeatures: {
        title: "Smart Support for Learners & Professionals",
        cards: [
          {
            tag: "SPACED REPETITION",
            title: "Automated Critical Scheduling",
            desc: "No manual calendar tracking. Our algorithm schedules reviews right before your brain starts slipping.",
            btn: "Sign Up Free",
            bg: "bg-[#E3E0F0]",
            text: "text-[#1C1836]",
          },
          {
            tag: "FLASHCARD EDITOR",
            title: "Text, Images & Math Formulas",
            desc: "Build rich cards with KaTeX math notation, tables, and crisp images effortlessly.",
            btn: "Sign Up Free",
            bg: "bg-[#D4EEF6]",
            text: "text-[#0A2833]",
          },
          {
            tag: "REAL-TIME ANALYTICS",
            title: "Progress & Retention Reports",
            desc: "Track memory retention, daily study time, and box mastery clearly on your dashboard.",
            btn: "Sign Up Free",
            bg: "bg-[#FFF3C4]",
            text: "text-[#332B00]",
          },
        ],
      },
      darkSection: {
        title: "Leitner System vs Forgetting Curve",
        sub: "Why learning without Spaced Repetition is inefficient long-term",
        c1Title: "Ebbinghaus Forgetting Curve",
        c1Desc:
          "Humans lose up to 70% of new information within 24 hours when cramming or studying randomly.",
        c2Title: "Leitner Space Digital Algorithm",
        c2Desc:
          "Schedules reviews right at the critical moment before memory fades, cementing knowledge permanently.",
        c3Title: "Maximum Learning Efficiency",
        c3Desc:
          "Focus only on challenging cards. Mastered cards are reviewed just once a month.",
      },
      showcaseSection: {
        title: "Clean & Distraction-Free Interface",
        sub: "Designed to provide maximum focus while studying.",
        cards: [
          {
            title: "Organized Deck Management",
            desc: "Structure subjects by category: Languages, Medicine, Law, Exams, or Coding.",
            img: "/designs/decks list.png",
          },
          {
            title: "Interactive Active Recall Sessions",
            desc: "Distraction-free study mode with instant flipping and self-evaluation.",
            img: "/designs/flashcard test.png",
          },
          {
            title: "Progress Reports",
            desc: "Clear visual feedback of your long-term memory growth over time.",
            img: "/designs/reports.png",
          },
        ],
      },
      testimonials: {
        title: "Success Stories",
        sub: "How Leitner Space helps learners achieve exceptional results.",
        items: [
          {
            quote:
              "Medical anatomy terms used to be overwhelming. With Leitner Space, 20 minutes a day yielded top exam grades!",
            author: "Dr. Amanda Rizky",
            role: "Resident Physician",
          },
          {
            quote:
              "Memorizing 1,500 Japanese Kanji became seamless thanks to automated scheduling right when I started forgetting.",
            author: "Budi Santoso",
            role: "Software Engineer & JLPT Learner",
          },
          {
            quote:
              "Flawless KaTeX math formula support and a super clean interface perfect for engineering coursework.",
            author: "Sarah Jenkins",
            role: "Electrical Engineering Student",
          },
        ],
      },
      faq: {
        title: "Frequently Asked Questions",
        items: [
          {
            q: "Is Leitner Space completely free?",
            a: "Yes! You can sign up and use Leitner Space free without hidden fees.",
          },
          {
            q: "How does Leitner Space calculate review times?",
            a: "The system grades your quiz answers and automatically advances correctly answered cards to longer intervals.",
          },
          {
            q: "Can I include math formulas?",
            a: "Yes, our editor supports KaTeX/LaTeX math expressions and images.",
          },
          {
            q: "Is it easy to use on mobile devices?",
            a: "Yes, Leitner Space is fully responsive across smartphones, tablets, and laptops.",
          },
        ],
      },
      ctaBanner: {
        title: "Start Mastering New Knowledge Today",
        sub: "Join now and experience a significantly more effective way to learn.",
        btn: "Sign Up Free",
      },
      footer: {
        tagline: "Smart Spaced Repetition & Active Recall Platform.",
        copyright: "© 2026 Leitner Space. All Rights Reserved.",
      },
    },
  };

  const t = content[lang];

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#191919] font-sans antialiased text-base selection:bg-[#E2DDD3]">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#ECE6DA]/80 transition-all">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-24 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-full bg-[#191919] text-[#FAF8F5] flex items-center justify-center font-semibold text-xl shadow-sm group-hover:scale-105 transition-transform">
              <Brain className="w-6 h-6 text-[#FAF8F5]" />
            </div>
            <span className="font-semibold text-2xl tracking-tight text-[#191919]">
              Leitner<span className="text-[#635BFF] ml-0.5 font-bold">Space</span>
            </span>
          </Link>

          {/* Desktop Nav Links - Min text-base, font-medium */}
          <nav className="hidden md:flex items-center gap-10 text-base font-medium text-[#55524D]">
            <a href="#how-it-works" className="hover:text-[#191919] transition-colors py-2">
              {t.navLinks.howItWorks}
            </a>
            <a href="#features" className="hover:text-[#191919] transition-colors py-2">
              {t.navLinks.features}
            </a>
            <a href="#testimonials" className="hover:text-[#191919] transition-colors py-2">
              {t.navLinks.testimonials}
            </a>
            <a href="#faq" className="hover:text-[#191919] transition-colors py-2">
              {t.navLinks.faq}
            </a>
          </nav>

          {/* Right Action Area */}
          <div className="hidden md:flex items-center gap-5">
            {/* Language Switcher Button */}
            <button
              onClick={toggleLanguage}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#DFD8CC] bg-[#EFECE5] text-base font-medium hover:bg-[#E5E0D5] transition-all text-[#33312E]"
            >
              <Globe className="w-4 h-4 text-[#55524D]" />
              <span>{lang === "id" ? "🇮🇩 ID" : "🇬🇧 EN"}</span>
            </button>

            {/* Auth Buttons */}
            {user ? (
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2.5 bg-[#191919] text-[#FAF8F5] px-6 py-3 rounded-full text-base font-semibold hover:bg-[#333333] transition-all shadow-sm"
              >
                <LayoutDashboard className="w-5 h-5" />
                <span>{t.dashboardBtn}</span>
              </Link>
            ) : (
              <div className="flex items-center gap-4">
                <Link
                  href="/auth/login"
                  className="text-base font-medium text-[#191919] hover:text-[#55524D] px-4 py-2 transition-colors"
                >
                  {t.loginBtn}
                </Link>
                <Link
                  href="/auth/sign-up"
                  className="inline-flex items-center justify-center bg-[#191919] text-[#FAF8F5] px-7 py-3 rounded-full text-base font-semibold hover:bg-[#333333] transition-all shadow-sm"
                >
                  {t.ctaPrimary}
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={toggleLanguage}
              className="px-3.5 py-1.5 rounded-full border border-[#DFD8CC] bg-[#EFECE5] text-base font-medium text-[#33312E]"
            >
              {lang === "id" ? "🇮🇩 ID" : "🇬🇧 EN"}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#191919] focus:outline-none"
            >
              {mobileMenuOpen ? <CloseIcon className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#FAF8F5] border-b border-[#ECE6DA] px-6 py-8 space-y-6 animate-in slide-in-from-top">
            <nav className="flex flex-col space-y-4 font-medium text-lg text-[#44423E]">
              <a
                href="#how-it-works"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[#191919]"
              >
                {t.navLinks.howItWorks}
              </a>
              <a
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[#191919]"
              >
                {t.navLinks.features}
              </a>
              <a
                href="#testimonials"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[#191919]"
              >
                {t.navLinks.testimonials}
              </a>
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[#191919]"
              >
                {t.navLinks.faq}
              </a>
            </nav>
            <div className="pt-6 border-t border-[#EAE3D5] flex flex-col gap-4">
              {user ? (
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center bg-[#191919] text-[#FAF8F5] py-3.5 rounded-full font-semibold text-base"
                >
                  {t.dashboardBtn}
                </Link>
              ) : (
                <>
                  <Link
                    href="/auth/sign-up"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full text-center bg-[#191919] text-[#FAF8F5] py-3.5 rounded-full font-semibold text-base"
                  >
                    {t.ctaPrimary}
                  </Link>
                  <Link
                    href="/auth/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full text-center border border-[#DFD8CC] bg-[#EFECE5] text-[#191919] py-3.5 rounded-full font-semibold text-base"
                  >
                    {t.loginBtn}
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="pt-16 pb-24 md:pt-24 md:pb-36 px-6 lg:px-12 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-8 text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#FFF3EA] border border-[#FAD7BE] text-[#C25000] text-base font-semibold">
                <Sparkles className="w-4 h-4 text-[#C25000]" />
                <span>{t.badge}</span>
              </div>

              {/* Main Title - Refined Font Weight (font-semibold) */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#191919] leading-[1.2] tracking-tight">
                {t.heroTitlePrefix}
                <span className="relative inline-block text-[#191919] underline decoration-[#F9C35A] decoration-2 underline-offset-8">
                  {t.heroTitleHighlight}
                </span>
              </h1>

              {/* Subheadline Copy - Base 16px to 20px */}
              <p className="text-base sm:text-lg md:text-xl text-[#55524D] leading-relaxed max-w-2xl font-normal">
                {t.heroSub}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-5 pt-4">
                <Link
                  href={user ? "/dashboard" : "/auth/sign-up"}
                  className="inline-flex items-center justify-center bg-[#191919] text-[#FAF8F5] px-8 py-4 rounded-full font-semibold text-base hover:bg-[#333333] transition-all shadow-md transform hover:-translate-y-0.5"
                >
                  <span>{user ? t.dashboardBtn : t.ctaPrimary}</span>
                  <ArrowRight className="w-5 h-5 ml-2.5" />
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center bg-[#EBE7DF] text-[#191919] px-7 py-4 rounded-full font-medium text-base hover:bg-[#DFD9CD] transition-all"
                >
                  {t.ctaSecondary}
                </a>
              </div>

              {/* Key Trust Points */}
              <div className="pt-8 border-t border-[#ECE6DA] flex flex-wrap items-center gap-8 text-base font-medium text-[#66635D]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#2E8B57]" />
                  <span>100% Gratis</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#2E8B57]" />
                  <span>Active Recall</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#2E8B57]" />
                  <span>Multi-Device</span>
                </div>
              </div>
            </div>

            {/* Hero Right Visual Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#EFECE3] border border-[#E2DBD0] rounded-3xl p-8 shadow-md space-y-6">
                <div className="flex justify-between items-center pb-4 border-b border-[#DFD8CC]">
                  <div className="flex items-center gap-2.5 text-base font-semibold text-[#191919]">
                    <Zap className="w-5 h-5 text-[#E68A00]" />
                    <span>Sistem 5 Kotak Leitner</span>
                  </div>
                  <span className="text-base bg-[#FAF8F5] border border-[#DFD8CC] px-3.5 py-1 rounded-full font-medium text-[#191919]">
                    Otomatis
                  </span>
                </div>

                {/* 5 Box Summary list */}
                <div className="space-y-4">
                  <div className="p-4 bg-[#FAF8F5] rounded-2xl border border-[#DFD8CC] flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-[#E6F2F7] text-[#0A4B66] font-semibold text-base flex items-center justify-center">
                        B1
                      </span>
                      <div>
                        <p className="text-base font-semibold text-[#191919]">Kotak 1: Setiap Hari</p>
                        <p className="text-base text-[#77746D]">Kartu Baru & Ulasan Ringkas</p>
                      </div>
                    </div>
                    <span className="text-base font-medium px-3 py-1 bg-[#F3EFE6] rounded-full text-[#44413B]">
                      {demoBoxState.box1} Kartu
                    </span>
                  </div>

                  <div className="p-4 bg-[#FAF8F5] rounded-2xl border border-[#DFD8CC] flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-[#EBE7F7] text-[#3B2673] font-semibold text-base flex items-center justify-center">
                        B2
                      </span>
                      <div>
                        <p className="text-base font-semibold text-[#191919]">Kotak 2: 3 Hari Sekali</p>
                        <p className="text-base text-[#77746D]">Mulai Mengendap</p>
                      </div>
                    </div>
                    <span className="text-base font-medium px-3 py-1 bg-[#EBE7F7] rounded-full text-[#3B2673]">
                      {demoBoxState.box2} Kartu
                    </span>
                  </div>

                  <div className="p-4 bg-[#FAF8F5] rounded-2xl border border-[#DFD8CC] flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-[#E6F7ED] text-[#0A542A] font-semibold text-base flex items-center justify-center">
                        B5
                      </span>
                      <div>
                        <p className="text-base font-semibold text-[#191919]">Kotak 5: 30 Hari Sekali</p>
                        <p className="text-base text-[#77746D]">Memori Permanen</p>
                      </div>
                    </div>
                    <span className="text-base font-medium px-3 py-1 bg-[#E6F7ED] rounded-full text-[#0A542A]">
                      {demoBoxState.box5} Kartu
                    </span>
                  </div>
                </div>

                <div className="p-4 bg-[#191919] text-[#FAF8F5] rounded-2xl text-base flex items-center justify-between font-medium">
                  <span>Daya Retensi Memori</span>
                  <span className="text-[#F9C35A] font-semibold">+95% Permanen</span>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* How the 5-Box System Works Section */}
      <section id="how-it-works" className="py-24 md:py-32 px-6 lg:px-12 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF0B3] text-[#4A3B00] text-base font-medium">
              <span>{t.howItWorksSection.pill}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#191919] tracking-tight">
              {t.howItWorksSection.title}
            </h2>
            <p className="text-base sm:text-lg text-[#55524D] leading-relaxed">
              {t.howItWorksSection.desc}
            </p>
          </div>

          {/* 5 Step Grid with Increased Spacing */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {t.howItWorksSection.steps.map((step, idx) => (
              <ScrollReveal key={idx} delay={idx * 100}>
                <div
                  className={`${step.bg} border border-[#DFD8CC] rounded-3xl p-7 flex flex-col justify-between min-h-[220px] hover:shadow-md transition-all duration-300 transform hover:-translate-y-1`}
                >
                  <div>
                    <span className="inline-block text-3xl font-semibold text-[#191919]/30 mb-4">
                      {step.num}
                    </span>
                    <h3 className="font-semibold text-lg text-[#191919] mb-2">{step.title}</h3>
                    <p className="text-base text-[#55524D] leading-relaxed">{step.desc}</p>
                  </div>
                  <div className="pt-6 mt-6 border-t border-[#191919]/10 text-base font-medium text-[#191919]/70 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>Interval Otomatis</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* Interactive Active Recall Simulator */}
      <section className="py-20 md:py-28 px-6 lg:px-12 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="bg-white border border-[#E5DFD3] rounded-3xl p-8 md:p-14 shadow-lg max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-3">
              <span className="text-base font-semibold text-[#635BFF] bg-[#EAE8F7] px-4 py-1.5 rounded-full inline-block">
                Coba Simulasi Langsung
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#191919]">
                Uji Daya Ingat Anda di Sini
              </h2>
            </div>

            {/* Flashcard Box */}
            <div className="bg-[#FAF8F5] border border-[#DFD8CC] rounded-2xl p-8 text-center space-y-5">
              <p className="text-base font-semibold uppercase tracking-wide text-[#D45900]">
                Soal Simulasi #{demoBoxState.currentCardIndex + 1}
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#191919] leading-snug">
                {demoCards[demoBoxState.currentCardIndex].q_id}
              </h3>
              <div className="pt-4 border-t border-[#ECE6DA] max-w-xl mx-auto">
                <p className="text-base text-[#77746D] italic mb-1">Jawaban Kunci:</p>
                <p className="text-base sm:text-lg font-medium text-[#2E8B57]">
                  {demoCards[demoBoxState.currentCardIndex].a_id}
                </p>
              </div>
            </div>

            {/* Feedback Message */}
            {demoBoxState.feedbackMsg && (
              <div className="p-4 rounded-2xl bg-[#F0FDF4] border border-[#BBF7D0] text-center text-base font-medium text-[#166534] animate-in fade-in">
                {demoBoxState.feedbackMsg}
              </div>
            )}

            {/* Interactive Buttons */}
            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <button
                onClick={() => handleDemoAnswer(false)}
                className="flex-1 inline-flex items-center justify-center gap-2.5 bg-[#FEE2E2] text-[#991B1B] border border-[#FCA5A5] py-4 px-6 rounded-full font-semibold text-base hover:bg-[#FCA5A5]/40 transition-all"
              >
                <X className="w-5 h-5" />
                <span>Saya Lupa (Salah)</span>
              </button>

              <button
                onClick={() => handleDemoAnswer(true)}
                className="flex-1 inline-flex items-center justify-center gap-2.5 bg-[#DCFCE7] text-[#166534] border border-[#86EFAC] py-4 px-6 rounded-full font-semibold text-base hover:bg-[#86EFAC]/40 transition-all"
              >
                <Check className="w-5 h-5" />
                <span>Saya Ingat (Benar)</span>
              </button>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Pastel Feature Cards (Matching Reference Image 2 & 3) */}
      <section id="features" className="py-24 md:py-32 px-6 lg:px-12 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#191919] tracking-tight">
              {t.pastelFeatures.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.pastelFeatures.cards.map((card, idx) => (
              <ScrollReveal key={idx} delay={idx * 150}>
                <div
                  className={`${card.bg} border border-black/5 rounded-3xl p-10 flex flex-col justify-between min-h-[340px] hover:shadow-xl transition-all duration-300`}
                >
                  <div className="space-y-5">
                    <div className="inline-block px-4 py-1.5 bg-white/80 rounded-full text-base font-semibold uppercase tracking-wider text-[#191919]">
                      {card.tag}
                    </div>
                    <h3 className={`text-2xl font-semibold ${card.text}`}>{card.title}</h3>
                    <p className="text-base text-[#44413C] leading-relaxed">{card.desc}</p>
                  </div>

                  <div className="pt-8">
                    <Link
                      href={user ? "/dashboard" : "/auth/sign-up"}
                      className="inline-flex items-center justify-center bg-white text-[#191919] hover:bg-[#191919] hover:text-white px-7 py-3.5 rounded-full text-base font-semibold transition-all shadow-sm"
                    >
                      <span>{card.btn}</span>
                      <ArrowRight className="w-4 h-4 ml-2.5" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* Dark Contrast Section (Matching Reference Image 5) */}
      <section className="py-24 md:py-32 px-6 lg:px-12 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="bg-[#161616] text-[#FAF8F5] rounded-3xl p-10 md:p-16 shadow-2xl border border-[#2B2B2B] space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight">
                {t.darkSection.title}
              </h2>
              <p className="text-base sm:text-lg text-[#AAA79F]">{t.darkSection.sub}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="bg-[#FAF1B6] text-[#1D1B0A] rounded-2xl p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <span className="inline-block px-3.5 py-1 bg-[#1D1B0A] text-[#FAF1B6] rounded-full text-base font-semibold uppercase">
                    PROBLEM
                  </span>
                  <h3 className="text-xl font-semibold">{t.darkSection.c1Title}</h3>
                  <p className="text-base leading-relaxed text-[#423E1E]">{t.darkSection.c1Desc}</p>
                </div>
                <div className="pt-4 border-t border-[#1D1B0A]/10 text-base font-semibold">
                  Retensi 24 Jam: &lt; 30%
                </div>
              </div>

              <div className="bg-[#242424] text-[#FAF8F5] border border-[#383838] rounded-2xl p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <span className="inline-block px-3.5 py-1 bg-[#EAE8F7] text-[#554694] rounded-full text-base font-semibold uppercase">
                    ALGORITHM
                  </span>
                  <h3 className="text-xl font-semibold text-[#FAF8F5]">{t.darkSection.c2Title}</h3>
                  <p className="text-base leading-relaxed text-[#B5B2AA]">{t.darkSection.c2Desc}</p>
                </div>
                <div className="pt-4 border-t border-[#383838] text-base font-semibold text-[#F9C35A]">
                  Interval Kritis Otomatis
                </div>
              </div>

              <div className="bg-[#D2EFF7] text-[#0A2630] rounded-2xl p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <span className="inline-block px-3.5 py-1 bg-[#0A2630] text-[#D2EFF7] rounded-full text-base font-semibold uppercase">
                    SOLUTION
                  </span>
                  <h3 className="text-xl font-semibold">{t.darkSection.c3Title}</h3>
                  <p className="text-base leading-relaxed text-[#1D4A59]">{t.darkSection.c3Desc}</p>
                </div>
                <div className="pt-4 border-t border-[#0A2630]/10 text-base font-semibold">
                  Retensi Memori: &gt; 95%
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* App Screenshots Showcase Section */}
      <section className="py-24 md:py-32 px-6 lg:px-12 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#191919] tracking-tight">
              {t.showcaseSection.title}
            </h2>
            <p className="text-base sm:text-lg text-[#55524D]">{t.showcaseSection.sub}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.showcaseSection.cards.map((item, index) => (
              <ScrollReveal key={index} delay={index * 150}>
                <div className="bg-white border border-[#E5DFD3] rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
                  <div className="relative h-64 w-full bg-[#EFECE3] overflow-hidden border-b border-[#E5DFD3]">
                    <Image
                      src={item.img}
                      alt={item.title}
                      fill
                      className="object-cover object-top hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-8 space-y-3">
                    <h3 className="font-semibold text-xl text-[#191919]">{item.title}</h3>
                    <p className="text-base text-[#66635D] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 md:py-32 px-6 lg:px-12 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#191919] tracking-tight">
              {t.testimonials.title}
            </h2>
            <p className="text-base sm:text-lg text-[#55524D]">{t.testimonials.sub}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.testimonials.items.map((item, idx) => (
              <ScrollReveal key={idx} delay={idx * 150}>
                <div className="bg-white border border-[#E5DFD3] rounded-3xl p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-all space-y-6 min-h-[260px]">
                  <div className="space-y-4">
                    <div className="flex gap-1 text-[#F5A623]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-current" />
                      ))}
                    </div>
                    <p className="text-base text-[#33312E] italic leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#ECE6DA]">
                    <p className="font-semibold text-base text-[#191919]">{item.author}</p>
                    <p className="text-base text-[#77746D]">{item.role}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 md:py-32 px-6 lg:px-12 max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#191919] tracking-tight">
              {t.faq.title}
            </h2>
          </div>

          <div className="space-y-5">
            {t.faq.items.map((item, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="bg-white border border-[#E5DFD3] rounded-2xl overflow-hidden transition-all shadow-sm"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full p-7 text-left font-semibold text-lg text-[#191919] flex justify-between items-center gap-4 hover:bg-[#FAF8F5] transition-colors"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-6 h-6 text-[#77746D] transition-transform duration-200 ${
                        isOpen ? "transform rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-7 pb-7 text-base text-[#55524D] leading-relaxed border-t border-[#ECE6DA] pt-5 animate-in fade-in">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </section>

      {/* Final CTA Banner */}
      <section className="py-24 md:py-32 px-6 lg:px-12 max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="bg-[#D8D3E9] text-[#191919] rounded-3xl p-12 md:p-20 text-center space-y-8 shadow-xl border border-[#C5BFDC]">
            <div className="max-w-2xl mx-auto space-y-5">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight">
                {t.ctaBanner.title}
              </h2>
              <p className="text-base sm:text-lg text-[#3B3552] leading-relaxed">
                {t.ctaBanner.sub}
              </p>
              <div className="pt-4">
                <Link
                  href={user ? "/dashboard" : "/auth/sign-up"}
                  className="inline-flex items-center justify-center bg-[#191919] text-[#FAF8F5] px-10 py-4 rounded-full font-semibold text-base sm:text-lg hover:bg-[#333333] transition-all shadow-lg transform hover:-translate-y-0.5"
                >
                  <span>{user ? t.dashboardBtn : t.ctaBanner.btn}</span>
                  <ArrowRight className="w-5 h-5 ml-2.5" />
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Footer */}
      <footer className="bg-[#EFECE5] border-t border-[#DFD8CC] py-16 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div className="space-y-3">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="w-8 h-8 rounded-full bg-[#191919] text-white flex items-center justify-center font-semibold text-sm">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-xl tracking-tight text-[#191919]">
                Leitner<span className="text-[#635BFF]">Space</span>
              </span>
            </div>
            <p className="text-base text-[#77746D] max-w-sm">{t.footer.tagline}</p>
          </div>

          <div className="flex items-center gap-6 text-base text-[#55524D]">
            <button
              onClick={toggleLanguage}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#DFD8CC] bg-[#FAF8F5] text-base font-medium hover:bg-white transition-all"
            >
              <Globe className="w-4 h-4" />
              <span>{lang === "id" ? "Bahasa Indonesia" : "English"}</span>
            </button>
            <span className="text-[#DFD8CC]">|</span>
            <p>{t.footer.copyright}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
