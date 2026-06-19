import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({ eyebrow, title, description, align = 'center' }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
      className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber-400">
        <span className="h-px w-6 bg-amber-400" />
        {eyebrow}
      </span>
      <h2 className="mt-3 font-display text-2xl font-bold text-steel-100 sm:text-3xl">{title}</h2>
      {description && <p className="mt-3 text-sm text-steel-400 sm:text-base">{description}</p>}
    </motion.div>
  );
}
