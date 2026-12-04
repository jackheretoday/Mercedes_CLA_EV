import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Bookmark, Check, SlidersHorizontal } from 'lucide-react'
import SketchfabViewport from '@/components/SketchfabViewport'
import { VEHICLE_MODELS } from '@/data/models'
import { useGarage } from '@/context/GarageContext'
import { useCurrency } from '@/context/CurrencyContext'
import { usePageTitle } from '@/utils/usePageTitle'
import { cn } from '@/lib/utils'

const AMG_COLORS = [
  { name: 'Sun Yellow', hex: '#F7D117', isFactory: true },
  { name: 'Obsidian Black', hex: '#0a0a0a', isFactory: false },
  { name: 'Selenite Grey', hex: '#555555', isFactory: false },
  { name: 'Hyper Blue', hex: '#0a3984', isFactory: false },
]

const AMGPage = () => {
  usePageTitle('Mercedes-AMG SL 63')
  const [selectedColor, setSelectedColor] = useState(AMG_COLORS[0])
  const [savedToast, setSavedToast] = useState(false)
  const { saveToGarage, openBooking } = useGarage()
  const { formatPrice } = useCurrency()

  const sl63Model = VEHICLE_MODELS.find((m) => m.id === 'amg-sl63') || VEHICLE_MODELS[0]

  const handleSaveAmg = async () => {
    await saveToGarage(sl63Model, {
      entryId: `${sl63Model.id}-${selectedColor.name}`,
      paint: selectedColor.name,
      paintHex: selectedColor.hex,
      totalPriceInr: sl63Model.priceInr,
    })
    setSavedToast(true)
    setTimeout(() => setSavedToast(false), 2000)
  }

  return (
    <div className="min-h-screen bg-[#fcfcfd] dark:bg-black text-zinc-900 dark:text-white transition-colors duration-500">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://d3q27bh1u24u2o.cloudfront.net/news/Main_image_5Cb2Vjd.png"
            className="w-full h-full object-cover scale-105 opacity-70"
            alt="AMG Hero"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#fcfcfd] dark:to-black" />
        </div>

        <div className="relative z-10 text-center px-6 sm:px-10 text-white">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          >
            <img
              src="https://assets.oneweb.mercedes-benz.com/plugin/hp-assets/latest/images/brands/mercedes-amg/logo.svg"
              className="h-12 mx-auto mb-10 invert"
              alt="AMG"
            />
            <h1 className="text-5xl md:text-[7rem] font-black italic tracking-tighter mb-4 font-michroma leading-none text-white">
              DRIVING <br />
              <span className="text-red-600">PERFORMANCE</span>
            </h1>
            <p className="text-xs tracking-[0.8em] text-white/60 uppercase font-michroma mt-8">
              The pinnacle of automotive emotion
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Video Section */}
      <section className="py-20 bg-zinc-50 dark:bg-black transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="relative aspect-video rounded-3xl overflow-hidden border border-black/10 dark:border-white/10 shadow-2xl bg-zinc-950 group">
            <iframe
              src="https://notube.lbbonline.com/media/64db214daffcd100170b63e4"
              title="Mercedes-AMG Driving Performance"
              className="w-full h-full object-cover"
              frameBorder="0"
              allow="autoplay; fullscreen"
            />
            <div className="absolute inset-0 pointer-events-none border border-white/5 rounded-3xl" />
          </div>
        </div>
      </section>

      {/* 3D Configurator Section */}
      <section className="py-32 px-6 lg:px-10 bg-white dark:bg-[#0a0a0a] border-y border-black/10 dark:border-white/5 transition-colors duration-500">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-[10px] uppercase tracking-[0.5em] text-zinc-500 dark:text-white/30 mb-2 block font-michroma">
              Interactive Experience
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold font-michroma mb-4 tracking-tighter">SL 63 AMG</h2>
            <p className="text-zinc-500 dark:text-white/40 uppercase tracking-widest text-xs">
              Uncompromising design. Absolute power. • Starting from {formatPrice(sl63Model.priceInr)}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-2">
              <SketchfabViewport
                modelId="f7a625e6f5de425e89e84ae2e92cad65"
                title="Mercedes-Benz SL 63 AMG"
                exteriorHex={selectedColor.hex}
                preserveOriginalExterior={selectedColor.isFactory}
                fallbackImage="https://d3q27bh1u24u2o.cloudfront.net/news/Main_image_5Cb2Vjd.png"
              />
            </div>

            <div className="flex flex-col gap-10">
              <div>
                <span className="text-[10px] uppercase tracking-[0.5em] text-zinc-500 dark:text-white/30 mb-6 block font-michroma">
                  Manufaktur Paint
                </span>
                <div className="flex flex-wrap gap-5">
                  {AMG_COLORS.map((color) => (
                    <button
                      key={color.name}
                      type="button"
                      aria-label={`Select ${color.name}`}
                      onClick={() => setSelectedColor(color)}
                      className={cn(
                        'w-14 h-14 rounded-full border-2 p-1.5 transition-all duration-500',
                        selectedColor.name === color.name
                          ? 'border-red-600 scale-110 shadow-[0_0_20px_rgba(239,68,68,0.3)]'
                          : 'border-black/10 dark:border-white/10 hover:border-black/40 dark:hover:border-white/40'
                      )}
                    >
                      <div className="w-full h-full rounded-full shadow-inner" style={{ backgroundColor: color.hex }} />
                    </button>
                  ))}
                </div>
                <p className="mt-6 text-sm font-michroma text-zinc-900 dark:text-white tracking-widest uppercase">
                  {selectedColor.name}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div className="bg-zinc-100 dark:bg-zinc-900/50 p-6 rounded-xl border border-black/5 dark:border-white/5">
                  <h3 className="text-3xl font-black font-michroma italic text-red-600">585 HP</h3>
                  <p className="text-zinc-500 dark:text-white/30 text-[10px] uppercase tracking-widest mt-1">
                    Biturbo V8 Engine
                  </p>
                </div>
                <div className="bg-zinc-100 dark:bg-zinc-900/50 p-6 rounded-xl border border-black/5 dark:border-white/5">
                  <h3 className="text-3xl font-black font-michroma italic text-zinc-900 dark:text-white">3.6 SEC</h3>
                  <p className="text-zinc-500 dark:text-white/30 text-[10px] uppercase tracking-widest mt-1">
                    0-100 KM/H Sprint
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <Link
                  to="/configurator?model=amg-sl63"
                  className="w-full py-5 px-6 bg-zinc-900 text-white dark:bg-white dark:text-black font-bold uppercase tracking-[0.25em] text-xs hover:bg-red-600 hover:text-white dark:hover:bg-red-600 dark:hover:text-white transition-all flex items-center justify-center gap-2 rounded-xl shadow-lg"
                >
                  <SlidersHorizontal size={15} />
                  <span>Configure Now</span>
                  <ArrowRight size={15} />
                </Link>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={handleSaveAmg}
                    className="py-3.5 px-4 rounded-xl border border-black/15 dark:border-white/15 font-michroma text-[10px] uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                  >
                    {savedToast ? <Check size={14} className="text-emerald-500" /> : <Bookmark size={14} />}
                    <span>{savedToast ? 'Saved' : 'Save Build'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openBooking({ modelName: `AMG SL 63 (${selectedColor.name})`, type: 'AMG Track Experience' })}
                    className="py-3.5 px-4 rounded-xl border border-black/15 dark:border-white/15 font-michroma text-[10px] uppercase tracking-wider hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                  >
                    Book Drive
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Brand Section */}
      <section className="py-32 bg-zinc-100 dark:bg-black text-zinc-900 dark:text-white relative overflow-hidden transition-colors duration-500">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,0,0,0.06)_0%,transparent_70%)]" />
        <div className="max-w-6xl mx-auto px-6 lg:px-10 relative z-10">
          <div className="text-center">
            <h2 className="text-4xl sm:text-5xl font-black font-michroma italic mb-6 tracking-tighter">
              ONE MAN, ONE ENGINE.
            </h2>
            <p className="text-zinc-600 dark:text-white/40 max-w-2xl mx-auto leading-relaxed text-lg">
              Every AMG engine is hand-built by a single master technician. A philosophy of excellence that defines the heartbeat of every Mercedes-AMG.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AMGPage
