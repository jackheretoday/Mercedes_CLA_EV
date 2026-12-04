import React from 'react'
import { Link } from 'react-router-dom'
import { BatteryCharging, Cpu, Leaf, Zap, ArrowRight } from 'lucide-react'
import EVRangeCalculator from '@/components/EVRangeCalculator'
import { VEHICLE_MODELS } from '@/data/models'
import { useCurrency } from '@/context/CurrencyContext'
import { usePageTitle } from '@/utils/usePageTitle'

export default function ElectricPage() {
  usePageTitle('Mercedes-EQ & Electric Innovation')
  const { formatPrice } = useCurrency()

  const eqModels = VEHICLE_MODELS.filter((m) => m.powertrain === 'Electric')

  const pillars = [
    {
      icon: Zap,
      title: '800-Volt MMA Architecture',
      desc: 'Debuting on the 2026 CLA Sedan EV, enabling up to 320 kW DC fast charging — adding 325 km in just 10 minutes.',
    },
    {
      icon: Cpu,
      title: 'MB.OS & Two-Speed Gearbox',
      desc: 'Chip-to-cloud operating system paired with a two-speed rear axle transmission for brisk city acceleration and serene highway efficiency.',
    },
    {
      icon: BatteryCharging,
      title: 'Bidirectional Charging Ready',
      desc: 'Supports Vehicle-to-Home (V2H) and Vehicle-to-Grid (V2G) energy storage when paired with compatible DC wallboxes.',
    },
    {
      icon: Leaf,
      title: 'Ambition 2039 Sustainability',
      desc: 'Net carbon-neutral manufacturing across Mercedes-Benz battery assembly plants with recycled secondary steel and aluminum.',
    },
  ]

  return (
    <div className="min-h-screen bg-[#fcfcfd] dark:bg-black text-zinc-900 dark:text-white pt-32 pb-24 px-6 lg:px-10 transition-colors duration-500">
      <div className="max-w-7xl mx-auto space-y-24">
        {/* Hero */}
        <header className="max-w-4xl space-y-6">
          <span className="text-[10px] font-michroma uppercase tracking-[0.5em] text-amber-600 dark:text-amber-400 block">
            Mercedes-EQ Intelligence
          </span>
          <h1 className="text-5xl sm:text-7xl font-black font-michroma tracking-tighter">
            ELECTRIC FUTURE
          </h1>
          <p className="text-zinc-600 dark:text-white/50 text-base sm:text-lg leading-relaxed">
            From the compact 800-volt CLA Sedan EV to the ultra-luxurious Maybach EQS 680, explore the engineering behind our zero-tailpipe-emission fleet.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              to="/configurator?model=cla-ev"
              className="px-7 py-4 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-black font-michroma text-xs font-bold uppercase tracking-wider"
            >
              Configure CLA EV in 3D
            </Link>
            <Link
              to="/compare"
              className="px-7 py-4 rounded-xl border border-black/15 dark:border-white/15 font-michroma text-xs uppercase tracking-wider"
            >
              Compare EQ Fleet
            </Link>
          </div>
        </header>

        {/* Pillars */}
        <section id="sustainability" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="p-6 rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-900/50 space-y-4 shadow-sm"
              >
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                  <Icon size={22} />
                </div>
                <h2 className="text-lg font-bold font-michroma">{item.title}</h2>
                <p className="text-xs text-zinc-600 dark:text-white/50 leading-relaxed">{item.desc}</p>
              </div>
            )
          })}
        </section>

        {/* Interactive Calculator */}
        <section>
          <EVRangeCalculator />
        </section>

        {/* All-Electric Lineup */}
        <section className="space-y-10">
          <div>
            <span className="text-[10px] font-michroma uppercase tracking-[0.4em] text-zinc-400 block mb-2">
              100% Battery Electric
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-michroma">The Mercedes-EQ Lineup</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {eqModels.map((model) => (
              <Link
                key={model.id}
                to={`/models/${model.slug}`}
                className="group p-6 rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-900/50 hover:border-amber-500/50 transition-all flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 mb-5">
                    <img
                      src={model.image}
                      alt={model.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <span className="text-[10px] font-michroma uppercase tracking-widest text-amber-600 dark:text-amber-400">
                    {model.specs.range}
                  </span>
                  <h3 className="text-xl font-bold font-michroma mt-1">{model.shortName}</h3>
                  <p className="text-xs text-zinc-500 dark:text-white/50 mt-2 line-clamp-2">
                    {model.tagline}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-black/5 dark:border-white/5 flex items-center justify-between">
                  <span className="text-sm font-bold">{formatPrice(model.priceInr)}</span>
                  <span className="inline-flex items-center gap-1 text-xs font-michroma uppercase group-hover:translate-x-1 transition-transform">
                    Details <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
