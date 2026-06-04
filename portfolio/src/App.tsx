import { useState, useRef, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, useScroll } from 'framer-motion';
import {
  ArrowUpRight,
  Download,
  Code2,
  Rocket,
  Sparkles,
  Brain,
  Layers,
  Zap,
  Mail,
  Globe,
  Share2,
} from 'lucide-react';
import {
  fetchHome,
  fetchAbout,
  fetchSkills,
  fetchProjects,
  fetchExperience,
  fetchContact,
  sendMessage,
} from './utils/api';
import { PORTFOLIO_SECTIONS, THEMES, FONTS, HERO_HEADLINE_FONT } from './constants/portfolio';
import { useThemeMode } from './hooks/useThemeMode';
import { useAppearance } from './hooks/useAppearance';
import { DEFAULT_PROJECTS } from './constants/images';
import { DEFAULT_SKILLS, DEFAULT_TRAITS } from './constants/defaults';
import AboutPortrait from './components/sections/AboutPortrait';
import TraitCard from './components/sections/TraitCard';
import SkillCategoryCard from './components/sections/SkillCategoryCard';
import { useIsTouchDevice } from './hooks/useMediaQuery';
import { SITE, HOME_DEFAULTS, ABOUT_DEFAULTS, CONTACT_DEFAULTS, SECTION_BADGES } from './constants/site';
import CustomCursor from './components/CustomCursor';
import PortfolioNav from './components/PortfolioNav';
import MobileDock from './components/MobileDock';
import MobileTechStrip from './components/MobileTechStrip';
import SectionBadge from './components/SectionBadge';
import ProjectCard from './components/ProjectCard';
import AboutSocialBar from './components/AboutSocialBar';
import SiteFooter from './components/SiteFooter';
import ScrollToTop from './components/ScrollToTop';
import { ActionButton, ActionLink } from './components/ui/ActionButton';
import { isValidUrl, normalizeUrl, mailtoLink, resolveMediaUrl } from './utils/links';
import ContactSocialBar from './components/ContactSocialBar';
import AdminDashboard from './pages/Admin/Dashboard';
import AdminLogin from './pages/Admin/Login';
import MouseSpotlight from './components/interactive/MouseSpotlight';
import ParallaxLayer from './components/interactive/ParallaxLayer';
import TiltCard from './components/interactive/TiltCard';

const HERO_PORTRAIT = 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&h=750&fit=crop&crop=faces&auto=format&q=80';

import type { LucideIcon } from 'lucide-react';

const IconMap: Record<string, LucideIcon> = {
  Code2, Rocket, Sparkles, Brain, Layers, Zap, Mail, Globe, Share2,
};

/* ─── Small utility components ─── */

const InputLike = ({ label, value, onChange, type = 'text' }: { label: string; value: string; onChange: (v: string) => void; type?: string }) => (
  <div>
    <label className="text-[10px] font-mono uppercase tracking-widest opacity-50">{label}</label>
    <input type={type} value={value} onChange={(e) => onChange(e.target.value)} required
      className="mt-1 w-full form-field border rounded-xl px-4 py-3 text-sm outline-none focus:border-indigo-500 touch-manipulation" />
  </div>
);

const TextAreaLike = ({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) => (
  <div>
    <label className="text-[10px] font-mono uppercase tracking-widest opacity-50">{label}</label>
    <textarea value={value} onChange={(e) => onChange(e.target.value)} required rows={4}
      className="mt-1 w-full form-field border rounded-xl px-4 py-3 text-sm outline-none focus:border-indigo-500 resize-none touch-manipulation" />
  </div>
);

/** 1 · Preloader — brief ring animation on first paint */
const Preloader = () => {
  const [gone, setGone] = useState(false);
  useEffect(() => { const t = setTimeout(() => setGone(true), 2000); return () => clearTimeout(t); }, []);
  if (gone) return null;
  return (
    <div className="preloader" aria-hidden>
      <div className="preloader-ring" />
    </div>
  );
};

/** 2 · Scroll progress bar */
const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  return <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress, width: '100%' }} />;
};

/** 3 · Noise texture overlay — subtle grain for depth */
const NoiseOverlay = () => (
  <svg className="noise-overlay" aria-hidden>
    <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" stitchTiles="stitch" /></filter>
    <rect width="100%" height="100%" filter="url(#grain)" />
  </svg>
);

