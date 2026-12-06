import type { ComponentType } from 'react';
import { Mail, Globe } from 'lucide-react';
import { GitHubIcon, LinkedInIcon, TwitterIcon } from '../components/icons/SocialBrandIcons';

export type SocialPlatform = 'github' | 'linkedin' | 'twitter' | 'website' | 'email';

export type SocialIconProps = { size?: number; className?: string; strokeWidth?: number };

export type SocialLinkItem = {
  platform: SocialPlatform;
  label: string;
  href: string;
  Icon: ComponentType<SocialIconProps>;
};

const ICONS: Record<SocialPlatform, ComponentType<SocialIconProps>> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  twitter: TwitterIcon,
  website: Globe,
  email: Mail,
};

const LABEL_TO_PLATFORM: Record<string, SocialPlatform> = {
  github: 'github',
  gh: 'github',
  linkedin: 'linkedin',
  in: 'linkedin',
  linked: 'linkedin',
  twitter: 'twitter',
  x: 'twitter',
  website: 'website',
  web: 'website',
  site: 'website',
  email: 'email',
  em: 'email',
  mail: 'email',
};

export function detectPlatform(label: string, icon?: string): SocialPlatform | null {
  const key = `${label} ${icon || ''}`.toLowerCase();
  for (const [token, platform] of Object.entries(LABEL_TO_PLATFORM)) {
    if (key.includes(token)) return platform;
  }
  if (icon?.toLowerCase() === 'code2') return 'github';
  if (icon?.toLowerCase() === 'share2') return 'linkedin';
  if (icon?.toLowerCase() === 'sparkles') return 'twitter';
  return null;
}

export function buildSocialLink(platform: SocialPlatform, href: string, label?: string): SocialLinkItem {
  const names: Record<SocialPlatform, string> = {
    github: 'GitHub',
    linkedin: 'LinkedIn',
    twitter: 'X',
    website: 'Website',
    email: 'Email',
  };
  return {
    platform,
    label: label || names[platform],
    href,
    Icon: ICONS[platform],
  };
}
