import { PROFILE } from '@/data/profile';
import { Reveal } from '@/components/ui/Reveal';

export function AboutSection() {
  const [leadParagraph, ...supportingParagraphs] = PROFILE.aboutParagraphs;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-slate-200/80 py-20 sm:py-24 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <h2
              id="about-heading"
              className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50"
            >
              About
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-8">
            <p className="text-lg font-medium leading-relaxed text-slate-900 sm:text-xl dark:text-slate-100">
              {leadParagraph}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-8 border-t border-slate-200/80 pt-8 sm:grid-cols-2 dark:border-slate-800/80">
              {supportingParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-slate-600 dark:text-slate-300"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
