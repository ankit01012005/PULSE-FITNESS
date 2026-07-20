import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from './ui/Button';
import SectionHeader from './ui/SectionHeader';

const plans = [
  { name: 'Basic', price: '29', description: 'Build a sustainable training rhythm.', features: ['On-demand workout library', 'Progress tracking', 'Community access'] },
  { name: 'Pro', price: '59', description: 'The complete Pulse training system.', features: ['Everything in Basic', 'Personalized training plan', 'Weekly coach check-ins', 'Live classes + recovery'], featured: true },
  { name: 'Elite', price: '129', description: 'An uncompromising performance partnership.', features: ['Everything in Pro', '1:1 performance coaching', 'Custom nutrition strategy', 'Priority support'] },
];

function Pricing() {
  return (
    <section id="pricing" className="section-space bg-[#16181D]/35">
      <div className="container-page"><SectionHeader eyebrow="Membership" title="Invest in the person you’re becoming." description="Choose the level of support that moves you forward. Switch or cancel whenever you need." />
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">
          {plans.map((plan, index) => <motion.article key={plan.name} className={`relative flex flex-col rounded-2xl border p-7 ${plan.featured ? 'border-[#00E676] bg-[#16181D] shadow-[0_0_40px_-8px_rgba(0,230,118,0.35)]' : 'border-white/[0.08] bg-[#16181D]/70'}`} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
            {plan.featured && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#00E676] px-3 py-1 text-[10px] font-extrabold tracking-[0.16em] text-black">MOST POPULAR</span>}
            <h3 className="text-xl font-semibold">{plan.name}</h3><p className="mt-3 min-h-12 text-sm leading-relaxed text-[#A0A0A0]">{plan.description}</p><div className="mt-6 flex items-end gap-1"><span className="text-5xl font-bold tracking-tight">${plan.price}</span><span className="mb-1 text-sm text-[#A0A0A0]">/ month</span></div><ul className="my-8 space-y-4">{plan.features.map((feature) => <li key={feature} className="flex items-center gap-3 text-sm text-[#A0A0A0]"><Check className="shrink-0 text-[#00E676]" size={18} />{feature}</li>)}</ul><Button href="#cta" variant={plan.featured ? 'primary' : 'outline'} className="mt-auto w-full">Choose {plan.name}</Button>
          </motion.article>)}
        </div>
      </div>
    </section>
  );
}

export default Pricing;
