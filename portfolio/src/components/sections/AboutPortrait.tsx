import { DEFAULT_ABOUT_IMAGE } from '../../constants/defaults';
import { resolveMediaUrl } from '../../utils/links';
import TiltCard from '../interactive/TiltCard';

type Props = {
  src?: string;
  caption?: string;
  subcaption?: string;
};

const AboutPortrait = ({ src, caption, subcaption }: Props) => {
  const imageSrc = resolveMediaUrl(src) || DEFAULT_ABOUT_IMAGE;

  return (
    <TiltCard intensity={7} className="w-full max-w-md mx-auto lg:max-w-none">
      <div className="relative w-full">
        <div
          className="absolute -inset-3 sm:-inset-4 rounded-[36px] sm:rounded-[44px] bg-gradient-to-br from-violet-600/50 via-fuchsia-500/35 to-cyan-500/25 blur-2xl opacity-90 pointer-events-none"
          aria-hidden
        />
        <div className="relative aspect-[4/5] rounded-3xl sm:rounded-[40px] overflow-hidden portrait-frame">
          <img
            src={imageSrc}
            alt="About"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            onError={(e) => {
              const el = e.currentTarget;
              if (el.src !== DEFAULT_ABOUT_IMAGE) el.src = DEFAULT_ABOUT_IMAGE;
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />
          <div className="absolute bottom-6 sm:bottom-10 left-6 sm:left-10 z-10">
            <h3 className="font-futuristic font-bold text-lg sm:text-2xl text-white">
              {caption || 'Rohit Chand'}
            </h3>
            <p className="font-mono text-xs text-white/60 mt-1">
              {subcaption || 'IT Student & Software Developer'}
            </p>
          </div>
        </div>
      </div>
    </TiltCard>
  );
};

export default AboutPortrait;
