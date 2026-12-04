import React, { useMemo, useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { Check, Bookmark, Calendar, Calculator } from 'lucide-react'
import SketchfabViewport from '@/components/SketchfabViewport'
import {
  EXT_PAINT_OPTIONS,
  FEATURE_PACKAGES,
  INTERIOR_OPTIONS,
  VEHICLE_MODELS,
  WHEEL_PACKAGES,
} from '@/data/models'
import { useCurrency } from '@/context/CurrencyContext'
import { useGarage } from '@/context/GarageContext'
import { calculateMonthlyEmi } from '@/utils/currency'
import { usePageTitle } from '@/utils/usePageTitle'
import { cn } from '@/lib/utils'

const CONFIGURABLE_MODELS = VEHICLE_MODELS.filter((m) => m.sketchfabId)

export default function ConfiguratorPage() {
  usePageTitle('3D Vehicle Configurator')
  const [searchParams, setSearchParams] = useSearchParams()
  const { formatPrice, convertPrice } = useCurrency()
  const { saveToGarage, openBooking } = useGarage()

  const initialModelId = searchParams.get('model') || 'cla-ev'
  const [selectedModelId, setSelectedModelId] = useState(
    CONFIGURABLE_MODELS.some((m) => m.id === initialModelId) ? initialModelId : 'cla-ev'
  )

  useEffect(() => {
    const param = searchParams.get('model')
    if (param && CONFIGURABLE_MODELS.some((m) => m.id === param)) {
      setSelectedModelId(param)
    }
  }, [searchParams])

  const activeModel = useMemo(
    () => CONFIGURABLE_MODELS.find((m) => m.id === selectedModelId) || CONFIGURABLE_MODELS[0],
    [selectedModelId]
  )

  const [selectedTrimIdx, setSelectedTrimIdx] = useState(0)
  const [selectedPaint, setSelectedPaint] = useState(EXT_PAINT_OPTIONS[0])
  const [selectedInterior, setSelectedInterior] = useState(INTERIOR_OPTIONS[0])
  const [selectedWheel, setSelectedWheel] = useState(WHEEL_PACKAGES[0])
  const [selectedPackages, setSelectedPackages] = useState([])
  const [savedNotice, setSavedNotice] = useState(false)

  useEffect(() => {
    setSelectedTrimIdx(0)
  }, [activeModel.id])

  const activeTrim = activeModel.trims?.[selectedTrimIdx] || {
    name: activeModel.specs.engine,
    deltaInr: 0,
    power: activeModel.specs.power,
    rangeKm: null,
    accel: activeModel.specs.acceleration,
  }

  const packagesTotalInr = useMemo(
    () =>
      FEATURE_PACKAGES.filter((p) => selectedPackages.includes(p.id)).reduce(
        (sum, p) => sum + p.priceInr,
        0
      ),
    [selectedPackages]
  )

  const totalPriceInr =
    (activeModel.priceInr || 0) +
    (activeTrim.deltaInr || 0) +
    selectedPaint.priceInr +
    selectedInterior.priceInr +
    selectedWheel.priceInr +
    packagesTotalInr

  const estimatedEmi = useMemo(() => {
    const convertedTotal = convertPrice(totalPriceInr) || 0
    const principal80Pct = Math.round(convertedTotal * 0.8)
    return calculateMonthlyEmi(principal80Pct, 8.5, 60)
  }, [totalPriceInr, convertPrice])

  const togglePackage = (id) => {
    setSelectedPackages((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const handleModelSwitch = (id) => {
    setSelectedModelId(id)
    setSearchParams({ model: id })
  }

  const handleSaveConfig = async () => {
    await saveToGarage(activeModel, {
      entryId: `${activeModel.id}-${activeTrim.name}-${selectedPaint.name}-${selectedInterior.id}`,
      trim: activeTrim.name,
      paint: selectedPaint.name,
      paintHex: selectedPaint.hex,
      interior: selectedInterior.name,
      wheel: selectedWheel.name,
      packages: selectedPackages,
      totalPriceInr,
    })
    setSavedNotice(true)
    setTimeout(() => setSavedNotice(false), 2500)
  }

  return (
    <div className="min-h-screen bg-[#fcfcfd] dark:bg-black text-zinc-900 dark:text-white pt-32 pb-24 px-6 lg:px-10 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-[10px] font-michroma uppercase tracking-[0.4em] text-amber-600 dark:text-amber-400 block mb-2">
              Individualization Atelier
            </span>
            <h1 className="text-4xl sm:text-6xl font-black font-michroma tracking-tighter">
              3D CONFIGURATOR
            </h1>
          </div>

          <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-zinc-200/70 dark:bg-zinc-900 border border-black/10 dark:border-white/10">
            {CONFIGURABLE_MODELS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => handleModelSwitch(m.id)}
                className={cn(
                  'px-4 py-2.5 rounded-xl text-xs font-michroma transition-all',
                  activeModel.id === m.id
                    ? 'bg-white dark:bg-zinc-800 text-black dark:text-white shadow font-bold'
                    : 'text-zinc-600 dark:text-white/50 hover:text-black dark:hover:text-white'
                )}
              >
                {m.shortName}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Sticky 3D Viewport */}
          <div className="lg:col-span-7 lg:sticky lg:top-28 space-y-6">
            <SketchfabViewport
              modelId={activeModel.sketchfabId}
              title={activeModel.name}
              exteriorHex={selectedPaint.hex}
              interiorHex={selectedInterior.hex}
              fallbackImage={activeModel.image}
            />

            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900/60 border border-black/10 dark:border-white/10">
                <span className="text-[9px] font-michroma uppercase text-zinc-400 block mb-1">Output</span>
                <span className="text-sm sm:text-base font-bold font-michroma">{activeTrim.power}</span>
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900/60 border border-black/10 dark:border-white/10">
                <span className="text-[9px] font-michroma uppercase text-zinc-400 block mb-1">0–100 km/h</span>
                <span className="text-sm sm:text-base font-bold font-michroma">{activeTrim.accel}</span>
              </div>
              <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900/60 border border-black/10 dark:border-white/10">
                <span className="text-[9px] font-michroma uppercase text-zinc-400 block mb-1">
                  {activeTrim.rangeKm ? 'Adjusted WLTP' : 'Wheelbase'}
                </span>
                <span className="text-sm sm:text-base font-bold font-michroma">
                  {activeTrim.rangeKm
                    ? `${activeTrim.rangeKm + selectedWheel.deltaRangeKm} km`
                    : activeModel.specs.wheelbase}
                </span>
              </div>
            </div>
          </div>

          {/* Right Configuration Panel */}
          <div className="lg:col-span-5 space-y-8">
            {/* Step 1: Powertrain / Trim */}
            {activeModel.trims && (
              <section className="p-6 rounded-3xl bg-white dark:bg-zinc-900/50 border border-black/10 dark:border-white/10 space-y-4">
                <h2 className="text-xs font-michroma uppercase tracking-[0.3em] text-zinc-500 dark:text-white/40">
                  1. Powertrain & Trim
                </h2>
                <div className="space-y-2.5">
                  {activeModel.trims.map((trim, idx) => (
                    <button
                      key={trim.id}
                      type="button"
                      onClick={() => setSelectedTrimIdx(idx)}
                      className={cn(
                        'w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between gap-4',
                        selectedTrimIdx === idx
                          ? 'border-zinc-900 dark:border-white bg-zinc-900/5 dark:bg-white/10'
                          : 'border-black/10 dark:border-white/10 hover:border-black/30'
                      )}
                    >
                      <div>
                        <p className="text-sm font-bold font-michroma">{trim.name}</p>
                        <p className="text-xs text-zinc-500 dark:text-white/50 mt-0.5">
                          {trim.power} • 0–100 km/h in {trim.accel}
                        </p>
                      </div>
                      <span className="text-xs font-michroma font-bold shrink-0">
                        {trim.deltaInr === 0 ? 'Standard' : `+${formatPrice(trim.deltaInr)}`}
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Step 2: Exterior Paint */}
            <section className="p-6 rounded-3xl bg-white dark:bg-zinc-900/50 border border-black/10 dark:border-white/10 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-michroma uppercase tracking-[0.3em] text-zinc-500 dark:text-white/40">
                  2. Exterior Paint
                </h2>
                <span className="text-xs font-michroma">{selectedPaint.name}</span>
              </div>
              <div className="flex flex-wrap gap-4">
                {EXT_PAINT_OPTIONS.map((paint) => (
                  <button
                    key={paint.name}
                    type="button"
                    onClick={() => setSelectedPaint(paint)}
                    title={`${paint.name} (${paint.priceInr === 0 ? 'Included' : formatPrice(paint.priceInr)})`}
                    className={cn(
                      'w-12 h-12 rounded-full border-2 p-1 transition-all',
                      selectedPaint.name === paint.name
                        ? 'border-zinc-900 dark:border-white scale-110 shadow-md'
                        : 'border-black/15 dark:border-white/15'
                    )}
                  >
                    <div className="w-full h-full rounded-full" style={{ backgroundColor: paint.hex }} />
                  </button>
                ))}
              </div>
              <p className="text-xs text-zinc-500 dark:text-white/40">
                {selectedPaint.priceInr === 0 ? 'Standard Finish' : `MANUFAKTUR Option: +${formatPrice(selectedPaint.priceInr)}`}
              </p>
            </section>

            {/* Step 3: Interior Upholstery */}
            <section className="p-6 rounded-3xl bg-white dark:bg-zinc-900/50 border border-black/10 dark:border-white/10 space-y-4">
              <h2 className="text-xs font-michroma uppercase tracking-[0.3em] text-zinc-500 dark:text-white/40">
                3. Interior Upholstery
              </h2>
              <div className="space-y-2.5">
                {INTERIOR_OPTIONS.map((interior) => (
                  <button
                    key={interior.id}
                    type="button"
                    onClick={() => setSelectedInterior(interior)}
                    className={cn(
                      'w-full p-3.5 rounded-2xl border flex items-center justify-between gap-3 text-left transition-all',
                      selectedInterior.id === interior.id
                        ? 'border-zinc-900 dark:border-white bg-zinc-900/5 dark:bg-white/10'
                        : 'border-black/10 dark:border-white/10'
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="w-7 h-7 rounded-full border border-black/20 shrink-0"
                        style={{ backgroundColor: interior.swatch }}
                      />
                      <span className="text-xs font-semibold">{interior.name}</span>
                    </div>
                    <span className="text-xs font-michroma shrink-0">
                      {interior.priceInr === 0 ? 'Included' : `+${formatPrice(interior.priceInr)}`}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* Step 4: Wheels & Packages */}
            <section className="p-6 rounded-3xl bg-white dark:bg-zinc-900/50 border border-black/10 dark:border-white/10 space-y-5">
              <h2 className="text-xs font-michroma uppercase tracking-[0.3em] text-zinc-500 dark:text-white/40">
                4. Wheels & Equipment Packages
              </h2>

              <div className="space-y-2">
                {WHEEL_PACKAGES.map((wheel) => (
                  <button
                    key={wheel.id}
                    type="button"
                    onClick={() => setSelectedWheel(wheel)}
                    className={cn(
                      'w-full p-3 rounded-xl border flex items-center justify-between text-xs transition-all',
                      selectedWheel.id === wheel.id
                        ? 'border-zinc-900 dark:border-white bg-zinc-900/5 dark:bg-white/10 font-bold'
                        : 'border-black/10 dark:border-white/10'
                    )}
                  >
                    <span>{wheel.name}</span>
                    <span>{wheel.priceInr === 0 ? 'Included' : `+${formatPrice(wheel.priceInr)}`}</span>
                  </button>
                ))}
              </div>

              <div className="space-y-2 pt-2 border-t border-black/10 dark:border-white/10">
                {FEATURE_PACKAGES.map((pkg) => {
                  const checked = selectedPackages.includes(pkg.id)
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => togglePackage(pkg.id)}
                      className={cn(
                        'w-full p-3.5 rounded-xl border text-left flex items-start justify-between gap-3 transition-all',
                        checked
                          ? 'border-amber-500/60 bg-amber-500/5'
                          : 'border-black/10 dark:border-white/10'
                      )}
                    >
                      <div>
                        <p className="text-xs font-bold">{pkg.name}</p>
                        <p className="text-[11px] text-zinc-500 dark:text-white/40">{pkg.desc}</p>
                      </div>
                      <span className="text-xs font-michroma shrink-0">
                        +{formatPrice(pkg.priceInr)}
                      </span>
                    </button>
                  )
                })}
              </div>
            </section>

            {/* Summary Box */}
            <section className="p-6 rounded-3xl bg-zinc-900 text-white dark:bg-zinc-900 border border-white/10 space-y-5 shadow-2xl">
              <div className="flex items-end justify-between">
                <div>
                  <span className="text-[10px] font-michroma uppercase tracking-[0.3em] text-white/50 block">
                    Configured Total
                  </span>
                  <p className="text-3xl font-black font-michroma text-amber-300 mt-1">
                    {formatPrice(totalPriceInr)}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-michroma uppercase text-white/50 block">
                    Est. 60m Finance
                  </span>
                  <span className="text-sm font-bold">
                    {new Intl.NumberFormat().format(estimatedEmi)} / mo
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleSaveConfig}
                  className="py-3.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-michroma text-xs uppercase flex items-center justify-center gap-2 transition-colors"
                >
                  {savedNotice ? <Check size={15} className="text-emerald-400" /> : <Bookmark size={15} />}
                  <span>{savedNotice ? 'Saved to Garage' : 'Save Build'}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openBooking({
                      modelName: `${activeModel.shortName} — ${selectedPaint.name}`,
                      type: 'Configured Test Drive',
                    })
                  }
                  className="py-3.5 px-4 rounded-xl bg-amber-400 text-black font-michroma text-xs font-bold uppercase flex items-center justify-center gap-2 hover:bg-amber-300 transition-colors"
                >
                  <Calendar size={15} />
                  <span>Book Build</span>
                </button>
              </div>

              <Link
                to="/financing"
                className="w-full py-2.5 text-center text-[11px] font-michroma uppercase tracking-wider text-white/60 hover:text-white flex items-center justify-center gap-1.5"
              >
                <Calculator size={13} />
                <span>Customize Down Payment & Balloon EMI</span>
              </Link>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
