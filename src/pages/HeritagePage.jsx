import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { usePageTitle } from '@/utils/usePageTitle'

const MILESTONES = [
  {
    year: '1886',
    title: 'The Patent-Motorwagen',
    desc: 'Carl Benz patents the first internal-combustion automobile in Mannheim, igniting 140 years of mobility.',
  },
  {
    year: '1901',
    title: 'Mercedes 35 HP',
    desc: 'Wilhelm Maybach designs the first modern automobile architecture with low center of gravity and honeycomb radiator.',
  },
  {
    year: '1954',
    title: '300 SL Gullwing',
    desc: 'Tubular spaceframe engineering and direct fuel injection define an enduring design icon.',
  },
  {
    year: '2021',
    title: 'EQS & MBUX Hyperscreen',
    desc: 'All-electric flagship architecture with 0.20 Cd aerodynamics and zero-layer digital glass cockpit.',
  },
  {
    year: '2026',
    title: 'CLA Sedan EV & 140 Years',
    desc: '800-volt MMA electric platform delivering 792 km WLTP range and AI-native MB.OS intelligence.',
  },
]

export default function HeritagePage() {
  usePageTitle('140 Years Heritage & Brand')

  return (
    <div className="min-h-screen bg-[#fcfcfd] dark:bg-black text-zinc-900 dark:text-white pt-32 pb-24 px-6 lg:px-10 transition-colors duration-500">
      <div className="max-w-5xl mx-auto space-y-20">
        <header className="text-center space-y-6">
          <img
            src="/other_images/logo-140years.webp"
            alt="Mercedes-Benz 140 Years"
            className="h-20 mx-auto object-contain filter invert dark:invert-0"
          />
          <span className="text-[10px] font-michroma uppercase tracking-[0.5em] text-amber-600 dark:text-amber-400 block">
            1886 — 2026
          </span>
          <h1 className="text-5xl sm:text-7xl font-black font-michroma tracking-tighter">
            140 YEARS OF THE STAR
          </h1>
          <p className="text-zinc-600 dark:text-white/50 max-w-2xl mx-auto leading-relaxed">
            From the world’s first patented automobile to software-defined 800-volt electric luxury, trace the milestones that shaped modern motoring.
          </p>
        </header>

        <div className="relative border-l border-black/15 dark:border-white/15 pl-8 sm:pl-12 space-y-12">
          {MILESTONES.map((item, idx) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="relative p-8 rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-950 shadow-sm"
            >
              <span className="absolute -left-[41px] sm:-left-[57px] top-9 w-4 h-4 rounded-full bg-amber-500 ring-4 ring-[#fcfcfd] dark:ring-black" />
              <span className="text-xs font-michroma uppercase tracking-[0.3em] text-amber-600 dark:text-amber-400">
                {item.year}
              </span>
              <h2 className="text-2xl font-bold font-michroma mt-2 mb-3">{item.title}</h2>
              <p className="text-sm text-zinc-600 dark:text-white/60 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center pt-6">
          <Link
            to="/configurator?model=cla-ev"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-black font-michroma text-xs font-bold uppercase tracking-widest hover:opacity-90"
          >
            <span>Configure the Next Era</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  )
}
