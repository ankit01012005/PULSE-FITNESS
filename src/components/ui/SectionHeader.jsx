import { motion } from 'framer-motion';

function SectionHeader({ eyebrow, title, description, align = 'center' }) {
  const alignment = align === 'left' ? 'items-start text-left' : 'items-center text-center';

  return (
    <motion.div
      className={`mx-auto mb-12 flex max-w-3xl flex-col ${alignment}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55 }}
    >
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-[40px]">{title}</h2>
      {description && <p className="mt-4 text-base leading-relaxed text-[#A0A0A0] md:text-lg">{description}</p>}
    </motion.div>
  );
}

export default SectionHeader;
