import { animate, motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 15, suffix: '+', label: 'Years Experience' },
  { value: 12000, suffix: '+', label: 'Members Strong' },
  { value: 350, suffix: '+', label: 'On-demand Workouts' },
  { value: 98, suffix: '%', label: 'Success Rate' },
];

function AnimatedStat({ stat, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return undefined;
    const controls = animate(0, stat.value, {
      duration: 1.35,
      delay: index * 0.1,
      ease: 'easeOut',
      onUpdate: (latest) => setCount(Math.round(latest)),
    });
    return () => controls.stop();
  }, [index, isInView, stat.value]);

  return (
    <motion.div ref={ref} className="text-center md:border-r md:border-white/[0.08] last:border-0" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.45, delay: index * 0.1 }}>
      <p className="text-3xl font-extrabold tracking-tight text-[#00E676] sm:text-4xl" aria-label={`${stat.value}${stat.suffix} ${stat.label}`}>{count.toLocaleString()}{stat.suffix}</p>
      <p className="mt-2 text-xs font-medium uppercase tracking-[0.12em] text-[#A0A0A0] sm:text-sm">{stat.label}</p>
    </motion.div>
  );
}

function Stats() {
  return (
    <section className="border-y border-white/[0.08] bg-[#16181D]/55 py-12 sm:py-16">
      <div className="container-page grid grid-cols-2 gap-y-10 md:grid-cols-4">
        {stats.map((stat, index) => <AnimatedStat key={stat.label} stat={stat} index={index} />)}
      </div>
    </section>
  );
}

export default Stats;
