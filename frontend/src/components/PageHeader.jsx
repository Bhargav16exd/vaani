import { motion } from "framer-motion";

export default function PageHeader({ eyebrow, title, italicTitle, description }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-ink-500"
      >
        {eyebrow}
      </motion.p>
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.05 }}
        className="font-display text-4xl font-medium leading-[1.1] tracking-tight text-ink-950 sm:text-5xl"
      >
        {title}
        {italicTitle && (
          <>
            <br />
            <span className="italic">{italicTitle}</span>
          </>
        )}
      </motion.h1>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-4 max-w-2xl text-balance text-lg text-ink-700"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
