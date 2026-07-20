import { motion } from 'framer-motion';
import { Play, Sparkles } from 'lucide-react';
import Button from './ui/Button';

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pb-14 pt-32 sm:pb-20 sm:pt-40 lg:pb-28 lg:pt-44">
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#00E676]/[0.09] blur-[130px]" />
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease: 'easeOut' }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#00E676]/25 bg-[#00E676]/10 px-3 py-1.5 text-xs font-bold tracking-[0.16em] text-[#00E676]"><Sparkles size={14} /> NEW SEASON 2026</div>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[72px]">Transform your body. <span className="text-[#00E676]">Transform your life.</span></h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A0A0A0] md:text-lg">Precision coaching, smarter programming, and a community that keeps you moving forward—one powerful session at a time.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#pricing" size="lg">Start free trial</Button>
            <Button href="#programs" variant="outline" size="lg" icon={Play}>View programs</Button>
          </div>
          <p className="mt-5 text-sm text-[#A0A0A0]">No contracts. Cancel anytime. Your first 7 days are on us.</p>
        </motion.div>

        <motion.div className="relative mx-auto w-full max-w-[580px]" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.75, delay: 0.12 }}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/[0.1] shadow-2xl sm:aspect-[1.05] lg:aspect-[4/5]">
            <img className="h-full w-full object-cover object-center grayscale-[25%]" src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1100&q=85" alt="Athlete preparing for an intense gym session" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-transparent to-black/25" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8"><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00E676]">Train with intent</p><p className="mt-2 max-w-[240px] text-xl font-semibold">A stronger standard, built around you.</p></div>
          </div>
          <div className="animate-float absolute -left-3 top-[16%] rounded-2xl border border-white/[0.12] bg-[#16181D]/85 px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:-left-10">
            <p className="text-xl font-bold text-[#00E676]">12K+</p><p className="text-xs text-[#A0A0A0]">Active Members</p>
          </div>
          <div className="animate-float-delayed absolute -bottom-5 right-3 rounded-2xl border border-white/[0.12] bg-[#16181D]/85 px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:-right-7">
            <p className="text-xl font-bold text-[#00E676]">98%</p><p className="text-xs text-[#A0A0A0]">Success Rate</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
