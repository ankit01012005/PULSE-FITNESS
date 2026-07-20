import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import SectionHeader from './ui/SectionHeader';

const faqs = [
  ['Is Pulse right for beginners?', 'Absolutely. Every plan has clear movement guidance, scalable options, and coaching support so you can start exactly where you are.'],
  ['Can I work out at home?', 'Yes. Our library includes equipment-free, home-gym, and full-gym sessions. Your plan adapts to the equipment you have.'],
  ['How does the free trial work?', 'Enjoy complete Pro access for seven days. You will only be charged when the trial ends, and you can cancel at any time before then.'],
  ['Can I change or cancel my membership?', 'Of course. You can switch plans or cancel directly from your account, with no long-term contracts or hidden fees.'],
];

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section-space"><div className="container-page max-w-4xl"><SectionHeader eyebrow="Got questions?" title="We have straight answers." />
      <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
        {faqs.map(([question, answer], index) => { const expanded = open === index; return <div key={question} className="py-1"><button className="flex w-full items-center justify-between gap-6 py-5 text-left text-base font-semibold text-white sm:text-lg" onClick={() => setOpen(expanded ? -1 : index)} aria-expanded={expanded}><span>{question}</span><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/[0.06] text-[#00E676]">{expanded ? <Minus size={17} /> : <Plus size={17} />}</span></button><AnimatePresence initial={false}>{expanded && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden"><p className="max-w-2xl pb-5 text-sm leading-relaxed text-[#A0A0A0] sm:text-base">{answer}</p></motion.div>}</AnimatePresence></div>; })}
      </div>
    </div></section>
  );
}

export default FAQ;
