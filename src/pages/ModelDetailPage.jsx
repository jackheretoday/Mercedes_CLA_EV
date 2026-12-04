import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Calendar, Check, GitCompare, Heart, SlidersHorizontal } from 'lucide-react'
import { VEHICLE_MODELS } from '@/data/models'
import { useCurrency } from '@/context/CurrencyContext'
import { useGarage } from '@/context/GarageContext'
import { usePageTitle } from '@/utils/usePageTitle'
import { cn } from '@/lib/utils'

export default function ModelDetailPage() {
  const { slug } = useParams()
  const { formatPrice } = useCurrency()
  const { toggleGarageModel, isSavedInGarage, openBooking } = useGarage()

  const model = VEHICLE_MODELS.find((m) => m.slug === slug || m.id === slug)
  usePageTitle(model ? model.name : 'Vehicle Details')

  if (!model) {
    return (
      <div className="min-h-screen bg-[#fcfcfd] dark:bg-black text-zinc-900 dark:text-white pt-40 px-6 text-center">
        <h1 className="text-4xl font-bold font-michroma mb-4">Vehicle Not Found</h1>
        <Link
          to="/models"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-black font-michroma text-xs uppercase"
        >
          <ArrowLeft size={14} />
          <span>Back to All Models</span>
        </Link>
      </div>
    )
  }

  const saved = isSavedInGarage(model.id)

  return (
    <div className="min-h-screen bg-[#fcfcfd] dark:bg-black text-zinc-900 dark:text-white pt-32 pb-24 px-6 lg:px-10 transition-colors duration-500">
      <div className="max-w-7xl mx-auto space-y-16">
        <div>
          <Link
            to="/models"
            className="inline-flex items-center gap-2 text-xs font-michroma uppercase tracking-widest text-zinc-500 hover:text-black dark:hover:text-white mb-6"
          >
            <ArrowLeft size={14} />
            <span>Back to Showroom</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-black/10 dark:border-white/10 bg-zinc-100 dark:bg-zinc-950 shadow-2xl">
                <img src={model.image} alt={model.name} className="w-full h-full object-cover" />
                <span className="absolute top-5 left-5 px-4 py-1.5 rounded-full bg-black/70 backdrop-blur-md text-white text-[10px] font-michroma uppercase tracking-widest">
                  {model.badge}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-[10px] font-michroma uppercase tracking-[0.4em] text-amber-600 dark:text-amber-400">
                  {model.brand} • {model.powertrain}
                </span>
                <h1 className="text-3xl sm:text-5xl font-black font-michroma tracking-tight mt-2">
                  {model.name}
                </h1>
                <p className="text-zinc-600 dark:text-white/60 mt-3 leading-relaxed">{model.tagline}</p>
              </div>

              <div className="p-5 rounded-2xl bg-zinc-100 dark:bg-zinc-900/70 border border-black/5 dark:border-white/10">
                <span className="text-[10px] font-michroma uppercase text-zinc-400 block">
                  Starting From
                </span>
                <p className="text-3xl font-black font-michroma text-amber-600 dark:text-amber-400 mt-1">
                  {formatPrice(model.priceInr)}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openBooking({ modelName: model.name, type: 'Test Drive' })}
                  className="flex-1 py-4 px-6 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-black font-michroma text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:opacity-90"
                >
                  <Calendar size={15} />
                  <span>Book Test Drive</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleGarageModel(model)}
                  aria-label="Save to Garage"
                  className={cn(
                    'px-5 py-4 rounded-xl border font-michroma text-xs uppercase flex items-center gap-2',
                    saved
                      ? 'bg-red-500/10 border-red-500/40 text-red-500'
                      : 'border-black/15 dark:border-white/15'
                  )}
                >
                  <Heart size={16} className={saved ? 'fill-current' : ''} />
                  <span>{saved ? 'Saved' : 'Save'}</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-3">
                {model.sketchfabId && (
                  <Link
                    to={`/configurator?model=${model.id}`}
                    className="flex-1 py-3.5 px-4 rounded-xl border border-black/15 dark:border-white/15 font-michroma text-xs uppercase flex items-center justify-center gap-2 hover:bg-black/5 dark:hover:bg-white/10"
                  >
                    <SlidersHorizontal size={14} />
                    <span>3D Studio</span>
                  </Link>
                )}
                <Link
                  to="/compare"
                  className="flex-1 py-3.5 px-4 rounded-xl border border-black/15 dark:border-white/15 font-michroma text-xs uppercase flex items-center justify-center gap-2 hover:bg-black/5 dark:hover:bg-white/10"
                >
                  <GitCompare size={14} />
                  <span>Compare</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Specs + Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 p-8 rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-950">
            <h2 className="text-xl font-bold font-michroma mb-6">Technical Specifications</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Object.entries(model.specs).map(([key, value]) => (
                <div
                  key={key}
                  className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-black/5 dark:border-white/5"
                >
                  <span className="text-[10px] font-michroma uppercase text-zinc-400 block mb-1">
                    {key}
                  </span>
                  <span className="text-sm font-bold">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 p-8 rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-950">
            <h2 className="text-xl font-bold font-michroma mb-6">Key Highlights</h2>
            <div className="space-y-4">
              {model.highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                    <Check size={12} strokeWidth={3} />
                  </div>
                  <p className="text-sm text-zinc-700 dark:text-white/70 leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
