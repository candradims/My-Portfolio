import { ArrowRight } from '@phosphor-icons/react';
import { PRIMARY_CONTACT_CTA } from '@/constants/layout';
import { PROFILE } from '@/data/profile';
import { Reveal } from '@/components/ui/Reveal';

export function HeroSection() {
  return (
    <section
      id="top"
      className="flex min-h-[calc(100dvh-4rem)] items-center py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal immediate delay={0}>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#be1e2d] dark:text-[#e03e4c]">
                {PROFILE.eyebrow}
              </p>
            </Reveal>

            <Reveal immediate delay={0.08}>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight leading-[1.08] text-slate-900 sm:text-5xl lg:text-6xl dark:text-slate-50">
                {PROFILE.headline}
              </h1>
            </Reveal>

            <Reveal immediate delay={0.14}>
              <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                {PROFILE.subtext}
              </p>
            </Reveal>

            <Reveal immediate delay={0.2}>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#be1e2d] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#9f1825] active:scale-[0.98] dark:bg-[#e03e4c] dark:hover:bg-[#c82d3b]"
                >
                  <span>View Projects</span>
                  <ArrowRight size={16} weight="regular" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center whitespace-nowrap rounded-lg border border-slate-300 bg-[#fcfdfe] px-5 py-3 text-sm font-medium text-slate-900 transition-colors hover:border-slate-400 hover:bg-slate-100 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-800"
                >
                  {PRIMARY_CONTACT_CTA}
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal immediate delay={0.16} className="lg:col-span-5">
            <div className="mx-auto max-w-sm lg:ml-auto lg:mr-0 lg:max-w-md">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/40">
                <img
                  src={PROFILE.portrait.src}
                  alt={PROFILE.portrait.alt}
                  width={761}
                  height={1014}
                  fetchPriority="high"
                  className="aspect-[4/5] max-h-[500px] w-full object-cover object-top"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
