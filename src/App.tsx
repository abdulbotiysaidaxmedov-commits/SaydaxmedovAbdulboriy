import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  AchievementItem,
  CONTACT_CARDS,
  HERO_PORTRAIT_URL,
  TECH_SKILLS,
  TechId,
} from './data/portfolioData';
import {
  InstagramIcon,
  TechLogo,
  TelegramIcon,
} from './components/TechIcons';
import { PortfolioImage } from './components/PortfolioImage';
import { GenieWorldStudio } from './components/GenieWorldStudio';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedTechId, setSelectedTechId] = useState<TechId | null>(null);
  const [activeAchievement, setActiveAchievement] =
    useState<AchievementItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!activeAchievement) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveAchievement(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeAchievement]);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 1800);
    } catch {
      setCopiedId(null);
    }
  };

  const selectedTech = selectedTechId
    ? TECH_SKILLS.find((t) => t.id === selectedTechId) ?? null
    : null;

  return (
    <div className="min-h-screen tech-grid-canvas text-slate-100">
      {/* Top Navigation Bar — 3-Zone Contract */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0A1120]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
          {/* Zone 1: Brand mark (single element) */}
          <a
            href="#asosiy"
            className="font-display text-sm font-bold tracking-wider whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
          >
            <span className="text-cyan-400">SA</span>{' '}
            <span className="text-white">PORTFOLIO</span>
          </a>

          {/* Zone 2: Clean single-line nav links */}
          <nav
            aria-label="Asosiy navigatsiya"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
          >
            <a
              href="#asosiy"
              className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-cyan-300"
            >
              Asosiy
            </a>
            <a
              href="#texnologiyalar"
              className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-cyan-300"
            >
              Texnologiyalar
            </a>
            <a
              href="#yutuqlar"
              className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-cyan-300"
            >
              Yutuqlar
            </a>
            <a
              href="#aloqa"
              className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-cyan-300"
            >
              Aloqa
            </a>
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#aloqa"
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-cyan-400 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-cyan-300 whitespace-nowrap shrink-0"
            >
              Bog&apos;lanish
            </a>
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-[#111827] text-slate-200 md:hidden cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobil navigatsiya"
            className="border-t border-slate-800 bg-[#0B1120] px-6 py-4 md:hidden"
          >
            <div className="flex flex-col gap-3 text-sm font-medium text-slate-200">
              <a
                href="#asosiy"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-cyan-300"
              >
                Asosiy
              </a>
              <a
                href="#texnologiyalar"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-cyan-300"
              >
                Texnologiyalar
              </a>
              <a
                href="#yutuqlar"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-cyan-300"
              >
                Yutuqlar
              </a>
              <a
                href="#aloqa"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-cyan-300"
              >
                Aloqa
              </a>
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* Hero Split Section */}
        <section
          id="asosiy"
          className="mx-auto max-w-6xl px-6 pt-14 pb-16 lg:pt-20 lg:pb-20"
        >
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Typography & CTA */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-medium tracking-wider text-slate-400">
                Toshkent · O&apos;zbekiston · Shaxsiy Portfolio
              </p>

              <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                Saidaxmedov Abdulboriy
              </h1>

              <p className="mt-4 text-lg font-semibold text-cyan-400 drop-shadow-[0_0_18px_rgba(34,211,238,0.35)] sm:text-xl">
                Yosh Dasturchi &amp; IT Izlanuvchisi
              </p>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-[1.0625rem]">
                Assalomu alaykum! Men Saidaxmedov Abdulboriy, dasturlash va
                texnologiyalarga qiziquvchi yosh dasturchiman. Kelajakda IT
                sohasida yirik loyihalar yaratishni maqsad qilganman.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#aloqa"
                  className="inline-flex min-h-11 items-center justify-center rounded-lg bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_24px_-4px_rgba(34,211,238,0.45)] transition-all duration-150 hover:bg-cyan-300 whitespace-nowrap shrink-0"
                >
                  Bog&apos;lanish
                </a>
                <a
                  href="#loyihalar"
                  className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-700 bg-[#0F172A] px-6 py-3 text-sm font-semibold text-slate-100 transition-all duration-150 hover:border-cyan-400/70 hover:text-cyan-300 whitespace-nowrap shrink-0"
                >
                  Loyihalarim
                </a>
              </div>
            </div>

            {/* Right Column: Framed Portrait */}
            <div className="lg:col-span-5 flex items-stretch">
              <div className="relative w-full overflow-hidden rounded-2xl border border-cyan-400/60 bg-[#0F172A] p-2 shadow-[0_0_50px_-10px_rgba(34,211,238,0.42)]">
                <PortfolioImage
                  src={HERO_PORTRAIT_URL}
                  alt="Saidaxmedov Abdulboriy zamonaviy texnologiya ofisida noutbuk yonida o'tirgan portreti"
                  titleFallback="Saidaxmedov Abdulboriy"
                  className="aspect-[4/3] w-full rounded-xl lg:h-full lg:aspect-auto"
                />
              </div>
            </div>
          </div>

          {/* Full-width 4-column overview strip below Hero Split */}
          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-b border-slate-800/80 py-7 sm:grid-cols-4">
            <div className="sm:border-r sm:border-slate-800/80 sm:pr-6">
              <p className="font-display text-2xl font-bold tabular-nums text-white">
                6+
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Texnologiya va dasturlash vositalari
              </p>
            </div>
            <div className="sm:border-r sm:border-slate-800/80 sm:pr-6">
              <p className="font-display text-2xl font-bold tabular-nums text-cyan-400">
                1-O&apos;rin
              </p>
              <p className="mt-1 text-xs text-slate-400">
                IT Innovatsiya Tanlovi g&apos;olibi
              </p>
            </div>
            <div className="sm:border-r sm:border-slate-800/80 sm:pr-6">
              <p className="font-display text-2xl font-bold tabular-nums text-white">
                3
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Respublika va STEM yutuqlari
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold tabular-nums text-white">
                2025
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Algoritmlar va muhandislik yo&apos;nalishi
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Learned Technologies */}
        <section
          id="texnologiyalar"
          className="mx-auto max-w-6xl px-6 py-16 lg:py-20"
        >
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              O&apos;RGANGAN TEXNOLOGIYALARIM &amp; VOSITALARIM
            </h2>
          </div>

          {/* 6 Horizontal Sleek Technology Cards with Minimal Labels */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {TECH_SKILLS.map((skill) => {
              const isSelected = selectedTech?.id === skill.id;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() =>
                    setSelectedTechId((current) =>
                      current === skill.id ? null : skill.id,
                    )
                  }
                  className={`group flex flex-col items-center rounded-xl border px-4 py-6 text-center transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? 'border-cyan-400/65 bg-[#131D33] shadow-[0_0_24px_-8px_rgba(34,211,238,0.28)]'
                      : 'border-slate-800 bg-[#0F172A]/90 hover:-translate-y-0.5 hover:border-cyan-400/40'
                  }`}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#0B1120] border border-slate-800/90 p-2.5 transition-transform duration-150 group-hover:scale-105">
                    <TechLogo id={skill.id} className="h-9 w-9" />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-white">
                    {skill.name}
                  </h3>
                </button>
              );
            })}
          </div>

          {/* Optional Expanded Detail Bar when a Technology Card is clicked */}
          {selectedTech && (
            <div className="mt-6 grid grid-cols-1 gap-6 rounded-xl border border-cyan-400/35 bg-[#0F172A]/95 p-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <TechLogo id={selectedTech.id} className="h-8 w-8 shrink-0" />
                    <div>
                      <h3 className="text-base font-semibold text-white">
                        {selectedTech.name}
                      </h3>
                      <p className="text-xs text-cyan-400">
                        {selectedTech.focusArea}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedTechId(null)}
                    aria-label="Yopish"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-[#0B1120] text-slate-400 hover:text-white cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {selectedTech.description}
                </p>
              </div>
              <div className="lg:col-span-6">
                <pre className="overflow-x-auto rounded-lg border border-slate-800/90 bg-[#070C17] p-4 font-mono text-xs leading-relaxed text-cyan-100">
                  <code>{selectedTech.codeSample}</code>
                </pre>
              </div>
            </div>
          )}
        </section>

        {/* Section 3: Achievements */}
        <section
          id="yutuqlar"
          className="mx-auto max-w-6xl px-6 py-16 lg:py-20 border-t border-slate-800/80"
        >
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              ERISHGAN YUTUQLARIM
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ACHIEVEMENTS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveAchievement(item)}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A] text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-cyan-400/50 cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <PortfolioImage
                    src={item.image}
                    alt={item.imageAlt}
                    titleFallback={item.title}
                    className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>

                <div className="px-5 py-4">
                  <h3 className="text-base font-semibold text-white group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Projects & Genie 4 Interactive World Studio */}
        <GenieWorldStudio />
      </main>

      {/* Footer Contact Section */}
      <footer
        id="aloqa"
        className="border-t border-slate-800/80 bg-[#070C17]/90"
      >
        <div className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
          <div>
            <p className="text-xs font-medium tracking-wider text-cyan-400">
              Hamkorlik va Savollar
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              MEN BILAN BOG&apos;LANISH
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CONTACT_CARDS.map((card) => {
              const isCopied = copiedId === card.id;
              return (
                <div
                  key={card.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0F172A] p-6 transition-colors hover:border-cyan-400/45"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                      {card.id === 'telegram' && (
                        <TelegramIcon className="h-5 w-5" />
                      )}
                      {card.id === 'instagram' && (
                        <InstagramIcon className="h-5 w-5" />
                      )}
                      {card.id === 'phone' && <Phone className="h-5 w-5" />}
                    </div>

                    <button
                      type="button"
                      onClick={() => void handleCopy(card.id, card.value)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-800 bg-[#0B1120] px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-white cursor-pointer"
                      aria-label={`${card.label} nusxalash`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-cyan-400" />
                          <span className="text-cyan-300">Nusxalandi</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Nusxalash</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="mt-6">
                    <p className="text-xs font-medium text-slate-400">
                      {card.label}
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold text-white tabular-nums break-all">
                      {card.value}
                    </p>
                  </div>

                  <a
                    href={card.href}
                    target={card.id === 'phone' ? undefined : '_blank'}
                    rel={
                      card.id === 'phone' ? undefined : 'noopener noreferrer'
                    }
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <span>{card.actionLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              );
            })}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p>© 2026 Saidaxmedov Abdulboriy · Yosh Dasturchi Portfeli</p>
            <div className="flex items-center gap-6">
              <a href="#asosiy" className="hover:text-slate-200">
                Asosiy
              </a>
              <a href="#texnologiyalar" className="hover:text-slate-200">
                Texnologiyalar
              </a>
              <a href="#yutuqlar" className="hover:text-slate-200">
                Yutuqlar
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Achievement Lightbox Modal */}
      {activeAchievement && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="achievement-modal-title"
          onClick={() => setActiveAchievement(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-800 bg-[#0F172A] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveAchievement(null)}
              aria-label="Yopish"
              className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-950/85 text-slate-200 hover:border-cyan-400 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-[16/10] w-full overflow-hidden">
              <PortfolioImage
                src={activeAchievement.image}
                alt={activeAchievement.imageAlt}
                titleFallback={activeAchievement.title}
                className="h-full w-full"
              />
            </div>

            <div className="p-6">
              <p className="text-xs text-cyan-400 tabular-nums">
                {activeAchievement.event} · {activeAchievement.location} ·{' '}
                {activeAchievement.year}
              </p>
              <h3
                id="achievement-modal-title"
                className="mt-2 text-2xl font-bold text-white"
              >
                {activeAchievement.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {activeAchievement.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
