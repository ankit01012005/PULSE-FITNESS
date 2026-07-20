import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';

const testimonials = [
  { quote: 'I stopped chasing quick fixes and started building a life I actually love living in. Pulse made training the best part of my day.', name: 'Aisha Patel', role: 'Member for 2 years', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80' },
  { quote: 'The programming is brilliant. I feel stronger, more mobile, and far more confident than I did in my twenties.', name: 'Daniel Reid', role: 'Member for 18 months', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80' },
  { quote: 'Having a coach who adjusts my plan around my actual schedule has changed everything. Consistency finally feels simple.', name: 'Meera Shah', role: 'Member for 9 months', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80' },
];

function Testimonials() {
  return (
    <section className="section-space">
      <div className="container-page"><SectionHeader eyebrow="Member stories" title="Progress you can feel beyond the gym." />
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => <motion.figure key={testimonial.name} className="glass flex flex-col rounded-2xl p-6" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}><div className="flex gap-1 text-[#00E676]">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}</div><blockquote className="mt-5 flex-1 text-base leading-relaxed text-white">“{testimonial.quote}”</blockquote><figcaption className="mt-7 flex items-center gap-3"><img className="h-10 w-10 rounded-full object-cover" src={testimonial.image} alt="" /><div><p className="text-sm font-semibold">{testimonial.name}</p><p className="text-xs text-[#A0A0A0]">{testimonial.role}</p></div></figcaption></motion.figure>)}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
