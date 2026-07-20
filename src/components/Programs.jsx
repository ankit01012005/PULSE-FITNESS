import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Flame } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';

const programs = [
  { category: 'Strength', name: 'Built for Power', duration: '8 Weeks', level: 'Intermediate', calories: '540 kcal', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80' },
  { category: 'Fat Loss', name: 'Ignite', duration: '6 Weeks', level: 'All levels', calories: '620 kcal', image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80' },
  { category: 'Mobility', name: 'Move Freely', duration: '4 Weeks', level: 'Beginner', calories: '280 kcal', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=80' },
  { category: 'CrossFit', name: 'Engine Room', duration: '10 Weeks', level: 'Advanced', calories: '700 kcal', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80' },
];

function Programs() {
  const [filter, setFilter] = useState('All');
  const filters = ['All', ...programs.map((program) => program.category)];
  const visiblePrograms = filter === 'All' ? programs : programs.filter((program) => program.category === filter);

  return (
    <section id="programs" className="section-space bg-gradient-to-b from-transparent via-[#16181D]/35 to-transparent">
      <div className="container-page">
        <SectionHeader eyebrow="Train your way" title="Programming with a point." description="Choose a goal. We’ll bring the structure, coaching, and momentum." />
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {filters.map((item) => <button key={item} onClick={() => setFilter(item)} className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${filter === item ? 'bg-[#00E676] text-black' : 'border border-white/[0.1] bg-white/[0.03] text-[#A0A0A0] hover:text-white'}`}>{item}</button>)}
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visiblePrograms.map((program, index) => (
            <motion.article layout key={program.name} className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#16181D]" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: index * 0.05 }}>
              <div className="relative aspect-[4/3] overflow-hidden"><img className="h-full w-full object-cover transition duration-500 group-hover:scale-110" src={program.image} alt="" /><div className="absolute inset-0 bg-gradient-to-t from-[#16181D] to-transparent" /><span className="absolute left-4 top-4 rounded-full bg-[#0B0B0D]/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur">{program.duration}</span></div>
              <div className="p-5"><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#00E676]">{program.category}</p><h3 className="mt-2 text-xl font-semibold">{program.name}</h3><div className="mt-3 flex items-center justify-between text-xs text-[#A0A0A0]"><span>{program.level}</span><span className="flex items-center gap-1"><Flame size={14} className="text-[#00E676]" />{program.calories}</span></div><a href="#pricing" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-white transition-colors hover:text-[#00E676]">Explore program <ArrowUpRight size={16} /></a></div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Programs;
