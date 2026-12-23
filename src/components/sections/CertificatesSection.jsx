'use client';

import { useRef, useState } from 'react';
import {
  ArrowUpRight,
  CaretDown,
  CaretLeft,
  CaretRight,
  CaretUp,
  MagnifyingGlassPlus,
} from '@phosphor-icons/react';
import { CERTIFICATES } from '@/data/certificates';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

const MOBILE_INITIAL_COUNT = 3;

export function CertificatesSection({ onSelectCertificate }) {
  const trackRef = useRef(null);
  const [showAllMobile, setShowAllMobile] = useState(false);

  const scrollTrack = (direction) => {
    if (!trackRef.current) return;
    const distance = Math.min(420, trackRef.current.clientWidth * 0.85);
    trackRef.current.scrollBy({
      left: direction * distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="border-t border-slate-200/80 py-20 sm:py-24 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="certificates-heading"
            title="Certifications"
            description="Verified training programs and technical competency credentials from AWS Academy, Dicoding, DBS Foundation, Indosat Ooredoo Hutchison, and UIN Malang."
          />
        </Reveal>

        <div className="mt-6 hidden items-center justify-end gap-2 sm:flex">
          <button
            type="button"
            onClick={() => scrollTrack(-1)}
            aria-label="Scroll certificates left"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-[#fcfdfe] text-slate-700 transition-colors hover:bg-slate-100 active:scale-[0.98] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <CaretLeft size={16} weight="regular" />
          </button>
          <button
            type="button"
            onClick={() => scrollTrack(1)}
            aria-label="Scroll certificates right"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-[#fcfdfe] text-slate-700 transition-colors hover:bg-slate-100 active:scale-[0.98] dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <CaretRight size={16} weight="regular" />
          </button>
        </div>

        <div
          ref={trackRef}
          className="mt-8 grid grid-cols-1 gap-5 sm:mt-2 sm:flex sm:snap-x sm:snap-mandatory sm:gap-6 sm:overflow-x-auto sm:pt-2 sm:pb-5 sm:scroll-smooth"
        >
          {CERTIFICATES.map((cert, index) => {
            const hiddenOnMobile = !showAllMobile && index >= MOBILE_INITIAL_COUNT;
            return (
              <article
                key={cert.id}
                className={`group w-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-[#fcfdfe] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#be1e2d]/35 hover:shadow-lg hover:shadow-slate-900/[0.07] motion-reduce:hover:translate-y-0 sm:flex sm:w-[360px] sm:shrink-0 sm:snap-start dark:border-slate-800 dark:bg-[#101624] dark:hover:border-[#e03e4c]/40 dark:hover:shadow-black/35 ${
                  hiddenOnMobile ? 'hidden' : 'flex'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectCertificate(cert)}
                  className="block w-full overflow-hidden border-b border-slate-200/80 bg-slate-100 text-left dark:border-slate-800 dark:bg-slate-900"
                  aria-label={`View full certificate: ${cert.title}`}
                >
                  <img
                    src={cert.image}
                    alt={cert.alt}
                    loading="lazy"
                    className="aspect-[16/11] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
                  />
                </button>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {cert.issuedDate}
                    </p>
                    <h3 className="mt-1.5 text-base font-semibold leading-snug text-slate-900 transition-colors duration-200 group-hover:text-[#be1e2d] dark:text-slate-50 dark:group-hover:text-[#e03e4c]">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      {cert.issuer}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {cert.subtitle}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-200/80 pt-3.5 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => onSelectCertificate(cert)}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium text-slate-700 transition-colors hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                    >
                      <MagnifyingGlassPlus size={15} weight="regular" />
                      <span>Preview</span>
                    </button>

                    {cert.verifyUrl ? (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-medium text-[#be1e2d] transition-colors hover:text-[#9f1825] dark:text-[#e03e4c] dark:hover:text-[#f06672]"
                      >
                        <span>Verify</span>
                        <ArrowUpRight size={14} weight="regular" />
                      </a>
                    ) : (
                      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        Verified PDF Record
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {CERTIFICATES.length > MOBILE_INITIAL_COUNT ? (
          <div className="mt-6 sm:hidden">
            <button
              type="button"
              onClick={() => setShowAllMobile((prev) => !prev)}
              aria-expanded={showAllMobile}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-[#fcfdfe] px-4 py-2.5 text-sm font-medium text-slate-900 transition-colors hover:border-slate-400 hover:bg-slate-100 active:scale-[0.98]"
            >
              {showAllMobile ? (
                <>
                  <span>Show Fewer Certificates</span>
                  <CaretUp size={15} weight="regular" />
                </>
              ) : (
                <>
                  <span>View All Certificates ({CERTIFICATES.length})</span>
                  <CaretDown size={15} weight="regular" />
                </>
              )}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
