'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, CaretLeft, CaretRight, X } from '@phosphor-icons/react';
import { MOTION_EASE, Z_INDEX } from '@/constants/layout';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';

export function ProjectModal({ project, onClose }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setActiveIndex(0);
  }, [project?.id]);

  useBodyScrollLock(Boolean(project), onClose);

  useEffect(() => {
    if (!project || project.images.length <= 1) return undefined;
    const handleArrows = (event) => {
      if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % project.images.length);
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
      }
    };
    window.addEventListener('keydown', handleArrows);
    return () => window.removeEventListener('keydown', handleArrows);
  }, [project]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className={`fixed inset-0 ${Z_INDEX.modal} flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm sm:p-6`}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className="max-h-[90dvh] w-full max-w-4xl overflow-y-auto rounded-xl border border-slate-200 bg-[#fcfdfe] shadow-2xl shadow-slate-950/20 dark:border-slate-800 dark:bg-[#101624]"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 8 }}
            transition={{ duration: 0.25, ease: MOTION_EASE }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
              <div>
                <h3
                  id="project-modal-title"
                  className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-50"
                >
                  {project.title}
                </h3>
                <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                  {project.category}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 active:scale-[0.98] dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X size={18} weight="regular" />
              </button>
            </div>

            <div className="p-6">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
                <div
                  className={`flex items-center justify-center ${
                    project.aspect === 'mobile' ? 'min-h-[340px] py-6' : 'aspect-[16/10]'
                  }`}
                >
                  <img
                    src={project.images[activeIndex]?.src}
                    alt={project.images[activeIndex]?.alt}
                    className={
                      project.aspect === 'mobile'
                        ? 'max-h-[420px] w-auto rounded-lg object-contain shadow-md'
                        : 'h-full w-full object-contain'
                    }
                  />
                </div>
              </div>

              {project.images.length > 1 ? (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {project.images.map((img, idx) => (
                      <button
                        key={img.alt}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors active:scale-[0.98] ${
                          idx === activeIndex
                            ? 'border-[#be1e2d] bg-[#be1e2d] text-white dark:border-[#e03e4c] dark:bg-[#e03e4c]'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                      >
                        Screen {idx + 1}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (prev) => (prev - 1 + project.images.length) % project.images.length,
                        )
                      }
                      aria-label="Previous screenshot"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 active:scale-[0.98] dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      <CaretLeft size={16} weight="regular" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveIndex((prev) => (prev + 1) % project.images.length)}
                      aria-label="Next screenshot"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 active:scale-[0.98] dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      <CaretRight size={16} weight="regular" />
                    </button>
                  </div>
                </div>
              ) : null}

              <p className="mt-5 text-base leading-relaxed text-slate-700 max-w-[65ch] dark:text-slate-300">
                {project.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5 dark:border-slate-800">
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {project.images[activeIndex]?.alt}
                </p>
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#be1e2d] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#9f1825] active:scale-[0.98] dark:bg-[#e03e4c] dark:hover:bg-[#c82d3b]"
                  >
                    <span>{project.linkLabel}</span>
                    <ArrowUpRight size={16} weight="regular" />
                  </a>
                ) : (
                  <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
                    Internal enterprise system (private access)
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
