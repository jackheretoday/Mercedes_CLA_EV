import React, { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X, ArrowRight, Car, Compass } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useGarage } from '@/context/GarageContext'
import { useCurrency } from '@/context/CurrencyContext'
import { VEHICLE_MODELS } from '@/data/models'
import { MENU_DATA } from '@/data/navigation'

export default function SearchPalette() {
  const { isSearchOpen, setIsSearchOpen } = useGarage()
  const { formatPrice } = useCurrency()
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (isSearchOpen) {
      setQuery('')
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [isSearchOpen])

  useEffect(() => {
    if (!isSearchOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setIsSearchOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isSearchOpen, setIsSearchOpen])

  const allPages = useMemo(() => {
    const pages = []
    Object.entries(MENU_DATA).forEach(([group, items]) => {
      items.forEach((item) => {
        if (!item.divider && item.path) {
          pages.push({ group, title: item.title, path: item.path })
        }
      })
    })
    return pages
  }, [])

  const q = query.trim().toLowerCase()

  const matchedModels = useMemo(() => {
    if (!q) return VEHICLE_MODELS.slice(0, 5)
    return VEHICLE_MODELS.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q) ||
        m.powertrain.toLowerCase().includes(q) ||
        m.bodyStyle.toLowerCase().includes(q)
    )
  }, [q])

  const matchedPages = useMemo(() => {
    if (!q) return allPages.slice(0, 6)
    return allPages.filter(
      (p) => p.title.toLowerCase().includes(q) || p.group.toLowerCase().includes(q)
    )
  }, [q, allPages])

  const goTo = (path) => {
    setIsSearchOpen(false)
    navigate(path)
  }

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-[130] flex items-start justify-center pt-20 sm:pt-28 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSearchOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-md"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Global Search"
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            className="relative z-10 w-full max-w-2xl rounded-3xl bg-white dark:bg-zinc-950 border border-black/10 dark:border-white/10 shadow-2xl overflow-hidden text-zinc-900 dark:text-white"
          >
            <div className="flex items-center gap-3 px-6 py-4 border-b border-black/10 dark:border-white/10">
              <Search size={18} className="text-zinc-400 shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search models (CLA EV, Maybach, SL 63), powertrains, or pages..."
                className="flex-1 bg-transparent text-sm sm:text-base focus:outline-none placeholder:text-zinc-400"
              />
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close search"
                className="p-1.5 rounded-lg text-zinc-400 hover:text-black dark:hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-y-auto p-6 space-y-6">
              <div>
                <h3 className="text-[10px] font-michroma uppercase tracking-[0.3em] text-zinc-400 mb-3 flex items-center gap-2">
                  <Car size={12} />
                  <span>Vehicles ({matchedModels.length})</span>
                </h3>
                {matchedModels.length === 0 ? (
                  <p className="text-xs text-zinc-500">No matching vehicles found.</p>
                ) : (
                  <div className="space-y-2">
                    {matchedModels.map((model) => (
                      <button
                        key={model.id}
                        type="button"
                        onClick={() => goTo(`/models/${model.slug}`)}
                        className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors text-left group"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={model.image}
                            alt={model.name}
                            className="w-14 h-10 object-cover rounded-lg bg-zinc-900"
                          />
                          <div>
                            <p className="text-sm font-bold font-michroma">{model.name}</p>
                            <p className="text-[11px] text-zinc-500 dark:text-white/40">
                              {model.powertrain} • {model.bodyStyle}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 hidden sm:inline">
                            {formatPrice(model.priceInr)}
                          </span>
                          <ArrowRight size={15} className="opacity-40 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h3 className="text-[10px] font-michroma uppercase tracking-[0.3em] text-zinc-400 mb-3 flex items-center gap-2">
                  <Compass size={12} />
                  <span>Destinations ({matchedPages.length})</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {matchedPages.map((page, i) => (
                    <button
                      key={`${page.path}-${i}`}
                      type="button"
                      onClick={() => goTo(page.path)}
                      className="flex items-center justify-between p-3 rounded-xl border border-black/5 dark:border-white/5 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors text-left"
                    >
                      <div>
                        <span className="text-[9px] font-michroma uppercase text-zinc-400 block">
                          {page.group}
                        </span>
                        <span className="text-xs font-semibold">{page.title}</span>
                      </div>
                      <ArrowRight size={14} className="opacity-40" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
