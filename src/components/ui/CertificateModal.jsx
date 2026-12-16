'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, X } from '@phosphor-icons/react';
import { MOTION_EASE, Z_INDEX } from '@/constants/layout';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';

export function CertificateModal({ certificate, onClose }) {
  const prefersReducedMotion = useReducedMotion();

  useBodyScrollLock(Boolean(certificate), onClose);

  return (
    <AnimatePresence>
      {certificate ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          className={`fixed inset-0 ${Z_INDEX.modal} flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm sm:p-6`}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className="max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-xl border border-slate-200 bg-[#fcfdfe] shadow-2xl shadow-slate-950/20 dark:border-slate-800 dark:bg-[#101624]"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 8 }}
            transition={{ duration: 0.25, ease: MOTION_EASE }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
              <div>
                <h3
                  id="certificate-modal-title"
                  className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-50"
                >
                  {certificate.title}
                </h3>
                <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                  {certificate.issuer}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 active:scale-[0.98] dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X size={18} weight="regular" />
              </button>
            </div>

            <div className="p-6">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
                <img
                  src={certificate.image}
                  alt={certificate.alt}
                  className="h-auto w-full object-contain"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {certificate.subtitle}
                  </p>
                  <p className="font-mono text-xs text-slate-600 dark:text-slate-400">
                    Issued {certificate.issuedDate} / ID: {certificate.credentialId}
                  </p>
                </div>

                {certificate.verifyUrl ? (
                  <a
                    href={certificate.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#be1e2d] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#9f1825] active:scale-[0.98] dark:bg-[#e03e4c] dark:hover:bg-[#c82d3b]"
                  >
                    <span>Verify Credential</span>
                    <ArrowUpRight size={16} weight="regular" />
                  </a>
                ) : null}
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