/** 4 · Wave divider between sections */
const WaveDivider = ({ flip = false, isDark }: { flip?: boolean; isDark: boolean }) => (
  <div className={`section-divider ${flip ? 'rotate-180' : ''}`} aria-hidden>
    <svg viewBox="0 0 1440 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0,40 C360,0 720,60 1080,20 C1260,0 1380,30 1440,20 L1440,60 L0,60 Z"
        fill={isDark ? 'rgba(139,92,246,0.04)' : 'rgba(99,102,241,0.04)'} />
    </svg>
  </div>
);

/** 5 · Count-up number — animates when visible */
const CountUpStat = ({ value, label }: { value: string; label: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState('0');
  const numericMatch = value.match(/^(\d+)(.*)$/);
  const target = numericMatch ? parseInt(numericMatch[1], 10) : 0;
  const suffix = numericMatch ? numericMatch[2] : value;

  useEffect(() => {
    if (!target) { setDisplay(value); return; }
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        let start = 0;
        const duration = 1400;
        const step = (ts: number) => {
          if (!start) start = ts;
          const progress = Math.min((ts - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(eased * target) + suffix);
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        observer.disconnect();
      }
    }, { threshold: 0.4 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, suffix, value]);

  return (
    <div ref={ref}>
      <div className={`count-up font-futuristic text-lg sm:text-3xl font-bold tracking-tight truncate`}>{display}</div>
      <div className="text-[7px] sm:text-[10px] tracking-wide sm:tracking-[0.15em] font-mono mt-1 opacity-50 leading-[1.2] break-words hyphens-auto">{label}</div>
    </div>
  );
};

/** 6 · Split-text word reveal on scroll — uses framer-motion viewport detection */
const SplitReveal = ({ children, className = '', delay = 0, wordClass = '' }: { children: string; className?: string; delay?: number; wordClass?: string }) => {
  const words = children.split(' ');
  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          className={wordClass}
          initial={{ opacity: 0, y: '0.4em' }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ delay: delay + i * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: 'inline-block', willChange: 'transform, opacity' }}
        >
          {word}&nbsp;
        </motion.span>
      ))}
    </span>
  );
};

