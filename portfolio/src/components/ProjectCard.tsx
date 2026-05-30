import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { isValidUrl, normalizeUrl } from '../utils/links';
import { IconButton } from './ui/ActionButton';
import TiltCard from './interactive/TiltCard';
import Magnetic from './interactive/Magnetic';

type Project = {
  _id?: string;
  title: string;
  desc?: string;
  image?: string;
  tags?: string[];
  size?: string;
  gradient?: string;
  github?: string;
  demo?: string;
  live?: string;
  featured?: boolean;
};

type Props = {
  project: Project;
  index: number;
  onRequestContact: () => void;
};

const ProjectCard = ({ project, index, onRequestContact }: Props) => {
  const demoUrl = project.demo || project.live;
  const hasDemo = isValidUrl(demoUrl);
  const hasGithub = isValidUrl(project.github);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.06 }}
      className={`col-span-1 ${project.size || 'lg:col-span-6'}`}
    >
      <TiltCard intensity={6} className="h-[300px] sm:h-[360px] lg:h-[400px] rounded-3xl sm:rounded-[40px]">
        <article className="group relative h-full rounded-3xl sm:rounded-[40px] overflow-hidden glass">
          {project.image && (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent p-5 sm:p-8 flex flex-col justify-end">
            {project.featured && (
              <span className="absolute top-4 left-4 text-[9px] font-mono uppercase tracking-wider bg-indigo-600/90 px-3 py-1 rounded-full">
                Featured
              </span>
            )}
            <div className="flex flex-wrap gap-1.5 mb-2">
              {(project.tags || []).slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="text-[9px] font-mono bg-white/10 px-2 py-0.5 rounded-md border border-white/10 uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h3 className="text-lg sm:text-2xl lg:text-3xl font-bold text-white mb-1 line-clamp-2">{project.title}</h3>
            <p className="text-white/60 text-xs sm:text-sm font-light mb-4 line-clamp-2">{project.desc}</p>

            <div className="flex flex-wrap gap-2">
              {hasDemo ? (
                <Magnetic strength={0.25} className="flex-1 sm:flex-none min-w-0">
                  <a
                    href={normalizeUrl(demoUrl!)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="interactive"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold uppercase tracking-wide touch-manipulation"
                  >
                    <ExternalLink size={14} className="shrink-0" />
                    <span className="truncate">Live demo</span>
                  </a>
                </Magnetic>
              ) : (
                <Magnetic strength={0.25} className="flex-1 sm:flex-none">
                  <button
                    type="button"
                    onClick={onRequestContact}
                    data-cursor="interactive"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-medium touch-manipulation hover:bg-white/10"
                  >
                    <ArrowUpRight size={14} />
                    Request access
                  </button>
                </Magnetic>
              )}
              <IconButton
                href={hasGithub ? normalizeUrl(project.github!) : undefined}
                onClick={!hasGithub ? onRequestContact : undefined}
                label={hasGithub ? 'View GitHub repository' : 'Contact for code samples'}
                disabled={false}
                className="shrink-0"
              >
                <span className="text-[10px] font-mono font-bold">GH</span>
              </IconButton>
            </div>
          </div>
        </article>
      </TiltCard>
    </motion.div>
  );
};

export default ProjectCard;
