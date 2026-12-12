'use client';

import Image from 'next/image';
import { ArrowUpRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';

type Translate = (key: string) => string;

type Project = {
  key: 'kursylodz' | 'plansal' | 'csvaudit' | 'assetdesk';
  title: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  repo: string;
  /** Live demo, when the project has one. */
  live?: string;
  stack: string[];
  accent: string;
  /** Chrome of the preview frame: web apps get a browser bar, desktop/CLI a window bar. */
  frame: 'browser' | 'window';
};

const GITHUB = 'https://github.com/shiparezik';

const featured = {
  image: '/work/taskflow.png',
  imageWidth: 1104,
  imageHeight: 792,
  live: 'https://www.taskflow-dev.com',
  repo: `${GITHUB}/TaskFlow`,
  stack: ['Next.js', 'TypeScript', 'Express', 'Prisma', 'PostgreSQL', 'Docker', 'OpenAI / Groq'],
  highlights: ['tasks', 'spaces', 'ai', 'security'] as const,
};

const projects: Project[] = [
  {
    key: 'kursylodz',
    title: 'Kursy Łódź',
    image: '/work/kursy-lodz.png',
    imageWidth: 1440,
    imageHeight: 900,
    repo: `${GITHUB}/Kursy-Lodz`,
    live: 'https://kursy-lodz.vercel.app',
    stack: ['Next.js', 'TypeScript', 'MapLibre GL', 'GTFS-Realtime'],
    accent: '#f87171',
    frame: 'browser',
  },
  {
    key: 'plansal',
    title: 'Plan Sal',
    image: '/work/plan-sal.png',
    imageWidth: 1440,
    imageHeight: 940,
    repo: `${GITHUB}/Plan-Sal`,
    stack: ['React', 'Node.js', 'SQLite', 'REST API'],
    accent: '#86efac',
    frame: 'browser',
  },
  {
    key: 'csvaudit',
    title: 'CSV Audit',
    image: '/work/csv-audit.png',
    imageWidth: 1440,
    imageHeight: 850,
    repo: `${GITHUB}/CSV-Audit`,
    stack: ['Python', 'CLI', 'Decimal', 'unittest'],
    accent: '#67e8f9',
    frame: 'window',
  },
  {
    key: 'assetdesk',
    title: 'IT AssetDesk',
    image: '/work/it-assetdesk.png',
    imageWidth: 1240,
    imageHeight: 780,
    repo: `${GITHUB}/IT-AssetDesk`,
    stack: ['Python', 'tkinter', 'SQLite', 'CSV export'],
    accent: '#fcd34d',
    frame: 'window',
  },
];

function FrameBar({ label, variant }: { label: string; variant: 'browser' | 'window' }) {
  return (
    <div className="flex h-8 items-center gap-3 border-b border-white/[0.06] bg-[#0f0d18] px-3.5">
      <span className="flex gap-1.5" aria-hidden="true">
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
      </span>
      {variant === 'browser' ? (
        <span className="mx-auto max-w-[60%] truncate rounded-md bg-white/[0.05] px-3 py-0.5 text-[10px] tracking-wide text-white/40">
          {label}
        </span>
      ) : (
        <span className="mx-auto truncate text-[10px] font-medium tracking-wide text-white/40">{label}</span>
      )}
      <span className="w-[30px]" aria-hidden="true" />
    </div>
  );
}

function LinkButton({
  href,
  children,
  primary = false,
}: {
  href: string;
  children: React.ReactNode;
  primary?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={
        primary
          ? 'group/btn inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-[13px] font-semibold text-[#0b0912] transition hover:bg-violet-100'
          : 'group/btn inline-flex items-center gap-2 rounded-xl border border-white/12 px-4 py-2.5 text-[13px] font-medium text-white/75 transition hover:border-white/30 hover:text-white'
      }
    >
      {children}
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
    </a>
  );
}

export default function SelectedWork({ t, isMobile }: { t: Translate; isMobile: boolean }) {
  // Same props shape on every device: swapping them after hydration
  // (when isMobile flips) would leave elements stuck at opacity 0.
  const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: isMobile ? 0.3 : 0.6, delay: isMobile ? 0 : delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="projects" className="relative scroll-mt-24 border-t border-white/10 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mb-14 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <motion.p {...reveal()} className="mb-4 text-sm font-medium uppercase tracking-[3px] text-[#c084fc]">
              {t('projects.title')}
            </motion.p>
            <motion.h2 {...reveal(0.05)} className="text-4xl font-bold tracking-[-0.04em] text-white sm:text-5xl md:text-6xl">
              {t('projects.heading')}
            </motion.h2>
            <motion.p {...reveal(0.1)} className="mt-5 max-w-xl text-base leading-relaxed text-white/50">
              {t('projects.subtitle')}
            </motion.p>
          </div>
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 self-start text-sm text-white/50 transition hover:text-white md:self-auto"
          >
            {t('projects.viewAll')}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* Featured: TaskFlow */}
        <motion.article
          {...reveal()}
          className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-[#120f1d] to-[#0b0912]"
        >
          <div className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-violet-500/15 blur-[120px]" />
          <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14 lg:p-12">
            <div>
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-300/[0.08] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  {t('projects.taskflow.badge')}
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/35">
                  {t('projects.taskflow.eyebrow')}
                </span>
              </div>

              <h3 className="text-4xl font-bold tracking-[-0.05em] text-white sm:text-5xl">TaskFlow</h3>
              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/60 sm:text-base">
                {t('projects.taskflow.description')}
              </p>

              <ul className="mt-8 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                {featured.highlights.map((key) => (
                  <li key={key} className="flex gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-400/15 text-violet-200">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-white">{t(`projects.taskflow.features.${key}.title`)}</span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-white/45">{t(`projects.taskflow.features.${key}.desc`)}</span>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-1.5">
                {featured.stack.map((tech) => (
                  <span key={tech} className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-white/55">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <LinkButton href={featured.live} primary>
                  {t('projects.live')}
                </LinkButton>
                <LinkButton href={featured.repo}>{t('projects.code')}</LinkButton>
              </div>
            </div>

            <a
              href={featured.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('projects.taskflow.visit')}
              className="group relative block"
            >
              <div className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-violet-500/10 blur-2xl transition duration-500 group-hover:bg-violet-500/20" />
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0912] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)] transition duration-500 group-hover:-translate-y-1 group-hover:border-white/20">
                <FrameBar label="taskflow-dev.com" variant="browser" />
                <Image
                  src={featured.image}
                  alt={t('projects.taskflow.alt')}
                  width={featured.imageWidth}
                  height={featured.imageHeight}
                  sizes="(max-width: 1024px) calc(100vw - 48px), 600px"
                  className="h-auto w-full"
                />
              </div>
            </a>
          </div>
        </motion.article>

        {/* More work */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.key}
              {...reveal(0.06 * (index + 1))}
              className="group flex flex-col overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#0c0a14] transition duration-500 hover:-translate-y-1 hover:border-white/20"
            >
              <a
                href={project.live ?? project.repo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} — ${t(project.live ? 'projects.live' : 'projects.code')}`}
                className="relative block p-3 pb-0"
              >
                <div className="overflow-hidden rounded-t-xl border border-b-0 border-white/[0.08]">
                  <FrameBar label={t(`projects.items.${project.key}.frame`)} variant={project.frame} />
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#f1f4f7]">
                    <Image
                      src={project.image}
                      alt={t(`projects.items.${project.key}.alt`)}
                      width={project.imageWidth}
                      height={project.imageHeight}
                      sizes="(max-width: 768px) calc(100vw - 72px), 540px"
                      className="h-full w-full object-cover object-left-top transition duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </a>

              <div className="flex flex-1 flex-col border-t border-white/[0.06] p-6">
                <div className="mb-3 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: project.accent }} />
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/40">
                    {t(`projects.items.${project.key}.type`)}
                  </span>
                </div>
                <h3 className="text-xl font-semibold tracking-[-0.03em] text-white">{project.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/50">{t(`projects.items.${project.key}.desc`)}</p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span key={tech} className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 text-[11px] text-white/50">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap gap-5 pt-6">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-white transition hover:text-violet-200"
                    >
                      {t('projects.live')}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white/60 transition hover:text-white"
                  >
                    {t('projects.code')}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
