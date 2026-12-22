import {
  Browser,
  CloudArrowUp,
  HardDrives,
  ShieldCheck,
} from '@phosphor-icons/react';
import { CAPABILITIES, TOOLS } from '@/data/capabilities';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ToolIcon } from '@/components/ui/ToolIcon';

const CAPABILITY_ICONS = {
  frontend: Browser,
  backend: HardDrives,
  qa: ShieldCheck,
  devops: CloudArrowUp,
};

const CAPABILITY_CARD_CLASS =
  'group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-[#fcfdfe] p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#be1e2d]/35 hover:shadow-lg hover:shadow-slate-900/[0.06] motion-reduce:hover:translate-y-0 dark:border-slate-800 dark:bg-[#101624] dark:hover:border-[#e03e4c]/40 dark:hover:shadow-black/30';

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="border-t border-slate-200/80 py-20 sm:py-24 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="capabilities-heading"
            title="Capabilities & Toolchain"
            description="Core skills across frontend and backend engineering, quality assurance, and DevOps delivery."
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 md:auto-rows-fr">
          {CAPABILITIES.map((item, idx) => {
            const Icon = CAPABILITY_ICONS[item.icon] || Browser;
            return (
              <Reveal key={item.id} delay={idx * 0.05} className="h-full">
                <div className={CAPABILITY_CARD_CLASS}>
                  <div>
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200/90 bg-white text-[#be1e2d] transition-all duration-300 ease-out group-hover:scale-105 group-hover:border-[#be1e2d] group-hover:bg-[#be1e2d] group-hover:text-white motion-reduce:group-hover:scale-100 dark:border-slate-700/80 dark:bg-slate-900 dark:text-[#e03e4c] dark:group-hover:border-[#e03e4c] dark:group-hover:bg-[#e03e4c] dark:group-hover:text-white">
                      <Icon size={20} weight="regular" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold tracking-tight text-slate-900 transition-colors duration-200 group-hover:text-[#be1e2d] dark:text-slate-50 dark:group-hover:text-[#e03e4c]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200/90 bg-white/80 px-2.5 py-1 font-mono text-xs text-slate-700 transition-colors duration-200 group-hover:border-slate-300 dark:border-slate-700/80 dark:bg-slate-950/60 dark:text-slate-300 dark:group-hover:border-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-14 border-t border-slate-200/80 pt-10 dark:border-slate-800/80">
            <h3 className="text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              Tools
            </h3>

            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {TOOLS.map((tool) => (
                <li
                  key={tool.id}
                  className="group flex items-center gap-3 rounded-lg border border-slate-200/80 bg-[#fcfdfe] px-4 py-3 text-slate-700 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#be1e2d]/35 hover:text-slate-900 hover:shadow-md hover:shadow-slate-900/[0.05] motion-reduce:hover:translate-y-0 dark:border-slate-800 dark:bg-[#101624] dark:text-slate-300 dark:hover:border-[#e03e4c]/40 dark:hover:text-white dark:hover:shadow-black/25"
                >
                  <span className="transition-transform duration-200 ease-out group-hover:scale-110 group-hover:text-[#be1e2d] motion-reduce:group-hover:scale-100 dark:group-hover:text-[#e03e4c]">
                    <ToolIcon iconKey={tool.iconKey} label={tool.name} />
                  </span>
                  <span className="text-sm font-medium">{tool.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
