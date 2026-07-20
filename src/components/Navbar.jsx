import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Button from './ui/Button';

const links = [
  ['Programs', '#programs'],
  ['Coaches', '#trainers'],
  ['Membership', '#pricing'],
  ['About', '#about'],
];

function Brand() {
  return (
    <a href="#top" className="flex items-center gap-2 text-xl font-extrabold tracking-tight" aria-label="Pulse home">
      PULSE<span className="h-2.5 w-2.5 rounded-full bg-[#00E676] shadow-[0_0_14px_#00E676]" />
    </a>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#0B0B0D]/80 backdrop-blur-md">
      <nav className="container-page flex h-[76px] items-center justify-between" aria-label="Main navigation">
        <Brand />
        <div className="hidden items-center gap-8 lg:flex">
          {links.map(([label, href]) => <a key={href} className="text-sm text-[#A0A0A0] transition-colors hover:text-white" href={href}>{label}</a>)}
        </div>
        <div className="hidden lg:block"><Button href="#pricing" size="sm">Start training</Button></div>
        <button className="grid h-10 w-10 place-items-center rounded-full text-white hover:bg-white/10 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
          <Menu size={23} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.button aria-label="Close menu overlay" className="fixed inset-0 bg-black/60 lg:hidden" onClick={closeMenu} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.div className="fixed inset-y-0 right-0 flex w-[min(86vw,360px)] flex-col border-l border-white/[0.08] bg-[#16181D] p-6 shadow-2xl lg:hidden" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 28, stiffness: 280 }}>
              <div className="flex items-center justify-between"><Brand /><button onClick={closeMenu} className="grid h-10 w-10 place-items-center rounded-full hover:bg-white/10" aria-label="Close menu"><X /></button></div>
              <div className="mt-16 flex flex-col gap-2">
                {links.map(([label, href]) => <a key={href} onClick={closeMenu} className="rounded-xl px-4 py-4 text-lg font-medium text-white hover:bg-white/[0.06]" href={href}>{label}</a>)}
              </div>
              <Button href="#pricing" onClick={closeMenu} className="mt-auto w-full" size="lg">Start training</Button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
