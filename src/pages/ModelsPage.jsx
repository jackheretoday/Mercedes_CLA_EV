import React, { useMemo, useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Heart, ArrowRight, Sparkles } from 'lucide-react'
import { VEHICLE_MODELS } from '@/data/models'
import { useCurrency } from '@/context/CurrencyContext'
import { useGarage } from '@/context/GarageContext'
import { usePageTitle } from '@/utils/usePageTitle'
import { cn } from '@/lib/utils'

const BODY_FILTERS = ['All', 'Limousine', 'SUV', 'Coupés', 'Cabriolets', 'Hatchback', 'MPV']
const POWERTRAIN_FILTERS = ['All', 'Electric', 'Plug-in Hybrid', 'V8 Biturbo', 'V12 Biturbo', 'AMG Performance']

export default function ModelsPage() {
  usePageTitle('All Models & Showroom')
  const [searchParams] = useSearchParams()
  const { formatPrice } = useCurrency()
  const { toggleGarageModel, isSavedInGarage } = useGarage()

  const [bodyFilter, setBodyFilter] = useState(searchParams.get('body') || 'All')
  const [powertrainFilter, setPowertrainFilter] = useState(searchParams.get('powertrain') || 'All')
  const [onlyNew, setOnlyNew] = useState(searchParams.get('filter') === 'new')

  useEffect(() => {
    setBodyFilter(searchParams.get('body') || 'All')
    setPowertrainFilter(searchParams.get('powertrain') || 'All')
    setOnlyNew(searchParams.get('filter') === 'new')
  }, [searchParams])

  const filteredModels = useMemo(() => {
    return VEHICLE_MODELS.filter((m) => {
      const matchBody = bodyFilter === 'All' || m.bodyStyle === bodyFilter
      const matchPower = powertrainFilter === 'All' || m.powertrain === powertrainFilter
      const matchNew = !onlyNew || m.isNew
      return matchBody && matchPower && matchNew
    })
  }, [bodyFilter, powertrainFilter, onlyNew])

  return (
    <div className="min-h-screen bg-[#fcfcfd] dark:bg-black text-zinc-900 dark:text-white pt-32 pb-24 px-6 lg:px-10 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12">
          <span className="text-[10px] font-michroma uppercase tracking-[0.5em] text-amber-600 dark:text-amber-400 block mb-3">
            Online Showroom
          </span>
          <h1 className="text-5xl sm:text-7xl font-black font-michroma tracking-tighter mb-4">
            ALL MODELS
          </h1>
          <p className="text-zinc-600 dark:text-white/50 max-w-2xl">
            Explore every body style and powertrain across Mercedes-Benz, Mercedes-EQ, Mercedes-AMG, and Mercedes-Maybach.
          </p>
        </header>

        {/* Filter Bar */}
        <div className="p-6 rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-950 mb-12 space-y-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {BODY_FILTERS.map((body) => (
                <button
                  key={body}
                  type="button"
                  onClick={() => setBodyFilter(body)}
                  className={cn(
                    'px-4 py-2 rounded-full text-xs font-michroma transition-colors',
                    bodyFilter === body
                      ? 'bg-zinc-900 text-white dark:bg-white dark:text-black font-bold'
                      : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-white/60 hover:text-black dark:hover:text-white'
                  )}
                >
                  {body}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setOnlyNew((v) => !v)}
              className={cn(
                'inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-michroma border transition-colors',
                onlyNew
                  ? 'border-amber-500 bg-amber-500/15 text-amber-600 dark:text-amber-300 font-bold'
                  : 'border-black/10 dark:border-white/10 text-zinc-600 dark:text-white/60'
              )}
            >
              <Sparkles size={13} />
              <span>2026 New Releases</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-black/5 dark:border-white/5">
            <span className="text-[10px] font-michroma uppercase tracking-widest text-zinc-400 mr-2">
              Powertrain:
            </span>
            {POWERTRAIN_FILTERS.map((pt) => (
              <button
                key={pt}
                type="button"
                onClick={() => setPowertrainFilter(pt)}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-[11px] font-michroma transition-colors',
                  powertrainFilter === pt
                    ? 'bg-amber-500 text-black font-bold'
                    : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-white/60'
                )}
              >
                {pt}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filteredModels.length === 0 ? (
          <div className="text-center py-20 rounded-3xl border border-dashed border-black/15 dark:border-white/15">
            <p className="font-michroma text-lg mb-3">No models match these filters</p>
            <button
              type="button"
              onClick={() => {
                setBodyFilter('All')
                setPowertrainFilter('All')
                setOnlyNew(false)
              }}
              className="px-6 py-3 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-black text-xs font-michroma uppercase"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredModels.map((model) => {
              const saved = isSavedInGarage(model.id)
              return (
                <div
                  key={model.id}
                  className="group rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-900/50 overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] bg-zinc-100 dark:bg-zinc-950 overflow-hidden">
                      <img
                        src={model.image}
                        alt={model.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <button
                        type="button"
                        onClick={() => toggleGarageModel(model)}
                        aria-label={saved ? 'Remove from garage' : 'Save to garage'}
                        className={cn(
                          'absolute top-4 right-4 w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center border transition-colors',
                          saved
                            ? 'bg-red-500 text-white border-red-400'
                            : 'bg-black/50 text-white border-white/20 hover:bg-black/70'
                        )}
                      >
                        <Heart size={15} className={saved ? 'fill-current' : ''} />
                      </button>
                      {model.isNew && (
                        <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-amber-400 text-black text-[9px] font-michroma font-bold uppercase tracking-wider">
                          New
                        </span>
                      )}
                    </div>

                    <div className="p-6 space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-michroma uppercase tracking-widest text-zinc-400">
                        <span>{model.brand}</span>
                        <span>{model.powertrain}</span>
                      </div>
                      <h2 className="text-xl font-bold font-michroma">{model.shortName}</h2>
                      <p className="text-xs text-zinc-600 dark:text-white/50 line-clamp-2">
                        {model.tagline}
                      </p>
                      <p className="text-base font-bold text-amber-600 dark:text-amber-400 pt-2">
                        {formatPrice(model.priceInr)}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 flex gap-2">
                    <Link
                      to={`/models/${model.slug}`}
                      className="flex-1 py-3 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-black font-michroma text-xs uppercase flex items-center justify-center gap-1.5 hover:opacity-90"
                    >
                      <span>Details</span>
                      <ArrowRight size={14} />
                    </Link>
                    {model.sketchfabId && (
                      <Link
                        to={`/configurator?model=${model.id}`}
                        className="px-4 py-3 rounded-xl border border-black/15 dark:border-white/15 font-michroma text-xs uppercase hover:bg-black/5 dark:hover:bg-white/10"
                      >
                        3D
                      </Link>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
