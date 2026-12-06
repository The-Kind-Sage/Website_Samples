import { useMemo } from 'react';

/** Shared class tokens for light / dark surfaces */
export function useThemeMode(isDark: boolean) {
  return useMemo(
    () => ({
      isDark,
      glass: 'glass',
      text: isDark ? 'text-white' : 'text-slate-900',
      textMuted: isDark ? 'text-white/60' : 'text-slate-600',
      textSubtle: isDark ? 'text-white/40' : 'text-slate-500',
      textFaint: isDark ? 'text-white/30' : 'text-slate-400',
      border: isDark ? 'border-white/10' : 'border-slate-200/80',
      borderStrong: isDark ? 'border-white/15' : 'border-slate-300/90',
      hoverSurface: isDark ? 'hover:bg-white/10' : 'hover:bg-slate-900/5',
      navIdle: isDark ? 'text-white/50 hover:text-white/85' : 'text-slate-500 hover:text-slate-800',
      navActive: isDark ? 'text-white' : 'text-slate-900',
      inputBg: isDark ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200',
      overlay: isDark ? 'bg-black/60' : 'bg-slate-900/25',
      spotlight: isDark ? 'rgba(139, 92, 246, 0.12)' : 'rgba(99, 102, 241, 0.08)',
      mesh: isDark ? 'opacity-[0.15]' : 'opacity-[0.35]',
      experienceDot: isDark ? 'border-[#02010A]' : 'border-[#FAFAFB]',
      linkHover: isDark ? 'hover:text-white' : 'hover:text-slate-900',
    }),
    [isDark]
  );
}

export type ThemeModeClasses = ReturnType<typeof useThemeMode>;
