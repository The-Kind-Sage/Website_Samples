import { MapPin } from 'lucide-react';
import { getSocialLinksForDisplay, normalizeUrl } from '../utils/links';
import Magnetic from './interactive/Magnetic';
import TiltCard from './interactive/TiltCard';

type About = {
  github?: string;
  linkedin?: string;
  twitter?: string;
  website?: string;
  email?: string;
  location?: string;
  highlights?: { label: string; value: string }[];
};

const AboutSocialBar = ({ about }: { about: About | null }) => {
  if (!about) return null;

  const links = getSocialLinksForDisplay(undefined, about, undefined, false);

  const highlights = about.highlights?.length ? about.highlights : null;

  if (!links.length && !highlights?.length && !about.location) return null;

  return (
    <div className="space-y-5 pt-2">
      {highlights && (
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          {highlights.map((h) => (
            <TiltCard key={h.label} intensity={6}>
              <div className="glass rounded-2xl p-3 sm:p-4 text-center min-w-0 border border-white/10">
                <div className="font-futuristic text-lg sm:text-2xl font-bold truncate">{h.value}</div>
                <div className="text-[9px] sm:text-[10px] font-mono opacity-50 mt-1 uppercase tracking-wide truncate">
                  {h.label}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      )}

      {about.location && (
        <p className="flex items-center gap-2 text-sm opacity-50 font-mono">
          <MapPin size={14} className="shrink-0" />
          <span className="truncate">{about.location}</span>
        </p>
      )}

      {links.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {links.map(({ label, href, Icon }) => {
            const isMail = href.startsWith('mailto:');
            return (
              <Magnetic key={label} strength={0.28}>
                <a
                  href={isMail ? href : normalizeUrl(href)}
                  target={isMail ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  data-cursor="interactive"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full glass border border-white/10 hover:bg-white/10 text-[11px] font-mono uppercase tracking-wide touch-manipulation"
                >
                  <Icon size={14} strokeWidth={1.75} />
                  {label}
                </a>
              </Magnetic>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AboutSocialBar;
