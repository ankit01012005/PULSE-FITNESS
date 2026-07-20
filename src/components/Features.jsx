import { motion } from 'framer-motion';
import { Activity, Apple, Dumbbell, HeartPulse, Radio, UsersRound } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';

const features = [
  [Dumbbell, 'Personal Coaching', 'Work one-on-one with performance coaches who understand your goals.'],
  [Apple, 'Smart Nutrition Plans', 'Fuel every session with flexible nutrition that fits your real life.'],
  [Activity, 'Workout Tracking', 'See every rep, milestone, and personal best in one focused dashboard.'],
  [HeartPulse, 'Active Recovery', 'Build resilience with mobility, breathwork, and expert recovery sessions.'],
  [UsersRound, 'Elite Community', 'Stay accountable alongside people who are raising their own bar.'],
  [Radio, 'Live Classes', 'Bring the studio energy home with live coaching, wherever you are.'],
];

function Features() {
  return (
    <section id="about" className="section-space">
      <div className="container-page">
        <SectionHeader eyebrow="The Pulse Method" title="Everything you need to move with purpose." description="An intelligent performance system that makes consistency feel inevitable." />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map(([Icon, title, description], index) => (
            <motion.article key={title} className="glass group rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#00E676]/40 hover:bg-[#1F222A]" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay: index * 0.06 }}>
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#00E676]/10 text-[#00E676] transition-transform duration-300 group-hover:scale-110"><Icon size={24} /></div>
              <h3 className="mt-5 text-xl font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A0A0A0]">{description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
