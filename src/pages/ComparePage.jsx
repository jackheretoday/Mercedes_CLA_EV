import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Plus, X } from 'lucide-react'
import { VEHICLE_MODELS } from '@/data/models'
import { useCurrency } from '@/context/CurrencyContext'
import { useGarage } from '@/context/GarageContext'
import { usePageTitle } from '@/utils/usePageTitle'

const SPEC_ROWS = [
  { key: 'powertrain', label: 'Powertrain Type', root: true },
  { key: 'bodyStyle', label: 'Body Style', root: true },
  { key: 'engine', label: 'Drive Unit / Engine' },
  { key: 'power', label: 'Power Output' },
  { key: 'torque', label: 'Peak Torque' },
  { key: 'acceleration', label: 'Acceleration' },
  { key: 'range', label: 'Range (WLTP / Combined)' },
  { key: 'battery', label: 'Battery Capacity' },
  { key: 'charging', label: 'DC Charging' },
  { key: 'wheelbase', label: 'Wheelbase' },
]

export default function ComparePage() {
  usePageTitle('Compare Models')
  const { formatPrice } = useCurrency()
  const { openBooking } = useGarage()

  const [selectedIds, setSelectedIds] = useState(['cla-ev', 'eqe-sedan', 'maybach-eqs'])

  const selectedModels = selectedIds
    .map((id) => VEHICLE_MODELS.find((m) => m.id === id))
    .filter(Boolean)

  const updateSlot = (slotIdx, newId) => {
    setSelectedIds((prev) => prev.map((id, idx) => (idx === slotIdx ? newId : id)))
  }

  const removeSlot = (slotIdx) => {
    if (selectedIds.length <= 2) return
    setSelectedIds((prev) => prev.filter((_, idx) => idx !== slotIdx))
  }

  const addSlot = () => {
    if (selectedIds.length >= 3) return
    const nextModel = VEHICLE_MODELS.find((m) => !selectedIds.includes(m.id)) || VEHICLE_MODELS[0]
    setSelectedIds((prev) => [...prev, nextModel.id])
  }

  return (
    <div className="min-h-screen bg-[#fcfcfd] dark:bg-black text-zinc-900 dark:text-white pt-32 pb-24 px-6 lg:px-10 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-[10px] font-michroma uppercase tracking-[0.4em] text-amber-600 dark:text-amber-400 block mb-2">
              Technical Matrix
            </span>
            <h1 className="text-4xl sm:text-6xl font-black font-michroma tracking-tighter">
              COMPARE MODELS
            </h1>
          </div>

          {selectedIds.length < 3 && (
            <button
              type="button"
              onClick={addSlot}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-black font-michroma text-xs uppercase self-start"
            >
              <Plus size={15} />
              <span>Add 3rd Vehicle</span>
            </button>
          )}
        </div>

        <div className="overflow-x-auto pb-4">
          <div className="min-w-[720px] rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-950 overflow-hidden shadow-xl">
            {/* Header Row */}
            <div
              className="grid border-b border-black/10 dark:border-white/10"
              style={{ gridTemplateColumns: `220px repeat(${selectedModels.length}, minmax(0, 1fr))` }}
            >
              <div className="p-6 flex items-end bg-zinc-50 dark:bg-zinc-900/40">
                <span className="text-xs font-michroma uppercase tracking-widest text-zinc-400">
                  Specifications
                </span>
              </div>

              {selectedModels.map((model, idx) => (
                <div key={`${model.id}-${idx}`} className="p-6 border-l border-black/10 dark:border-white/10 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <select
                      value={model.id}
                      onChange={(e) => updateSlot(idx, e.target.value)}
                      aria-label={`Select vehicle ${idx + 1}`}
                      className="flex-1 px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-black/10 dark:border-white/10 text-xs font-michroma"
                    >
                      {VEHICLE_MODELS.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.shortName}
                        </option>
                      ))}
                    </select>
                    {selectedModels.length > 2 && (
                      <button
                        type="button"
                        onClick={() => removeSlot(idx)}
                        aria-label="Remove slot"
                        className="p-2 text-zinc-400 hover:text-red-500"
                      >
                        <X size={16} />
                      </button>
                    )}
                  </div>

                  <div className="aspect-[16/10] rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-900">
                    <img src={model.image} alt={model.name} className="w-full h-full object-cover" />
                  </div>

                  <div>
                    <h2 className="font-michroma font-bold text-lg">{model.shortName}</h2>
                    <p className="text-sm font-bold text-amber-600 dark:text-amber-400 mt-1">
                      {formatPrice(model.priceInr)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Spec Rows */}
            {SPEC_ROWS.map((row) => (
              <div
                key={row.key}
                className="grid border-b border-black/5 dark:border-white/5 hover:bg-zinc-50/70 dark:hover:bg-zinc-900/30 transition-colors"
                style={{ gridTemplateColumns: `220px repeat(${selectedModels.length}, minmax(0, 1fr))` }}
              >
                <div className="p-5 text-xs font-michroma uppercase tracking-wider text-zinc-500 dark:text-white/50 bg-zinc-50/60 dark:bg-zinc-900/20">
                  {row.label}
                </div>
                {selectedModels.map((model, idx) => (
                  <div
                    key={`${row.key}-${idx}`}
                    className="p-5 border-l border-black/5 dark:border-white/5 text-sm font-medium"
                  >
                    {row.root ? model[row.key] : model.specs[row.key] || '—'}
                  </div>
                ))}
              </div>
            ))}

            {/* CTA Row */}
            <div
              className="grid"
              style={{ gridTemplateColumns: `220px repeat(${selectedModels.length}, minmax(0, 1fr))` }}
            >
              <div className="p-6 bg-zinc-50 dark:bg-zinc-900/40" />
              {selectedModels.map((model, idx) => (
                <div key={`cta-${idx}`} className="p-6 border-l border-black/10 dark:border-white/10 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => openBooking({ modelName: model.name, type: 'Test Drive' })}
                    className="w-full py-3 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-black font-michroma text-xs uppercase"
                  >
                    Book Test Drive
                  </button>
                  <Link
                    to={`/models/${model.slug}`}
                    className="w-full py-2.5 rounded-xl border border-black/10 dark:border-white/10 text-center font-michroma text-[11px] uppercase flex items-center justify-center gap-1.5 hover:bg-black/5 dark:hover:bg-white/10"
                  >
                    <span>Full Specs</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
