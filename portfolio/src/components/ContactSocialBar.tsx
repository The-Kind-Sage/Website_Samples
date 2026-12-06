import { motion } from 'framer-motion';
import Magnetic from './interactive/Magnetic';
import { getSocialLinksForDisplay } from '../utils/links';

type Props = {
  contactData?: { socialLinks?: { label: string; href: string; icon?: string }[]; email?: string } | null;
  aboutData?: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    website?: string;
    email?: string;
  } | null;
};

const ContactSocialBar = ({ contactData, aboutData }: Props) => {
  const links = getSocialLinksForDisplay(contactData?.socialLinks, aboutData ?? null, contactData?.email);

  if (!links.length) return null;

  return (
    <div className="flex flex-wrap justify-center gap-3 sm:gap-4 w-full">
      {links.map((link, i) => {
        const Icon = link.Icon;
        const isMail = link.href.startsWith('mailto:');

        return (
          <Magnetic key={link.platform} strength={0.35} hoverScale={1.1}>
            <motion.a
              href={link.href}
              target={isMail ? undefined : '_blank'}
              rel={isMail ? undefined : 'noopener noreferrer'}
              data-cursor="interactive"
              aria-label={link.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, type: 'spring', stiffness: 120, damping: 16 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              className="group relative flex flex-col items-center gap-2 touch-manipulation"
            >
              <span className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl glass border border-[var(--glass-border)] bg-white/[0.06] shadow-lg transition-all group-hover:border-violet-400/40 group-hover:bg-violet-500/15 group-hover:shadow-[0_0_24px_rgba(139,92,246,0.35)] text-[var(--text-primary)]">
                <Icon size={22} strokeWidth={1.75} className="shrink-0" />
              </span>
              <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest opacity-50 group-hover:opacity-90">
                {link.label}
              </span>
            </motion.a>
          </Magnetic>
        );
      })}
    </div>
  );
};

export default ContactSocialBar;
