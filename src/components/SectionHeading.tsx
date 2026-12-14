import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  action?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  theme = 'light',
  action,
}: SectionHeadingProps) {
  const isDark = theme === 'dark';
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`${
        isCenter ? 'text-center mx-auto max-w-2xl' : 'flex flex-col md:flex-row md:items-end justify-between gap-6'
      }`}
    >
      <div className={isCenter ? '' : 'max-w-2xl'}>
        <div
          className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] mb-3 ${
            isDark ? 'text-[#D6A64F]' : 'text-[#174B82]'
          }`}
        >
          <span className="inline-block w-6 h-[2px] bg-[#D6A64F]" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>

        <h2
          className={`text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15] ${
            isDark ? 'text-white' : 'text-[#101B2B]'
          }`}
        >
          {title}
        </h2>

        {subtitle && (
          <p
            className={`mt-4 text-base sm:text-lg leading-relaxed ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>

      {action && !isCenter && <div className="shrink-0">{action}</div>}
    </motion.div>
  );
}
