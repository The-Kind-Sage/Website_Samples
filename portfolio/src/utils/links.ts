import { API_ORIGIN } from './api';
import {
  buildSocialLink,
  detectPlatform,
  type SocialLinkItem,
  type SocialPlatform,
} from '../constants/social';

export function isValidUrl(url?: string | null): boolean {
  if (!url || url === '#' || url.trim() === '') return false;
  if (url.startsWith('/uploads/') || url.startsWith('/images/')) return true;
  try {
    const normalized = url.startsWith('http') || url.startsWith('mailto:') ? url : `https://${url}`;
    const parsed = new URL(normalized);
    if (url.startsWith('mailto:')) return parsed.protocol === 'mailto:' && !!parsed.pathname;
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/** Turn DB image paths into URLs the browser can load */
export function resolveMediaUrl(url?: string | null): string | undefined {
  if (!url?.trim()) return undefined;

  let s = url.trim();
  // Fix accidental paste: "images/coding.jpg w=800&h=1000"
  const fileMatch = s.match(/^(\/?[\w./-]+\.(jpg|jpeg|png|gif|webp|avif|svg))/i);
  if (fileMatch) s = fileMatch[1];

  if (s.startsWith('http://') || s.startsWith('https://')) return s;

  if (s.startsWith('/uploads/')) return `${API_ORIGIN}${s}`;

  // Vite public folder: public/images/foo.jpg → /images/foo.jpg
  if (s.startsWith('/images/') || s.startsWith('/assets/')) {
    if (typeof window !== 'undefined') return `${window.location.origin}${s}`;
    return s;
  }

  if (s.startsWith('/')) return `${API_ORIGIN}${s}`;

  if (s.startsWith('images/')) return `${API_ORIGIN}/uploads/images/${s.slice(7)}`;

  return `${API_ORIGIN}/uploads/images/${s}`;
}

export function normalizeUrl(url: string): string {
  if (url.startsWith('mailto:') || url.startsWith('http://') || url.startsWith('https://')) return url;
  if (url.startsWith('/')) return `${API_ORIGIN}${url}`;
  return `https://${url}`;
}

export function mailtoLink(email?: string | null): string | undefined {
  if (!email?.trim()) return undefined;
  return `mailto:${email.trim()}`;
}

export type SocialLink = { label: string; href: string; icon?: string };

function isPlaceholderHref(href?: string | null): boolean {
  if (!href?.trim()) return true;
  const h = href.trim();
  return h === '#' || h === 'javascript:void(0)';
}

/** Pick first valid href for a platform from CMS rows or about profile */
function hrefForPlatform(
  platform: SocialPlatform,
  contactLinks: SocialLink[] | undefined,
  about: { github?: string; linkedin?: string; twitter?: string; website?: string; email?: string } | null,
  contactEmail?: string
): string | null {
  for (const row of contactLinks || []) {
    if (detectPlatform(row.label, row.icon) !== platform) continue;
    if (!isPlaceholderHref(row.href) && isValidUrl(row.href)) return row.href.trim();
  }

  const fromAbout: Record<SocialPlatform, string | undefined> = {
    github: about?.github,
    linkedin: about?.linkedin,
    twitter: about?.twitter,
    website: about?.website,
    email: about?.email || contactEmail,
  };

  const raw = fromAbout[platform];
  if (platform === 'email') {
    const mail = mailtoLink(raw);
    return mail || null;
  }
  if (raw && !isPlaceholderHref(raw) && isValidUrl(raw)) {
    return raw.startsWith('http') ? raw : normalizeUrl(raw);
  }
  return null;
}

/** Display-ready social links with brand icons — always shows defaults when URLs missing */
export function getSocialLinksForDisplay(
  contactLinks: SocialLink[] | undefined,
  about: { github?: string; linkedin?: string; twitter?: string; website?: string; email?: string } | null,
  contactEmail?: string,
  useFallbacks = true
): SocialLinkItem[] {
  const platforms: SocialPlatform[] = ['github', 'linkedin', 'twitter', 'website', 'email'];

  const fallbacks: Record<SocialPlatform, string> = {
    github: 'https://github.com/The-Kind-Sage',
    linkedin: 'https://www.linkedin.com/in/royal-rohit-chand/',
    twitter: 'https://x.com/RoyalRohitChand',
    website: 'https://rohitchand.com.np',
    email: mailtoLink(contactEmail || about?.email || 'hello@rohitchand.dev') || 'mailto:hello@rohitchand.dev',
  };

  return platforms
    .map((platform) => {
      const href =
        hrefForPlatform(platform, contactLinks, about, contactEmail) ||
        (useFallbacks ? fallbacks[platform] : null);
      if (!href) return null;

      const resolved =
        platform === 'email'
          ? href.startsWith('mailto:')
            ? href
            : mailtoLink(href.replace(/^mailto:/, '')) || fallbacks.email
          : href.startsWith('http')
            ? href
            : normalizeUrl(href);
      return buildSocialLink(platform, resolved);
    })
    .filter((item): item is SocialLinkItem => item !== null);
}

export function resolveSocialLinks(
  contactLinks: SocialLink[] | undefined,
  about: { github?: string; linkedin?: string; twitter?: string; website?: string; email?: string } | null
): SocialLink[] {
  return getSocialLinksForDisplay(contactLinks, about).map((l) => ({
    label: l.label,
    href: l.href,
    icon: l.platform,
  }));
}
