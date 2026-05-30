import { useState, useRef, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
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
import { isValidUrl, normalizeUrl, mailtoLink } from './utils/links';
import ContactSocialBar from './components/ContactSocialBar';
import AdminDashboard from './pages/Admin/Dashboard';
import MouseSpotlight from './components/interactive/MouseSpotlight';
import ParallaxLayer from './components/interactive/ParallaxLayer';
import TiltCard from './components/interactive/TiltCard';
import Magnetic from './components/interactive/Magnetic';

const IconMap: Record<string, React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>> = {
  Code2,
  Rocket,
  Sparkles,
  Brain,
  Layers,
  Zap,
  Mail,
  Globe,
  Share2,
};

const InputLike = ({
  label,
  value,
  onChange,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) => (
  <div>
    <label className="text-[10px] font-mono uppercase tracking-widest opacity-50">{label}</label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required
      className="mt-1 w-full form-field border rounded-xl px-4 py-3 text-sm outline-none focus:border-indigo-500 touch-manipulation"
    />
  </div>
);

const TextAreaLike = ({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) => (
  <div>
    <label className="text-[10px] font-mono uppercase tracking-widest opacity-50">{label}</label>
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required
      rows={4}
      className="mt-1 w-full form-field border rounded-xl px-4 py-3 text-sm outline-none focus:border-indigo-500 resize-none touch-manipulation"
    />
  </div>
);

const PortfolioContent = () => {
  const sections = PORTFOLIO_SECTIONS;
  const isTouch = useIsTouchDevice();
  const [activeSection, setActiveSection] = useState(0);
  const [theme, setTheme] = useState<keyof typeof THEMES>('cosmic');
  const [fontIndex, setFontIndex] = useState(1);
  const [isDark, setIsDark] = useState(true);
  const [homeData, setHomeData] = useState<any>(null);
  const [aboutData, setAboutData] = useState<any>(null);
  const [skillsData, setSkillsData] = useState<any[]>([]);
  const [projectData, setProjectData] = useState<any[]>([]);
  const [experienceData, setExperienceData] = useState<any[]>([]);
  const [contactData, setContactData] = useState<any>(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const containerRef = useRef<HTMLDivElement>(null);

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
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = sections.findIndex((s) => s.id === entry.target.id);
            if (index !== -1) setActiveSection(index);
          }
        });
      },
      { threshold: 0.25, rootMargin: '-15% 0px -35% 0px' }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sections]);

  useEffect(() => {
    const load = async () => {
      try {
        const [home, about, skills, projects, experience, contact] = await Promise.all([
          fetchHome(),
          fetchAbout(),
          fetchSkills(),
          fetchProjects(),
          fetchExperience(),
          fetchContact(),
        ]);
        if (home) setHomeData(home);
        if (about) setAboutData(about);
        if (skills?.length) setSkillsData(skills);
        if (projects?.length) setProjectData(projects);
        if (experience?.length) setExperienceData(experience);
        if (contact) setContactData(contact);
      } catch {
        console.log('Using static fallback content');
      }
    };
    load();
  }, []);

  const stats = homeData?.stats?.length ? homeData.stats : HOME_DEFAULTS.stats;

  const renderAboutHeadline = () => {
    const headline = aboutData?.headline || ABOUT_DEFAULTS.headline;
    const accent = aboutData?.headlineAccent || ABOUT_DEFAULTS.headlineAccent;
    if (/\s+OF\s*$/i.test(headline) && accent && !/^OF\b/i.test(accent.trim())) {
      const main = headline.replace(/\s+OF\s*$/i, '').trim();
      return (
        <>
          <span className="headline-on-light">{main}</span>
          <br />
          <span className="text-gradient-accent">OF {accent}</span>
        </>
      );
    }
    return (
      <>
        <span className="headline-on-light">{headline}</span>
        <br />
        <span className="text-gradient-accent">{accent}</span>
      </>
    );
  };

  const techStack =
    homeData?.techStack || [
      { icon: 'Code2', label: 'REACT', top: '10%', right: '5%', delay: 0 },
      { icon: 'Zap', label: 'NEXT.JS', top: '45%', right: '0%', delay: 0.2 },
      { icon: 'Sparkles', label: 'THREE.JS', top: '75%', right: '15%', delay: 0.4 },
      { icon: 'Layers', label: 'TYPESCRIPT', top: '20%', left: '0%', delay: 0.1 },
      { icon: 'Rocket', label: 'WEBGL', top: '60%', left: '-5%', delay: 0.3 },
    ];

  const contactEmail = contactData?.email || aboutData?.email || SITE.email;
  const cvUrl = homeData?.cvUrl;
  const hasCv = isValidUrl(cvUrl);

  const scrollToContact = () => scrollToSection(5);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    try {
      await sendMessage(formState);
      setFormState({ name: '', email: '', message: '' });
      setFormStatus('sent');
    } catch {
      setFormStatus('error');
    }
  };

  return (
    <div
      id="portfolio-root"
      data-theme={isDark ? 'dark' : 'light'}
      className={`${isTouch ? '' : 'custom-cursor-enabled'} min-h-screen w-full max-w-[100dvw] overflow-x-clip ${currentFont.class} transition-colors duration-700`}
      style={{ fontFamily: 'var(--font-active)' }}
    >
      {!isDark && <div className="light-ambient" aria-hidden />}
      <CustomCursor theme={theme} isDark={isDark} />
      <MouseSpotlight color={tc.spotlight} />
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className={`absolute top-0 left-1/2 -translate-x-1/2 w-[min(800px,120vw)] h-[min(800px,120vw)] rounded-full blur-[100px] sm:blur-[150px] ${tc.mesh} bg-gradient-to-br ${currentTheme.primary}`}
        />
      </div>

      <PortfolioNav
        sections={sections}
        activeSection={activeSection}
        onNavigate={scrollToSection}
        brand={homeData?.navbarBrand || SITE.brand}
        isDark={isDark}
        onToggleDark={() => setIsDark(!isDark)}
        theme={theme}
        onThemeChange={setTheme}
        currentTheme={currentTheme}
        fontIndex={fontIndex}
        fontName={currentFont.name}
        onFontSelect={setFontIndex}
        tc={tc}
        accentGradient={currentTheme.primary}
      />

      <MobileDock sections={sections} activeIndex={activeSection} onNavigate={scrollToSection} isDark={isDark} />
      <ScrollToTop />

      {/* Desktop section rail */}
      <div className="fixed right-4 xl:right-8 top-1/2 -translate-y-1/2 z-40 hidden xl:block">
        <div className="flex flex-col gap-3">
          {sections.map((section, i) => (
            <motion.button
              key={section.id}
              type="button"
              onClick={() => scrollToSection(i)}
              className="group relative touch-manipulation"
              aria-label={section.label}
              whileHover={{ scale: 1.15 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              data-cursor="interactive"
            >
              <motion.div
                className={`w-[2px] rounded-full transition-all ${
                  activeSection === i ? `bg-gradient-to-b ${section.color}` : isDark ? 'bg-white/20' : 'bg-slate-300/80'
                }`}
                animate={{ height: activeSection === i ? 48 : 28 }}
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-medium tracking-widest whitespace-nowrap glass px-3 py-2 rounded-xl pointer-events-none">
                {section.label}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <main
        ref={containerRef}
        className="relative z-10 w-full min-w-0 max-w-full overflow-x-clip pb-[calc(4.5rem+env(safe-area-inset-bottom))] lg:pb-0 perspective-section"
      >
        {/* HOME */}
        <section
          id="home"
          className="min-h-[100dvh] flex items-center section-pad pt-24 sm:pt-28 lg:pt-20 relative overflow-x-clip"
        >
          <div className="section-container grid lg:grid-cols-2 gap-10 lg:gap-16 items-center min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="z-20 w-full min-w-0 max-w-full"
            >
              <SectionBadge dotClass="bg-emerald-400 animate-pulse">
                {SECTION_BADGES.home}
              </SectionBadge>
              <h1
                className="hero-headline text-[clamp(2rem,9vw,6.5rem)] leading-[0.92] mt-5 sm:mt-8 mb-4 sm:mb-6 uppercase break-words"
                style={{ fontFamily: HERO_HEADLINE_FONT }}
              >
                {homeData?.title || HOME_DEFAULTS.title}
                <br />
                <span
                  className={`hero-headline bg-gradient-to-r ${currentTheme.primary} bg-clip-text text-transparent`}
                >
                  {homeData?.subtitle || HOME_DEFAULTS.subtitle}
                </span>
              </h1>
              <p className="text-sm sm:text-lg lg:text-xl leading-relaxed max-w-lg mb-5 sm:mb-10 opacity-70 font-light">
                {homeData?.description || HOME_DEFAULTS.description}
              </p>
              <div className="flex flex-col gap-2.5 w-full max-w-full sm:flex-row sm:flex-wrap sm:gap-3">
                <ActionButton
                  variant="primary"
                  glowClass={currentTheme.glow}
                  onClick={() => scrollToSection(3)}
                  icon={<ArrowUpRight size={16} className="shrink-0" />}
                >
                  {homeData?.ctaPrimary || HOME_DEFAULTS.ctaPrimary}
                </ActionButton>
                {hasCv ? (
                  <ActionLink
                    variant="secondary"
                    href={normalizeUrl(cvUrl!)}
                    download
                    external={false}
                    icon={<Download size={16} className="shrink-0" />}
                  >
                    {homeData?.ctaSecondary || HOME_DEFAULTS.ctaSecondary}
                  </ActionLink>
                ) : (
                  <ActionButton
                    variant="secondary"
                    onClick={scrollToContact}
                    icon={<Mail size={16} className="shrink-0" />}
                  >
                    {homeData?.ctaSecondary || 'GET IN TOUCH'}
                  </ActionButton>
                )}
              </div>
              <div className="grid grid-cols-3 gap-2 sm:gap-4 w-full min-w-0 mt-8 sm:mt-16">
                {stats.map((stat: { value: string; label: string }) => (
                  <TiltCard key={stat.label} intensity={6} className="min-w-0">
                    <div className={`glass rounded-2xl sm:rounded-3xl p-3 sm:p-5 text-center sm:text-left border min-w-0 ${tc.border}`}>
                      <div className="font-futuristic text-lg sm:text-3xl font-bold tracking-tight truncate">
                        {stat.value}
                      </div>
                      <div className="text-[7px] sm:text-[10px] tracking-wide sm:tracking-[0.15em] font-mono mt-1 opacity-50 leading-[1.2] break-words hyphens-auto">
                        {stat.label}
                      </div>
                    </div>
                  </TiltCard>
                ))}
              </div>
              <MobileTechStrip techStack={techStack} iconMap={IconMap} />
            </motion.div>

            <div className="relative h-[320px] sm:h-[480px] lg:h-[600px] hidden lg:flex items-center justify-center">
              {techStack.map((tech: any, i: number) => {
                const Icon = IconMap[tech.icon] || Code2;
                return (
                  <ParallaxLayer
                    key={tech.label}
                    depth={0.03 + i * 0.008}
                    className="absolute"
                    style={{
                      top: tech.top,
                      right: tech.right,
                      left: tech.left,
                    }}
                  >
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + (tech.delay || 0), type: 'spring' }}
                      whileHover={{ scale: 1.08, rotate: 2 }}
                      className={`glass p-4 rounded-3xl animate-float border cursor-default ${tc.border}`}
                      style={{ animationDelay: `${i * 0.5}s` }}
                    >
                      <Icon size={20} className={tc.textMuted} strokeWidth={1.5} />
                      <div className="text-[10px] font-mono mt-2 tracking-wider">{tech.label}</div>
                    </motion.div>
                  </ParallaxLayer>
                );
              })}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="min-h-0 lg:min-h-screen flex items-center section-pad relative">
          <div className="absolute left-0 top-1/3 w-72 h-72 bg-violet-600/20 blur-[120px] rounded-full pointer-events-none" aria-hidden />
          <div className="section-container max-w-6xl grid lg:grid-cols-12 gap-10 lg:gap-16 items-center relative">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-5"
            >
              <AboutPortrait
                src={aboutData?.image}
                caption={aboutData?.imageCaption}
                subcaption={aboutData?.imageSubcaption}
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-7 space-y-6 sm:space-y-8"
            >
              <SectionBadge dotClass="bg-violet-400">
                {aboutData?.badge || SECTION_BADGES.about}
              </SectionBadge>
              <h2 className="text-3xl sm:text-5xl lg:text-7xl font-black tracking-tighter uppercase leading-[0.95]">
                {renderAboutHeadline()}
              </h2>
              <p className={`text-base sm:text-lg lg:text-xl font-light leading-relaxed max-w-xl ${tc.textMuted}`}>
                {aboutData?.bio || ABOUT_DEFAULTS.bio}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {(aboutData?.traits?.length ? aboutData.traits : DEFAULT_TRAITS).map((item: any) => {
                  const TraitIcon = IconMap[item.icon] || Code2;
                  return (
                    <TraitCard
                      key={item.label}
                      icon={TraitIcon}
                      iconKey={item.icon}
                      label={item.label}
                      desc={item.desc}
                    />
                  );
                })}
              </div>
              <AboutSocialBar about={aboutData} />
            </motion.div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="min-h-0 lg:min-h-screen section-pad relative">
          <div className="section-container">
            <div className="text-center mb-12 sm:mb-20 space-y-3 sm:space-y-4">
              <SectionBadge dotClass="bg-cyan-500">{SECTION_BADGES.skills}</SectionBadge>
              <h2 className="text-3xl sm:text-5xl lg:text-7xl font-black tracking-tighter uppercase leading-[0.95]">
                <span className="headline-on-light">TECHNICAL </span>
                <span className="text-gradient-warm">SKILLS</span>
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {(skillsData.length ? skillsData : DEFAULT_SKILLS).map((cat: any) => (
                <SkillCategoryCard
                  key={cat._id || cat.category}
                  category={cat.category}
                  icon={cat.icon}
                  skills={cat.skills || []}
                  gradient={cat.gradient}
                  glow={cat.glow}
                  ring={cat.ring}
                />
              ))}
            </div>
            <div className="mt-10 text-center">
              <ActionButton variant="secondary" onClick={() => scrollToSection(3)} icon={<ArrowUpRight size={16} />}>
                Explore my work
              </ActionButton>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section-pad">
          <div className="section-container">
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-6 mb-12 sm:mb-20">
              <div className="space-y-3 sm:space-y-4">
                <SectionBadge dotClass="bg-amber-500">{SECTION_BADGES.projects}</SectionBadge>
                <h2 className="text-3xl sm:text-5xl lg:text-7xl font-black tracking-tighter uppercase">
                  SELECTED WORK
                </h2>
              </div>
              <p className="max-w-md text-sm opacity-50 font-light leading-relaxed lg:mb-4">
                Academic and personal projects — full-stack apps, APIs, and interfaces.
              </p>
              <button
                type="button"
                onClick={() => scrollToSection(3)}
                className="text-xs font-mono uppercase tracking-widest text-indigo-400 hover:text-indigo-300 touch-manipulation lg:hidden"
              >
                Jump to projects →
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8">
              {(projectData.length > 0 ? projectData : DEFAULT_PROJECTS).map((project: any, i: number) => (
                <ProjectCard
                  key={project._id || i}
                  project={project}
                  index={i}
                  onRequestContact={scrollToContact}
                />
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="section-pad relative">
          <div className="section-container max-w-6xl">
            <div className="text-center mb-14 sm:mb-24 space-y-3 sm:space-y-4">
              <SectionBadge dotClass="bg-emerald-600">{SECTION_BADGES.experience}</SectionBadge>
              <h2 className="text-3xl sm:text-5xl lg:text-7xl font-black tracking-tighter uppercase">
                WORK EXPERIENCE
              </h2>
            </div>
            <div className="relative space-y-12 sm:space-y-16 lg:space-y-24">
              <div className={`absolute left-4 lg:left-1/2 top-0 bottom-0 w-px lg:-translate-x-1/2 ${isDark ? 'bg-white/10' : 'bg-slate-300/80'}`} />
              {(experienceData.length
                ? experienceData
                : [
                    {
                      company: 'Tech Intern — Web Team',
                      role: 'FRONTEND DEVELOPER INTERN',
                      year: '2024 — PRESENT',
                      gradient: 'from-violet-600 to-fuchsia-600',
                      description:
                        'Built React dashboards, integrated REST APIs, and improved performance for internal tools.',
                      stats: [
                        { label: 'FEATURES', value: '12+' },
                        { label: 'TEAM', value: 'AGILE' },
                        { label: 'STACK', value: 'REACT' },
                      ],
                    },
                  ]
              ).map((job: any, i: number) => (
                <motion.div
                  key={job._id || i}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={`relative pl-10 lg:pl-0 grid lg:grid-cols-2 gap-6 lg:gap-12 items-start lg:items-center ${
                    i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
                  }`}
                >
                  <div
                    className={`hidden lg:block absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full glass border-2 top-8 ${tc.borderStrong}`}
                  />
                  <div className={`absolute left-2.5 lg:hidden top-2 w-3 h-3 rounded-full bg-indigo-500 border-2 ${tc.experienceDot}`} />
                  <div className="space-y-4 sm:space-y-6">
                    <div className="inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 rounded-full glass font-mono text-[10px] sm:text-xs tracking-widest">
                      {job.duration || job.year}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold">{job.company}</h3>
                    <div
                      className={`text-lg sm:text-xl font-medium bg-gradient-to-r ${
                        job.gradient || 'from-violet-600 to-fuchsia-600'
                      } bg-clip-text text-transparent`}
                    >
                      {job.role}
                    </div>
                    <p className="opacity-60 leading-relaxed font-light text-sm sm:text-base">{job.description}</p>
                  </div>
                  <TiltCard intensity={7}>
                    <div className={`p-1 rounded-3xl sm:rounded-[40px] bg-gradient-to-br to-transparent ${isDark ? 'from-white/10' : 'from-slate-200/80'}`}>
                      <div className="p-5 sm:p-8 rounded-[22px] sm:rounded-[39px] glass grid grid-cols-3 gap-3 sm:gap-6 text-center">
                        {(job.stats?.length
                          ? job.stats
                          : [
                              { label: 'SUCCESS', value: '100%' },
                              { label: 'IMPACT', value: '+100%' },
                              { label: 'SCALE', value: '1M+' },
                            ]
                        ).map((st: any) => (
                          <div key={st.label}>
                            <div className="text-lg sm:text-2xl font-bold">{st.value}</div>
                            <div className="text-[9px] sm:text-[10px] opacity-40 font-mono">{st.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="min-h-0 lg:min-h-screen flex items-center section-pad">
          <div className="section-container max-w-5xl w-full text-center space-y-10 sm:space-y-16">
            <div className="space-y-4 sm:space-y-8">
              <SectionBadge dotClass="bg-indigo-500 animate-pulse">
                {contactData?.badge || SECTION_BADGES.contact}
              </SectionBadge>
              <h2 className="text-[clamp(2rem,12vw,9rem)] font-black tracking-tighter uppercase leading-[0.85]">
                {contactData?.title || CONTACT_DEFAULTS.title}
                <br />
                <span className="bg-gradient-to-r from-indigo-500 via-purple-600 to-fuchsia-600 bg-clip-text text-transparent">
                  {contactData?.titleAccent || CONTACT_DEFAULTS.titleAccent}
                </span>
              </h2>
              <p className="text-base sm:text-lg lg:text-xl opacity-60 font-light max-w-2xl mx-auto px-2">
                {contactData?.description || CONTACT_DEFAULTS.description}
              </p>
            </div>

            <div className="flex flex-col items-center justify-center gap-5 px-2 w-full max-w-lg mx-auto">
              <ActionLink
                variant="primary"
                glowClass={`text-lg sm:text-xl ${currentTheme.glow}`}
                href={mailtoLink(contactEmail) || `mailto:${contactEmail}`}
                external={false}
                icon={<Mail size={20} className="shrink-0" />}
                className="!py-5 sm:!py-6"
              >
                {contactData?.ctaText || CONTACT_DEFAULTS.ctaText}
              </ActionLink>
              <ContactSocialBar contactData={contactData} aboutData={aboutData} />
            </div>

            <TiltCard intensity={5} className="w-full max-w-xl mx-auto">
            <form
              onSubmit={handleContactSubmit}
              className={`w-full text-left space-y-4 glass p-5 sm:p-8 rounded-3xl sm:rounded-[32px] box-border border form-field ${tc.border}`}
            >
              <InputLike label="Name" value={formState.name} onChange={(v) => setFormState({ ...formState, name: v })} />
              <InputLike
                label="Email"
                value={formState.email}
                onChange={(v) => setFormState({ ...formState, email: v })}
                type="email"
              />
              <TextAreaLike
                label="Message"
                value={formState.message}
                onChange={(v) => setFormState({ ...formState, message: v })}
              />
              <ActionButton
                type="submit"
                variant="primary"
                disabled={formStatus === 'sending'}
                className="!w-full"
              >
                {formStatus === 'sending'
                  ? 'SENDING…'
                  : formStatus === 'sent'
                    ? 'MESSAGE SENT ✓'
                    : 'SEND MESSAGE'}
              </ActionButton>
              {formStatus === 'error' && (
                <p className="text-red-400 text-sm text-center">Could not send — is the API running?</p>
              )}
            </form>
            </TiltCard>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-4 sm:pt-12">
              {(contactData?.stats?.length
                ? contactData.stats
                : [
                    { label: 'RESPONSE', value: '< 24H', icon: 'Zap' },
                    { label: 'LOCATION', value: 'REMOTE', icon: 'Globe' },
                    { label: 'STATUS', value: 'OPEN', icon: 'Sparkles' },
                  ]
              ).map((item: any) => {
                const StatIcon = IconMap[item.icon] || Zap;
                return (
                  <TiltCard key={item.label} intensity={8}>
                    <div className={`p-6 sm:p-10 rounded-3xl sm:rounded-[40px] glass space-y-3 sm:space-y-4 border h-full ${tc.border}`}>
                      <StatIcon size={28} className="mx-auto opacity-50" />
                      <div className="text-xl sm:text-2xl font-bold uppercase">{item.value}</div>
                      <div className="text-[10px] font-mono opacity-40 tracking-widest">{item.label}</div>
                    </div>
                  </TiltCard>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter
        sections={sections}
        onNavigate={scrollToSection}
        accentGradient={currentTheme.primary}
        brand={homeData?.navbarBrand || SITE.brand}
        email={contactEmail}
        tc={tc}
      />
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PortfolioContent />} />
        <Route path="/admin/*" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}