/** 7 · Marquee tech strip */
const MarqueeTechStrip = ({ items, isDark }: { items: { label: string }[]; isDark: boolean }) => {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden py-8 sm:py-10 relative">
      <div className="marquee-track items-center">
        {doubled.map((item, i) => (
          <span key={i} className={`mx-3 sm:mx-5 px-5 sm:px-6 py-2.5 rounded-full glass border text-xs sm:text-sm font-mono tracking-widest whitespace-nowrap shrink-0 ${isDark ? 'border-white/10 text-white/50' : 'border-slate-200 text-slate-500'}`}>
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
};

/* ─── Main portfolio content ─── */

const PortfolioContent = () => {
  const sections = PORTFOLIO_SECTIONS;
  const isTouch = useIsTouchDevice();
  const [activeSection, setActiveSection] = useState(0);
  const [homeData, setHomeData] = useState<any>(null);
  const [aboutData, setAboutData] = useState<any>(null);
  const [skillsData, setSkillsData] = useState<any[]>([]);
  const [projectData, setProjectData] = useState<any[]>([]);
  const [experienceData, setExperienceData] = useState<any[]>([]);
  const [contactData, setContactData] = useState<any>(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const containerRef = useRef<HTMLDivElement>(null);

  // Appearance from localStorage
  const { theme, fontIndex, isDark, toggleDark } = useAppearance();
  const currentTheme = THEMES[theme];
  const currentFont = FONTS[fontIndex];
  const tc = useThemeMode(isDark);

  useEffect(() => {
    document.documentElement.style.setProperty('--font-active', currentFont.family);
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', isDark ? '#02010A' : '#f4f6fb');
  }, [currentFont.family, isDark]);

  const scrollToSection = (index: number) => {
    setActiveSection(index);
    document.getElementById(sections[index].id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    const lastIdx = sections.length - 1;
    const observer = new IntersectionObserver(
      (entries) => {
        // Among all intersecting entries, pick the one closest to the top of viewport
        let best = -1;
        let bestTop = Infinity;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = sections.findIndex((s) => s.id === entry.target.id);
            if (idx !== -1) {
              const rect = entry.target.getBoundingClientRect();
              const dist = Math.abs(rect.top);
              if (dist < bestTop) {
                bestTop = dist;
                best = idx;
              }
            }
          }
        });
        if (best !== -1) setActiveSection(best);
      },
      { threshold: 0.08, rootMargin: '-10% 0px -30% 0px' }
    );
    sections.forEach((s) => { const el = document.getElementById(s.id); if (el) observer.observe(el); });

    // Scroll-based fallback: when near the bottom of the page, activate the last section
    const onScroll = () => {
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom < 200) {
        setActiveSection(lastIdx);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => { observer.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, [sections]);

  useEffect(() => {
    const load = async () => {
      try {
        const [home, about, skills, projects, experience, contact] = await Promise.all([
          fetchHome(), fetchAbout(), fetchSkills(), fetchProjects(), fetchExperience(), fetchContact(),
        ]);
        if (home) setHomeData(home);
        if (about) setAboutData(about);
        if (Array.isArray(skills) && skills.length) setSkillsData(skills);
        if (Array.isArray(projects) && projects.length) setProjectData(projects);
        if (Array.isArray(experience) && experience.length) setExperienceData(experience);
        if (contact) setContactData(contact);
      } catch { console.log('Using static fallback content'); }
    };
    load();
  }, []);

  const stats = Array.isArray(homeData?.stats) && homeData.stats.length ? homeData.stats : HOME_DEFAULTS.stats;

  const renderAboutHeadline = () => {
    const headline = aboutData?.headline || ABOUT_DEFAULTS.headline;
    const accent = aboutData?.headlineAccent || ABOUT_DEFAULTS.headlineAccent;
    if (/\s+OF\s*$/i.test(headline) && accent && !/^OF\b/i.test(accent.trim())) {
      const main = headline.replace(/\s+OF\s*$/i, '').trim();
      return (<><span className="headline-on-light">{main}</span><br /><span className="text-gradient-accent">OF {accent}</span></>);
    }
    return (<><span className="headline-on-light">{headline}</span><br /><span className="text-gradient-accent">{accent}</span></>);
  };

  const techStack = homeData?.techStack || [
    { icon: 'Code2', label: 'REACT', top: '10%', right: '5%', delay: 0 },
    { icon: 'Zap', label: 'NEXT.JS', top: '45%', right: '0%', delay: 0.2 },
    { icon: 'Sparkles', label: 'THREE.JS', top: '75%', right: '15%', delay: 0.4 },
    { icon: 'Layers', label: 'TYPESCRIPT', top: '20%', left: '0%', delay: 0.1 },
    { icon: 'Rocket', label: 'WEBGL', top: '60%', left: '-5%', delay: 0.3 },
  ];

  const contactEmail = contactData?.email || aboutData?.email || SITE.email;
  const cvUrl = homeData?.cvUrl;
  const hasCv = isValidUrl(cvUrl);
  const heroImage = resolveMediaUrl(homeData?.homeImage || aboutData?.image) || HERO_PORTRAIT;
  const scrollToContact = () => scrollToSection(5);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) return;
    setFormStatus('sending');
    try {
      const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 8000));
      await Promise.race([sendMessage(formState), timeout]);
      setFormState({ name: '', email: '', message: '' });
      setFormStatus('sent');
      setTimeout(() => setFormStatus('idle'), 4000);
    } catch {
      // Fallback: open mailto link so the user can still send their message
      window.location.href = `mailto:${contactEmail}?subject=Portfolio%20Message%20from%20${encodeURIComponent(formState.name)}&body=${encodeURIComponent(formState.message)}`;
      setFormStatus('error');
      setTimeout(() => setFormStatus('idle'), 6000);
    }
  };

  return (
    <div id="portfolio-root" data-theme={isDark ? 'dark' : 'light'}
      className={`${isTouch ? '' : 'custom-cursor-enabled'} min-h-screen w-full max-w-[100dvw] overflow-x-clip ${currentFont.class} transition-colors duration-700`}
      style={{ fontFamily: 'var(--font-active)' }}>
      <Preloader />
      <ScrollProgressBar />
      <NoiseOverlay />
      {!isDark && <div className="light-ambient" aria-hidden />}
      <CustomCursor theme={theme} isDark={isDark} />
      <MouseSpotlight color={tc.spotlight} />
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-[min(800px,120vw)] h-[min(800px,120vw)] rounded-full blur-[100px] sm:blur-[150px] ${tc.mesh} bg-gradient-to-br ${currentTheme.primary}`} />
      </div>

      <PortfolioNav
        sections={sections} activeSection={activeSection} onNavigate={scrollToSection}
        brand={homeData?.navbarBrand || SITE.brand} isDark={isDark} onToggleDark={toggleDark}
        tc={tc} accentGradient={currentTheme.primary}
      />

      <MobileDock sections={sections} activeIndex={activeSection} onNavigate={scrollToSection} isDark={isDark} />
      <ScrollToTop />

      {/* Desktop section rail */}
      <div className="fixed right-4 xl:right-8 top-1/2 -translate-y-1/2 z-40 hidden xl:block">
        <div className="flex flex-col gap-3">
          {sections.map((section, i) => (
            <motion.button key={section.id} type="button" onClick={() => scrollToSection(i)}
              className="group relative touch-manipulation" aria-label={section.label}
              whileHover={{ scale: 1.15 }} transition={{ type: 'spring', stiffness: 400, damping: 20 }} data-cursor="interactive">
              <motion.div className={`w-[2px] rounded-full transition-all ${activeSection === i ? `bg-gradient-to-b ${section.color}` : isDark ? 'bg-white/20' : 'bg-slate-300/80'}`}
                animate={{ height: activeSection === i ? 48 : 28 }} />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-medium tracking-widest whitespace-nowrap glass px-3 py-2 rounded-xl pointer-events-none">
                {section.label}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <main ref={containerRef} className="relative z-10 w-full min-w-0 max-w-full overflow-x-clip pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0 perspective-section">

        {/* ══════ HOME ══════ */}
        <section id="home" className="home-hero-section min-h-[100dvh] flex items-center section-pad pt-20 sm:pt-24 lg:pt-20 relative overflow-x-clip">
          {/* Framing Lines */}
          <div className="home-frame-container">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="frame-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.8)" />
                  <stop offset="50%" stopColor="rgba(168,85,247,0.6)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0.8)" />
                </linearGradient>
              </defs>
              {/* Top left to bottom left */}
              <path className="frame-line" d="M 60 60 L 60 840" />
              {/* Top right to bottom right */}
              <path className="frame-line" d="M 1380 60 L 1380 840" />
              {/* Top left to top right */}
              <path className="frame-line" d="M 60 60 L 1380 60" />
              {/* Bottom left to bottom right */}
              <path className="frame-line" d="M 60 840 L 1380 840" />
              {/* Diagonal accent - top left corner detail */}
              <path className="frame-line frame-line-delayed" d="M 60 60 L 120 120" />
              {/* Diagonal accent - bottom right corner detail */}
              <path className="frame-line frame-line-delayed" d="M 1320 780 L 1380 840" />
            </svg>
            {/* Corner brackets */}
            <div className="corner-bracket top-left" />
            <div className="corner-bracket top-right" />
            <div className="corner-bracket bottom-left" />
            <div className="corner-bracket bottom-right" />
            {/* Floating particles */}
            <div className="home-particle" style="top: 15%; left: 10%; animation-delay: 0s;" />
            <div className="home-particle" style="top: 30%; left: 85%; animation-delay: 1s;" />
            <div className="home-particle" style="top: 60%; left: 15%; animation-delay: 2s;" />
            <div className="home-particle" style="top: 75%; left: 80%; animation-delay: 3s;" />
            <div className="home-particle" style="top: 45%; left: 5%; animation-delay: 4s;" />
            <div className="home-particle" style="top: 85%; left: 25%; animation-delay: 5s;" />
          </div>
          {/* Scan line effect */}
          <div className="home-scan-line" />
          <div className="section-container home-hero-grid grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center justify-items-center min-w-0">
            {/* Left — introduction */}
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.7 }} className="home-hero-copy z-20 w-full min-w-0 max-w-full lg:max-w-none order-2 lg:order-1">
              {/* 8 · Availability badge with pulse */}
              <div className="home-hero-badge flex items-center gap-3">
                <SectionBadge dotClass="bg-emerald-400 avail-dot">{SECTION_BADGES.home}</SectionBadge>
              </div>
              <h1 className="home-hero-title hero-headline text-[clamp(3.2rem,11vw,6.5rem)] leading-[0.86] mt-5 sm:mt-8 mb-4 sm:mb-6 uppercase break-words"
                style={{ fontFamily: HERO_HEADLINE_FONT }}>
                <SplitReveal delay={0.2} className="home-title-solid">{homeData?.title || HOME_DEFAULTS.title}</SplitReveal>
                <br />
                <SplitReveal delay={0.5} wordClass="home-title-neon">{homeData?.subtitle || HOME_DEFAULTS.subtitle}</SplitReveal>
              </h1>
              <motion.p initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="home-hero-description text-sm sm:text-lg lg:text-xl leading-relaxed max-w-full lg:max-w-lg mb-5 sm:mb-10 font-light text-left hyphens-auto">
                {homeData?.description || HOME_DEFAULTS.description}
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: 1, duration: 0.5 }} className="home-hero-actions flex flex-col gap-3 w-full max-w-full sm:flex-row sm:flex-wrap sm:gap-4 items-start sm:items-center">
                <ActionButton variant="primary" className="home-hero-cta home-hero-cta-primary home-glow-btn" onClick={() => scrollToSection(3)}
                  icon={<ArrowUpRight size={16} className="shrink-0" />}>
                  {homeData?.ctaPrimary || HOME_DEFAULTS.ctaPrimary}
                </ActionButton>
                {hasCv ? (
                  <ActionLink variant="secondary" href={normalizeUrl(cvUrl!)} download external={false}
                    className="home-hero-cta home-hero-cta-secondary home-glow-btn-secondary" icon={<Download size={16} className="shrink-0" />}>
                    {homeData?.ctaSecondary || HOME_DEFAULTS.ctaSecondary}
                  </ActionLink>
                ) : (
                  <ActionButton variant="secondary" className="home-hero-cta home-hero-cta-secondary home-glow-btn-secondary" onClick={scrollToContact} icon={<Mail size={16} className="shrink-0" />}>
                    {homeData?.ctaSecondary || 'GET IN TOUCH'}
                  </ActionButton>
                )}
              </motion.div>
              {/* 5 · Count-up stats */}
              <div className="home-hero-stats grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 w-full min-w-0 mt-8 sm:mt-16">
                {stats.map((stat: { value: string; label: string }) => (
                  <TiltCard key={stat.label} intensity={6} className="min-w-0">
                    <div className={`glass rounded-2xl sm:rounded-3xl p-3 sm:p-5 text-center sm:text-left border min-w-0 home-stat-card ${tc.border}`}>
                      <CountUpStat value={stat.value} label={stat.label} />
                    </div>
                  </TiltCard>
                ))}
              </div>
              <MobileTechStrip techStack={techStack} iconMap={IconMap} />
            </motion.div>

            {/* Right — professional portrait */}
            <motion.div initial={{ opacity: 0, x: 40, scale: 0.96 }} whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="home-portrait-wrap relative flex w-full items-center justify-center order-1 lg:order-2">
              <ParallaxLayer depth={0.015} className="home-portrait-shell w-full max-w-[420px] sm:max-w-[480px] mx-auto">
                <div className="home-portrait-lines" aria-hidden />
                <div className="hero-portrait-frame home-portrait-image portrait-frame home-portrait-glow aspect-[4/5] w-full">
                  <img src={heroImage} alt="Professional portrait"
                    className="w-full h-full object-cover" loading="eager" />
                </div>
                {/* Floating accent cards around the portrait */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}
                  className={`home-floating-card home-role-card absolute -bottom-4 -left-6 glass rounded-2xl px-5 py-3 border ${tc.border} shadow-xl`}>
                  <div className="text-xs font-mono tracking-widest opacity-50">ROLE</div>
                  <div className="text-sm font-semibold mt-0.5">{aboutData?.role || SITE.role}</div>
                </motion.div>
                <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }}
                  className={`home-floating-card home-work-card absolute -top-3 -right-4 glass rounded-2xl px-4 py-2.5 border ${tc.border} shadow-xl`}>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 avail-dot" />
                    <span className="text-xs font-mono tracking-wider">OPEN TO WORK</span>
                  </div>
                </motion.div>
              </ParallaxLayer>
            </motion.div>
          </div>
        </section>

        {/* 7 · Marquee tech strip */}
        <MarqueeTechStrip items={techStack} isDark={isDark} />

        {/* 9 · Gradient rule */}
        <hr className="gradient-rule mx-auto w-3/4" />

        <WaveDivider isDark={isDark} />

        {/* ══════ ABOUT ══════ */}
        <section id="about" className="min-h-0 lg:min-h-screen flex items-center section-pad relative">
          <div className="absolute left-0 top-1/3 w-72 h-72 bg-violet-600/20 blur-[120px] rounded-full pointer-events-none" aria-hidden />
          <div className="section-container max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center relative">
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="lg:col-span-5 w-full max-w-md mx-auto lg:mx-0">
              <AboutPortrait src={aboutData?.image} caption={aboutData?.imageCaption} subcaption={aboutData?.imageSubcaption} />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="lg:col-span-7 w-full max-w-2xl mx-auto lg:mx-0 space-y-6 sm:space-y-8">
              <SectionBadge dotClass="bg-violet-400">{aboutData?.badge || SECTION_BADGES.about}</SectionBadge>
              <h2 className="text-3xl sm:text-5xl lg:text-7xl font-black tracking-tighter uppercase leading-[0.95]">
                {renderAboutHeadline()}
              </h2>
              <p className={`text-base sm:text-lg lg:text-xl font-light leading-relaxed max-w-xl text-left lg:text-justify hyphens-auto ${tc.textMuted}`}>
                {aboutData?.bio || ABOUT_DEFAULTS.bio}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {(Array.isArray(aboutData?.traits) && aboutData.traits.length ? aboutData.traits : DEFAULT_TRAITS).map((item: any, i: number) => {
                  const TraitIcon = (IconMap[item.icon] || Code2) as LucideIcon;
                  return (
                    <motion.div key={item.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="card-rise" style={{ animationDelay: `${i * 0.12}s` }}>
                      <TraitCard icon={TraitIcon} iconKey={item.icon} label={item.label} desc={item.desc} />
                    </motion.div>
                  );
                })}
              </div>
              <AboutSocialBar about={aboutData} />
            </motion.div>
          </div>
        </section>

        <WaveDivider isDark={isDark} flip />
        <hr className="gradient-rule mx-auto w-1/2" />

        {/* ══════ SKILLS ══════ */}
        <section id="skills" className="min-h-0 lg:min-h-screen section-pad relative">
          <div className="section-container">
            <div className="text-center mb-12 sm:mb-20 space-y-3 sm:space-y-4">
              <SectionBadge dotClass="bg-cyan-500">{SECTION_BADGES.skills}</SectionBadge>
              <h2 className="text-3xl sm:text-5xl lg:text-7xl font-black tracking-tighter uppercase leading-[0.95]">
                <SplitReveal>TECHNICAL</SplitReveal>{' '}
                <SplitReveal delay={0.15} wordClass="text-gradient-warm">SKILLS</SplitReveal>
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {(Array.isArray(skillsData) && skillsData.length ? skillsData : DEFAULT_SKILLS).map((cat: any, i: number) => (
                <motion.div key={cat._id || cat.category} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.12, duration: 0.6 }}>
                  <SkillCategoryCard category={cat.category} icon={cat.icon} skills={cat.skills || []}
                    gradient={cat.gradient} glow={cat.glow} ring={cat.ring} />
                </motion.div>
              ))}
            </div>
            <div className="mt-10 text-center">
              <ActionButton variant="secondary" onClick={() => scrollToSection(3)} icon={<ArrowUpRight size={16} />}>
                Explore my work
              </ActionButton>
            </div>
          </div>
        </section>

        <WaveDivider isDark={isDark} />

        {/* ══════ PROJECTS ══════ */}
        <section id="projects" className="section-pad">
          <div className="section-container">
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-6 mb-12 sm:mb-20">
              <div className="space-y-3 sm:space-y-4">
                <SectionBadge dotClass="bg-amber-500">{SECTION_BADGES.projects}</SectionBadge>
                <h2 className="text-3xl sm:text-5xl lg:text-7xl font-black tracking-tighter uppercase">
                  <SplitReveal>SELECTED WORK</SplitReveal>
                </h2>
              </div>
              <p className="max-w-md text-sm opacity-50 font-light leading-relaxed lg:mb-4 text-left lg:text-justify">
                Academic and personal projects — full-stack apps, APIs, and interfaces.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
              {(Array.isArray(projectData) && projectData.length > 0 ? projectData : DEFAULT_PROJECTS).map((project: any, i: number) => (
                <motion.div key={project._id || i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.55 }}>
                  <ProjectCard project={project} index={i} onRequestContact={scrollToContact} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <hr className="gradient-rule mx-auto w-2/3" />
        <WaveDivider isDark={isDark} flip />

        {/* ══════ EXPERIENCE ══════ */}
        <section id="experience" className="section-pad relative">
          <div className="section-container max-w-6xl">
            <div className="text-center mb-14 sm:mb-24 space-y-3 sm:space-y-4">
              <SectionBadge dotClass="bg-emerald-600">{SECTION_BADGES.experience}</SectionBadge>
              <h2 className="text-3xl sm:text-5xl lg:text-7xl font-black tracking-tighter uppercase">
                <SplitReveal>WORK EXPERIENCE</SplitReveal>
              </h2>
            </div>
            <div className="relative space-y-12 sm:space-y-16 lg:space-y-24">
              <div className={`absolute left-4 lg:left-1/2 top-0 bottom-0 w-px lg:-translate-x-1/2 ${isDark ? 'bg-white/10' : 'bg-slate-300/80'}`} />
              {(Array.isArray(experienceData) && experienceData.length ? experienceData : [{ company: 'Tech Intern — Web Team', role: 'FRONTEND DEVELOPER INTERN', year: '2024 — PRESENT', gradient: 'from-violet-600 to-fuchsia-600', description: 'Built React dashboards, integrated REST APIs, and improved performance for internal tools.', stats: [{ label: 'FEATURES', value: '12+' }, { label: 'TEAM', value: 'AGILE' }, { label: 'STACK', value: 'REACT' }] }]).map((job: any, i: number) => (
                <motion.div key={job._id || i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  className={`relative pl-10 lg:pl-0 grid lg:grid-cols-2 gap-6 lg:gap-12 items-start lg:items-center ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                  <div className={`hidden lg:block absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full glass border-2 top-8 ${tc.borderStrong}`} />
                  <div className={`absolute left-2.5 lg:hidden top-2 w-3 h-3 rounded-full bg-indigo-500 border-2 ${tc.experienceDot}`} />
                  <div className="space-y-4 sm:space-y-6">
                    <div className="inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 rounded-full glass font-mono text-[10px] sm:text-xs tracking-widest">{job.duration || job.year}</div>
                    <h3 className="text-2xl sm:text-3xl font-bold">{job.company}</h3>
                    <div className={`text-lg sm:text-xl font-medium bg-gradient-to-r ${job.gradient || 'from-violet-600 to-fuchsia-600'} bg-clip-text text-transparent`}>{job.role}</div>
                    <p className="opacity-60 leading-relaxed font-light text-sm sm:text-base text-left lg:text-justify hyphens-auto">{job.description}</p>
                  </div>
                  <TiltCard intensity={7}>
                    <div className={`p-1 rounded-3xl sm:rounded-[40px] bg-gradient-to-br to-transparent ${isDark ? 'from-white/10' : 'from-slate-200/80'}`}>
                      <div className="p-5 sm:p-8 rounded-[22px] sm:rounded-[39px] glass grid grid-cols-3 gap-3 sm:gap-6 text-center">
                        {(Array.isArray(job.stats) && job.stats.length ? job.stats : [{ label: 'SUCCESS', value: '100%' }, { label: 'IMPACT', value: '+100%' }, { label: 'SCALE', value: '1M+' }]).map((st: any) => (
                          <div key={st.label}><div className="text-lg sm:text-2xl font-bold">{st.value}</div><div className="text-[9px] sm:text-[10px] opacity-40 font-mono">{st.label}</div></div>
                        ))}
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <WaveDivider isDark={isDark} />

        {/* ══════ CONTACT ══════ */}
        <section id="contact" className="min-h-0 lg:min-h-screen flex items-center section-pad">
          <div className="section-container max-w-5xl w-full text-center space-y-10 sm:space-y-16">
            <div className="space-y-4 sm:space-y-8">
              <SectionBadge dotClass="bg-indigo-500 animate-pulse">{contactData?.badge || SECTION_BADGES.contact}</SectionBadge>
              <h2 className="text-[clamp(2rem,12vw,9rem)] font-black tracking-tighter uppercase leading-[0.85]">
                <SplitReveal>{contactData?.title || CONTACT_DEFAULTS.title}</SplitReveal>
                <br />
                <SplitReveal delay={0.2} wordClass="bg-gradient-to-r from-indigo-500 via-purple-600 to-fuchsia-600 bg-clip-text text-transparent">{contactData?.titleAccent || CONTACT_DEFAULTS.titleAccent}</SplitReveal>
              </h2>
              <p className="text-base sm:text-lg lg:text-xl opacity-60 font-light max-w-2xl mx-auto px-2 text-left lg:text-justify hyphens-auto">
                {contactData?.description || CONTACT_DEFAULTS.description}
              </p>
            </div>
            <div className="flex flex-col items-center justify-center gap-5 px-2 w-full max-w-lg mx-auto">
              <ActionLink variant="primary" glowClass={`text-lg sm:text-xl ${currentTheme.glow}`}
                href={mailtoLink(contactEmail) || `mailto:${contactEmail}`} external={false}
                icon={<Mail size={20} className="shrink-0" />} className="!py-5 sm:!py-6">
                {contactData?.ctaText || CONTACT_DEFAULTS.ctaText}
              </ActionLink>
              <ContactSocialBar contactData={contactData} aboutData={aboutData} />
            </div>
            <div className={`w-full max-w-xl mx-auto relative`}>
              <form onSubmit={handleContactSubmit}
                className={`w-full text-left space-y-4 glass p-5 sm:p-8 rounded-3xl sm:rounded-[32px] box-border border form-field ${tc.border}`}>
                <InputLike label="Name" value={formState.name} onChange={(v) => setFormState({ ...formState, name: v })} />
                <InputLike label="Email" value={formState.email} onChange={(v) => setFormState({ ...formState, email: v })} type="email" />
                <TextAreaLike label="Message" value={formState.message} onChange={(v) => setFormState({ ...formState, message: v })} />
                <button type="submit" disabled={formStatus === 'sending'}
                  className={`w-full inline-flex items-center justify-center gap-2 font-semibold px-8 py-4 rounded-2xl sm:rounded-full text-sm bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg touch-manipulation transition-all disabled:opacity-50 disabled:cursor-not-allowed ${currentTheme.glow}`}>
                  <Mail size={18} className="shrink-0" />
                  <span>{formStatus === 'sending' ? 'SENDING…' : formStatus === 'sent' ? 'MESSAGE SENT ✓' : 'SEND MESSAGE'}</span>
                </button>
                {formStatus === 'error' && <p className="text-red-400 text-sm text-center">Could not send — opening your email app instead…</p>}
                {formStatus === 'sent' && <p className="text-emerald-400 text-sm text-center">Thanks! Your message has been sent.</p>}
              </form>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-4 sm:pt-12">
              {(Array.isArray(contactData?.stats) && contactData.stats.length ? contactData.stats : [{ label: 'RESPONSE', value: '< 24H', icon: 'Zap' }, { label: 'LOCATION', value: 'REMOTE', icon: 'Globe' }, { label: 'STATUS', value: 'OPEN', icon: 'Sparkles' }]).map((item: any, i: number) => {
                const StatIcon = IconMap[item.icon] || Zap;
                return (
                  <motion.div key={item.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.12 }}>
                    <TiltCard intensity={8}>
                      <div className={`p-6 sm:p-10 rounded-3xl sm:rounded-[40px] glass space-y-3 sm:space-y-4 border h-full ${tc.border}`}>
                        <StatIcon size={28} className="mx-auto opacity-50" />
                        <div className="text-xl sm:text-2xl font-bold uppercase">{item.value}</div>
                        <div className="text-[10px] font-mono opacity-40 tracking-widest">{item.label}</div>
                      </div>
                    </TiltCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter sections={sections} onNavigate={scrollToSection} accentGradient={currentTheme.primary}
        brand={homeData?.navbarBrand || SITE.brand} email={contactEmail} tc={tc} />
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PortfolioContent />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/*" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}
