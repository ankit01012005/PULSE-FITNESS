import { motion } from 'framer-motion';
import { Camera, CirclePlay } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';

const coaches = [
  { name: 'Maya Chen', specialty: 'Strength & Conditioning', experience: '12 years coaching', image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=700&q=80' },
  { name: 'Ethan Cole', specialty: 'Performance & Mobility', experience: '10 years coaching', image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=700&q=80' },
  { name: 'Sofia Ramos', specialty: 'Mindful Movement', experience: '8 years coaching', image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=700&q=80' },
];

function Trainers() {
  return (
    <section id="trainers" className="section-space">
      <div className="container-page">
        <SectionHeader eyebrow="Meet your coaches" title="Expertise that meets you where you are." description="World-class coaches who believe strength is more than a number." />
        <div className="grid gap-6 md:grid-cols-3">
          {coaches.map((coach, index) => (
            <motion.article key={coach.name} className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#16181D]" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
              <div className="relative aspect-[4/4.6] overflow-hidden"><img className="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0" src={coach.image} alt={`Coach ${coach.name}`} /><div className="absolute inset-0 bg-gradient-to-t from-[#16181D] via-transparent to-transparent" /></div>
              <div className="-mt-16 relative p-6"><h3 className="text-2xl font-semibold">{coach.name}</h3><p className="mt-1 text-sm text-[#00E676]">{coach.specialty}</p><div className="mt-5 flex items-center justify-between"><span className="text-xs text-[#A0A0A0]">{coach.experience}</span><div className="flex gap-2"><a className="grid h-8 w-8 place-items-center rounded-full bg-white/[0.07] text-[#A0A0A0] hover:text-[#00E676]" href="#footer" aria-label={`${coach.name} on Instagram`}><Camera size={15} /></a><a className="grid h-8 w-8 place-items-center rounded-full bg-white/[0.07] text-[#A0A0A0] hover:text-[#00E676]" href="#footer" aria-label={`${coach.name} on X`}>𝕏</a><a className="grid h-8 w-8 place-items-center rounded-full bg-white/[0.07] text-[#A0A0A0] hover:text-[#00E676]" href="#footer" aria-label={`${coach.name} on YouTube`}><CirclePlay size={15} /></a></div></div></div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Trainers;
