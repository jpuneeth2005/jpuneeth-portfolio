import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ExternalLink,
  Github,
  X,
  ArrowUpRight,
  Layers,
  CheckCircle2,
  Cpu
} from 'lucide-react';
import { FALLBACK_PROJECTS } from '../data/portfolioData';
import { fetchProjects } from '../utils/api';

const CATEGORIES = ['All', 'Full-Stack', 'AI / ML', 'Academic / Systems'];

export default function ProjectsSection() {
  const [allProjects, setAllProjects] = useState(FALLBACK_PROJECTS);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const [dataSource, setDataSource] = useState('static');

  useEffect(() => {
    let cancelled = false;
    fetchProjects().then(({ projects, source }) => {
      if (!cancelled) {
        setAllProjects(projects);
        setDataSource(source);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allProjects.filter((project) => {
      const matchesCategory =
        activeCategory === 'All' || project.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = [
        project.title,
        project.tagline,
        project.summary,
        project.category,
        ...project.techStack
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [allProjects, activeCategory, searchQuery]);

  return (
    <section id="projects" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
              03 // Featured Engineering Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mt-1">
              Projects Showcase
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Catalog Source: {dataSource === 'api' ? 'Express + LRU Cache' : 'Standalone Bundle'}
          </span>
        </div>

        {/* Filter Chips & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Project categories"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-4 py-2 text-xs sm:text-sm font-mono rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    isActive
                      ? 'text-white dark:text-slate-950 font-semibold'
                      : 'text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 hover:border-cyan-500/50'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectCategory"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-cyan-600 dark:bg-cyan-400 -z-10"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>

          {/* Real Search Bar */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by project or tech stack..."
              aria-label="Search projects by name or tech stack"
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-cyan-500/25 bg-white/80 dark:bg-slate-900/80 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
            />
          </div>
        </div>

        {/* Project Cards Grid */}
        {filteredProjects.length === 0 ? (
          <div className="hud-card p-10 text-center space-y-2">
            <p className="font-display text-lg font-semibold text-slate-800 dark:text-slate-200">
              No matching projects found
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Try clearing your search filter or switching to &ldquo;All&rdquo;.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.25 }}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Inspect ${project.title} details`}
                className="hud-card hud-card-hover p-6 flex flex-col justify-between gap-5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded text-[11px] font-mono font-medium bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/25">
                      {project.category}
                    </span>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {project.year}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white group-hover:text-cyan-400">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                      {project.tagline}
                    </p>
                  </div>

                  <p className="text-xs font-mono text-amber-600 dark:text-amber-400">
                    {project.metrics}
                  </p>
                </div>

                <div className="space-y-4 pt-3 border-t border-slate-200/80 dark:border-slate-800/80">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 5 && (
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono text-slate-500">
                        +{project.techStack.length - 5}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono text-cyan-600 dark:text-cyan-300">
                    <span>Click to inspect architecture</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="hud-card w-full max-w-2xl max-h-[88vh] overflow-y-auto p-6 sm:p-8 bg-white dark:bg-[#0b1220] space-y-6"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30">
                      {selectedProject.category}
                    </span>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {selectedProject.status}
                    </span>
                  </div>
                  <h3
                    id="project-modal-title"
                    className="font-display text-2xl font-bold text-slate-900 dark:text-white"
                  >
                    {selectedProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:border-cyan-500/50 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Problem Statement */}
              <div className="space-y-1.5">
                <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-600 dark:text-cyan-400 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5" />
                  Problem Statement
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {selectedProject.problem}
                </p>
              </div>

              {/* Architecture Summary */}
              <div className="space-y-1.5">
                <h4 className="text-xs font-mono uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5" />
                  Architecture Summary
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {selectedProject.architecture}
                </p>
              </div>

              {/* Key Features */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Key Features
                </h4>
                <ul className="space-y-2">
                  {selectedProject.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-mono border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="hud-chip inline-flex items-center gap-2 px-4 py-2 text-xs font-mono font-semibold bg-cyan-600 dark:bg-cyan-400 text-white dark:text-slate-950 hover:opacity-90 transition-opacity"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Live Demo
                    </a>
                  )}
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hud-chip inline-flex items-center gap-2 px-4 py-2 text-xs font-mono font-semibold border border-slate-300 dark:border-cyan-500/35 text-slate-800 dark:text-slate-100 hover:border-cyan-500 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    GitHub Repo
                  </a>
                </div>
                <span className="text-[11px] font-mono text-slate-400">Press Esc to close</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
