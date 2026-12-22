'use client';

import { ArrowUpRight, Images } from '@phosphor-icons/react';
import { PROJECTS } from '@/data/projects';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

function ProjectVisual({ project, isWide = false }) {
  if (project.aspect === 'mobile') {
    return (
      <div className="flex min-h-[280px] items-center justify-center gap-3 overflow-hidden bg-slate-100 px-5 py-6 sm:gap-5 sm:px-8 lg:h-full dark:bg-slate-900/90">
        {project.images.map((img) => (
          <img
            key={img.alt}
            src={img.src}
            alt={img.alt}
            loading="lazy"
            className="max-h-[300px] w-auto rounded-lg border border-slate-200/80 object-contain shadow-md shadow-slate-900/10 transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100 dark:border-slate-700/80"
          />
        ))}
      </div>
    );
  }

  if (isWide) {
    return (
      <div className="flex items-center justify-center overflow-hidden bg-slate-100 p-4 sm:p-6 lg:h-full dark:bg-slate-900/90">
        <img
          src={project.images[0].src}
          alt={project.images[0].alt}
          loading="lazy"
          className="max-h-[340px] w-full rounded-lg border border-slate-200/80 object-contain shadow-sm transition-transform duration-300 ease-out group-hover:scale-[1.02] motion-reduce:group-hover:scale-100 dark:border-slate-700/80"
        />
      </div>
    );
  }

  return (
    <div className="aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-900/90">
      <img
        src={project.images[0].src}
        alt={project.images[0].alt}
        loading="lazy"
        className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
      />
    </div>
  );
}

function WideProjectRow({ project, onSelectProject, reverse = false }) {
  return (
    <Reveal>
      <article className="group grid grid-cols-1 overflow-hidden rounded-xl border border-slate-200 bg-[#fcfdfe] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#be1e2d]/35 hover:shadow-lg hover:shadow-slate-900/[0.07] motion-reduce:hover:translate-y-0 lg:grid-cols-12 dark:border-slate-800 dark:bg-[#101624] dark:hover:border-[#e03e4c]/40 dark:hover:shadow-black/35">
        <button
          type="button"
          onClick={() => onSelectProject(project)}
          className={`block w-full border-b border-slate-200/80 text-left lg:col-span-7 lg:border-b-0 dark:border-slate-800 ${
            reverse ? 'lg:order-2 lg:border-l' : 'lg:border-r'
          }`}
          aria-label={`Inspect screenshots for ${project.title}`}
        >
          <ProjectVisual project={project} isWide />
        </button>

        <div
          className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 ${
            reverse ? 'lg:order-1' : ''
          }`}
        >
          <div>
            <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
              {project.category}
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 transition-colors duration-200 group-hover:text-[#be1e2d] dark:text-slate-50 dark:group-hover:text-[#e03e4c]">
              {project.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.summary}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 transition-colors duration-200 group-hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:group-hover:border-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={() => onSelectProject(project)}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#be1e2d] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#9f1825] active:scale-[0.98] dark:bg-[#e03e4c] dark:hover:bg-[#c82d3b]"
            >
              <Images size={16} weight="regular" />
              <span>Inspect Screens ({project.images.length})</span>
            </button>

            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium text-[#be1e2d] transition-colors hover:text-[#9f1825] dark:text-[#e03e4c] dark:hover:text-[#f06672]"
              >
                <span>{project.linkLabel}</span>
                <ArrowUpRight size={15} weight="regular" />
              </a>
            ) : (
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {project.linkLabel}
              </span>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function ProjectsSection({ onSelectProject }) {
  const leadProject = PROJECTS[0] ?? null;
  const remainingProjects = PROJECTS.slice(1);
  const hasOddRemainder = remainingProjects.length % 2 === 1;
  const gridProjects = hasOddRemainder
    ? remainingProjects.slice(0, -1)
    : remainingProjects;
  const closingProject = hasOddRemainder
    ? remainingProjects[remainingProjects.length - 1]
    : null;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-slate-200/80 py-20 sm:py-24 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="projects-heading"
            title="Selected Projects"
            description="Production systems and applications across internal operations, HR payroll, e-commerce, financial analytics, and mobile guidance."
          />
        </Reveal>

        <div className="mt-10 space-y-8">
          {leadProject ? (
            <WideProjectRow project={leadProject} onSelectProject={onSelectProject} />
          ) : null}

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {gridProjects.map((project, index) => (
              <Reveal key={project.id} delay={(index % 2) * 0.06}>
                <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-[#fcfdfe] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#be1e2d]/35 hover:shadow-lg hover:shadow-slate-900/[0.07] motion-reduce:hover:translate-y-0 dark:border-slate-800 dark:bg-[#101624] dark:hover:border-[#e03e4c]/40 dark:hover:shadow-black/35">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="block w-full border-b border-slate-200/80 text-left dark:border-slate-800"
                    aria-label={`Inspect screenshots for ${project.title}`}
                  >
                    <ProjectVisual project={project} />
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        {project.category}
                      </p>
                      <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-slate-900 transition-colors duration-200 group-hover:text-[#be1e2d] dark:text-slate-50 dark:group-hover:text-[#e03e4c]">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {project.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-xs text-slate-700 transition-colors duration-200 group-hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:group-hover:border-slate-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-100 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        <Images size={15} weight="regular" />
                        <span>Screens ({project.images.length})</span>
                      </button>

                      {project.link ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium text-[#be1e2d] transition-colors hover:text-[#9f1825] dark:text-[#e03e4c] dark:hover:text-[#f06672]"
                        >
                          <span>{project.linkLabel}</span>
                          <ArrowUpRight size={15} weight="regular" />
                        </a>
                      ) : (
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {project.linkLabel}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {closingProject ? (
            <WideProjectRow
              project={closingProject}
              onSelectProject={onSelectProject}
              reverse
            />
          ) : null}
        </div>
      </div>
    </section>
  );
}
