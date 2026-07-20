import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Button from './ui/Button';

function CTA() {
  return (
    <section id="cta" className="pb-20 sm:pb-28"><div className="container-page"><motion.div className="relative isolate overflow-hidden rounded-[2rem] border border-[#00E676]/25 bg-gradient-to-br from-[#00E676]/20 via-[#16181D] to-[#0B0B0D] px-6 py-14 text-center sm:px-12 sm:py-20" initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}><div className="absolute -left-24 top-0 -z-10 h-64 w-64 rounded-full bg-[#00E676]/20 blur-[90px]" /><div className="absolute -bottom-32 right-0 -z-10 h-72 w-72 rounded-full bg-[#00E676]/15 blur-[100px]" /><p className="eyebrow justify-center">Your next chapter</p><h2 className="mx-auto max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">Your strongest self starts today.</h2><p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#A0A0A0] md:text-lg">Join thousands of members turning small, intentional actions into lasting strength.</p><Button href="#pricing" size="lg" icon={ArrowRight} className="mt-8">Join now</Button></motion.div></div></section>
  );
}

export default CTA;
