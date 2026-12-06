import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { flagshipProjects, secondaryProjects } from '../data/portfolioData';

const ProjectModal = ({ project, initialTab, onClose }) => {
  const [activeTab, setActiveTab] = useState(initialTab || 'overview');

  useEffect(() => {
    setActiveTab(initialTab || 'overview');
  }, [project, initialTab]);

  useEffect(() => {
    if (!project) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.97, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.97, opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="bg-[#111115] border border-zinc-800 rounded-xl max-w-3xl w-full max-h-[88vh] flex flex-col overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="px-6 py-5 border-b border-zinc-800 flex items-start justify-between gap-4">
            <div>
              {project.badge && (
                <p className="text-xs font-mono text-emerald-400 mb-1">{project.badge}</p>
              )}
              <h3 className="text-xl sm:text-2xl font-bold text-zinc-50">{project.title}</h3>
              {project.subtitle && (
                <p className="text-sm text-zinc-400 mt-0.5">{project.subtitle}</p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-md text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
              aria-label="Close project details"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {project.readmeText && (
            <div className="px-6 border-b border-zinc-800 flex items-center justify-between bg-[#0d0d10]">
              <div className="flex gap-6">
                <button
                  type="button"
                  onClick={() => setActiveTab('overview')}
                  className={`py-3 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === 'overview'
                      ? 'border-sky-400 text-zinc-100'
                      : 'border-transparent text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  Architecture &amp; Highlights
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('readme')}
                  className={`py-3 text-sm font-mono border-b-2 transition-colors ${
                    activeTab === 'readme'
                      ? 'border-sky-400 text-zinc-100'
                      : 'border-transparent text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  README.md
                </button>
              </div>
              {project.readmePath && (
                <a
                  href={project.readmePath}
                  download
                  className="text-xs font-mono text-sky-400 hover:text-sky-300 transition-colors"
                >
                  Download .md
                </a>
              )}
            </div>
          )}

          <div className="p-6 overflow-y-auto space-y-6">
            {activeTab === 'readme' && project.readmeText ? (
              <pre className="whitespace-pre-wrap font-mono text-xs sm:text-sm leading-relaxed text-zinc-300 bg-[#0a0a0c] border border-zinc-800 rounded-lg p-5">
                {project.readmeText}
              </pre>
            ) : (
              <>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {project.summary}
                </p>

                {project.metrics && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="bg-[#0a0a0c] border border-zinc-800 rounded-lg p-3"
                      >
                        <p className="text-base font-bold font-mono text-zinc-100">{metric.value}</p>
                        <p className="text-xs text-zinc-400 mt-0.5">{metric.label}</p>
                      </div>
                    ))}
                  </div>
                )}

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                    What I Personally Built
                  </h4>
                  <ul className="space-y-2.5 text-sm text-zinc-300">
                    {project.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="text-sky-400 mt-1 text-xs font-mono">→</span>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                    Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {project.visibilityNote && (
                  <p className="text-xs font-mono text-zinc-500 pt-1">
                    {project.visibilityNote}
                  </p>
                )}
              </>
            )}
          </div>

          <div className="px-6 py-4 border-t border-zinc-800 bg-[#0d0d10] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-3">
              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-100 text-xs font-medium transition-colors"
                >
                  GitHub Repository ↗
                </a>
              )}
              {project.demoLink && (
                <a
                  href={project.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-md bg-sky-500/15 border border-sky-500/30 hover:bg-sky-500/25 text-sky-300 text-xs font-medium transition-colors"
                >
                  Live Demo ↗
                </a>
              )}
              {project.readmePath && (
                <a
                  href={project.readmePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-md border border-zinc-700 hover:border-zinc-500 text-zinc-300 text-xs font-mono transition-colors"
                >
                  Open Raw README.md ↗
                </a>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="text-xs text-zinc-400 hover:text-zinc-200 px-2 py-1"
            >
              Close
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const Projects = () => {
  const [modalState, setModalState] = useState({ project: null, tab: 'overview' });

  const openModal = (project, tab = 'overview') => {
    setModalState({ project, tab });
  };

  const closeModal = () => {
    setModalState({ project: null, tab: 'overview' });
  };

  return (
    <section id="projects" className="py-20 border-b border-zinc-800/80">
      <div className="max-w-6xl mx-auto px-6 space-y-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-2">
              Selected Engineering Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-50">
              Production Systems &amp; Case Studies
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md">
            Systems I personally architected and shipped. Metrics below reflect verified codebase and deployment counts.
          </p>
        </div>

        {/* Flagship Projects */}
        <div className="space-y-8">
          {flagshipProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.06 }}
              className="bg-[#111115] border border-zinc-800 rounded-xl p-6 sm:p-8 hover:border-zinc-700 transition-colors"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-6 border-b border-zinc-800/80">
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded">
                      {project.badge}
                    </span>
                    <span className="text-xs font-mono text-zinc-500">{project.period}</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-zinc-50">
                    {project.title}{' '}
                    <span className="text-zinc-400 font-normal text-lg sm:text-xl">
                      — {project.subtitle}
                    </span>
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => openModal(project, 'readme')}
                    className="px-3.5 py-2 rounded-md border border-zinc-700 hover:border-zinc-500 bg-zinc-900 text-zinc-200 text-xs font-mono transition-colors"
                  >
                    README.md
                  </button>
                  <button
                    type="button"
                    onClick={() => openModal(project, 'overview')}
                    className="px-3.5 py-2 rounded-md bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold transition-colors"
                  >
                    Full Case Study
                  </button>
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-md border border-zinc-800 hover:border-zinc-600 text-zinc-300 text-xs font-medium transition-colors"
                    >
                      GitHub ↗
                    </a>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
                <div className="lg:col-span-7 space-y-5">
                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {project.summary}
                  </p>
                  <ul className="space-y-2.5 text-sm text-zinc-300">
                    {project.highlights.slice(0, 4).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="text-sky-400 font-mono text-xs mt-1">•</span>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                  <div className="grid grid-cols-2 gap-3">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="bg-[#0a0a0c] border border-zinc-800/90 rounded-lg p-3.5"
                      >
                        <p className="text-lg font-bold font-mono text-zinc-100">{metric.value}</p>
                        <p className="text-xs text-zinc-400 mt-0.5">{metric.label}</p>
                      </div>
                    ))}
                  </div>

                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-2">
                      Technologies Used
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Additional Web Applications */}
        <div className="space-y-6 pt-4">
          <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3">
            <h3 className="text-lg font-semibold text-zinc-100">Earlier Full-Stack Web Projects</h3>
            <span className="text-xs font-mono text-zinc-500">React · Node.js · MongoDB · Firebase</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {secondaryProjects.map((project) => (
              <div
                key={project.id}
                className="bg-[#111115] border border-zinc-800 rounded-xl p-6 flex flex-col justify-between hover:border-zinc-700 transition-colors"
              >
                <div className="space-y-3">
                  <h4 className="text-lg font-bold text-zinc-100">{project.title}</h4>
                  <p className="text-sm text-zinc-400 leading-relaxed">{project.summary}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-5 mt-5 border-t border-zinc-800/80 text-xs font-medium">
                  <button
                    type="button"
                    onClick={() => openModal(project, 'overview')}
                    className="text-zinc-200 hover:text-white"
                  >
                    Details
                  </button>
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-zinc-400 hover:text-zinc-200"
                    >
                      GitHub ↗
                    </a>
                  )}
                  {project.demoLink && (
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sky-400 hover:text-sky-300 ml-auto"
                    >
                      Live ↗
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ProjectModal
        project={modalState.project}
        initialTab={modalState.tab}
        onClose={closeModal}
      />
    </section>
  );
};

export default Projects;
