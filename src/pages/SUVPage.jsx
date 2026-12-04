import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight, ArrowRight, Heart } from 'lucide-react'
import { VEHICLE_MODELS } from '@/data/models'
import { useCurrency } from '@/context/CurrencyContext'
import { useGarage } from '@/context/GarageContext'
import { usePageTitle } from '@/utils/usePageTitle'
import { cn } from '@/lib/utils'

const SUVPage = () => {
  usePageTitle('SUV Range')
  const { formatPrice } = useCurrency()
  const { toggleGarageModel, isSavedInGarage, openBooking } = useGarage()

  const suvModels = VEHICLE_MODELS.filter((m) => m.category === 'SUV Range')

  return (
    <div className="min-h-screen bg-[#fcfcfd] dark:bg-black text-zinc-900 dark:text-white pt-32 pb-20 px-6 lg:px-10 relative overflow-hidden transition-colors duration-500">
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-black/5 dark:bg-white/5 blur-[150px] rounded-full pointer-events-none" />

      <header className="max-w-7xl mx-auto mb-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[10px] uppercase tracking-[0.5em] text-zinc-500 dark:text-white/40 mb-4 block">
            The Range
          </span>
          <h1 className="text-5xl sm:text-7xl font-bold font-michroma tracking-tighter mb-6">SUV RANGE</h1>
          <p className="text-zinc-600 dark:text-white/40 max-w-2xl text-base sm:text-lg leading-relaxed">
            From the agile GLC to the majestic GLS, explore our lineup of SUVs that redefine luxury, capability, and performance.
          </p>
        </motion.div>
      </header>

      <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10">
        {suvModels.map((car, index) => {
          const saved = isSavedInGarage(car.id)
          return (
            <motion.div
              key={car.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group relative bg-white dark:bg-zinc-900/40 rounded-3xl overflow-hidden border border-black/10 dark:border-white/5 hover:border-black/20 dark:hover:border-white/20 transition-all duration-500 shadow-sm hover:shadow-xl"
            >
              <div className="p-8 sm:p-10 pb-0">
                <div className="flex justify-between items-start mb-2 gap-4">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold font-michroma mb-1">{car.shortName}</h2>
                    <p className="text-zinc-500 dark:text-white/40 uppercase tracking-widest text-[10px]">
                      {car.tagline}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[10px] uppercase tracking-widest text-zinc-400 dark:text-white/30 block mb-1">
                      Starting from
                    </span>
                    <span className="text-lg font-bold text-zinc-800 dark:text-white/80">
                      {formatPrice(car.priceInr)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative aspect-[16/9] w-full mt-4 group-hover:scale-105 transition-transform duration-700">
                <img src={car.image} alt={car.name} className="w-full h-full object-contain" />
              </div>

              <div className="p-8 sm:p-10 pt-4 flex gap-3">
                <Link
                  to={`/models/${car.slug}`}
                  className="flex-1 py-4 bg-zinc-900 text-white dark:bg-white dark:text-black font-bold text-xs uppercase tracking-widest rounded-xl hover:opacity-90 transition-colors flex items-center justify-center gap-2"
                >
                  <span>Explore</span>
                  <ChevronRight size={16} />
                </Link>
                <button
                  type="button"
                  onClick={() => openBooking({ modelName: car.name, type: 'Test Drive' })}
                  className="px-5 py-4 bg-black/5 dark:bg-white/5 text-zinc-800 dark:text-white border border-black/10 dark:border-white/10 font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
                >
                  Book Drive
                </button>
                <button
                  type="button"
                  onClick={() => toggleGarageModel(car)}
                  aria-label={saved ? 'Remove from garage' : 'Save to garage'}
                  className={cn(
                    'px-4 py-4 border rounded-xl transition-colors',
                    saved
                      ? 'bg-red-500/10 border-red-500/40 text-red-500'
                      : 'bg-black/5 dark:bg-white/5 text-zinc-800 dark:text-white border-black/10 dark:border-white/10 hover:bg-black/10 dark:hover:bg-white/10'
                  )}
                >
                  <Heart size={18} className={saved ? 'fill-current' : ''} />
                </button>
              </div>
            </motion.div>
          )
        })}
      </section>

      {/* Feature Highlight */}
      <section className="max-w-7xl mx-auto mt-32 relative z-10">
        <div className="relative h-[520px] sm:h-[600px] rounded-3xl overflow-hidden border border-black/10 dark:border-white/5 group bg-zinc-950">
          <img
            src="https://cdn.motor1.com/images/mgl/NGGl0n/s1/mercedes-benz-eqe-suv-interior-teaser.webp"
            alt="EQE SUV Highlight"
            className="w-full h-full object-cover opacity-60 scale-110 group-hover:scale-100 transition-transform duration-[2000ms]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent p-8 sm:p-20 flex flex-col justify-end text-white">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <h3 className="text-3xl sm:text-5xl font-bold font-michroma mb-6">ELECTRIC INTELLIGENCE</h3>
              <p className="text-white/70 max-w-xl mb-10 text-base sm:text-lg">
                The EQE SUV combines high-performance electric drive with the luxury and space you expect from a Mercedes-Benz SUV.
              </p>
              <Link
                to="/electric"
                className="inline-flex items-center gap-3 text-white font-bold uppercase tracking-[0.3em] text-xs group/btn hover:text-amber-300 transition-colors"
              >
                <span>Discover EQ Power</span>
                <ArrowRight size={20} className="group-hover/btn:translate-x-2 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default SUVPage
