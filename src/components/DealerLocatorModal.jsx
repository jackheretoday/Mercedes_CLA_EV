import React, { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Phone, Clock, Zap, X, Calendar } from 'lucide-react'
import { useGarage } from '@/context/GarageContext'
import { DEALER_LOCATIONS } from '@/data/dealers'
import { cn } from '@/lib/utils'

export default function DealerLocatorModal() {
  const { isDealerOpen, setIsDealerOpen, openBooking } = useGarage()
  const [selectedCity, setSelectedCity] = useState('All')
  const [serviceFilter, setServiceFilter] = useState('All')

  useEffect(() => {
    if (!isDealerOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setIsDealerOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isDealerOpen, setIsDealerOpen])

  const cities = useMemo(
    () => ['All', ...new Set(DEALER_LOCATIONS.map((d) => d.city))],
    []
  )

  const filteredDealers = useMemo(() => {
    return DEALER_LOCATIONS.filter((dealer) => {
      const matchCity = selectedCity === 'All' || dealer.city === selectedCity
      const matchService =
        serviceFilter === 'All' || dealer.services.includes(serviceFilter)
      return matchCity && matchService
    })
  }, [selectedCity, serviceFilter])

  return (
    <AnimatePresence>
      {isDealerOpen && (
        <div className="fixed inset-0 z-[130] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsDealerOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-md"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Dealers and Charging Network"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            className="relative z-10 w-full max-w-4xl max-h-[85vh] rounded-3xl bg-white dark:bg-zinc-950 border border-black/10 dark:border-white/10 shadow-2xl flex flex-col overflow-hidden text-zinc-900 dark:text-white"
          >
            <div className="p-6 sm:p-8 border-b border-black/10 dark:border-white/10 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-michroma uppercase tracking-[0.3em] text-amber-600 dark:text-amber-400 block">
                  Retail & Charging Network
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold font-michroma">
                  Showrooms & EQ Hubs
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsDealerOpen(false)}
                aria-label="Close Dealers Modal"
                className="p-2 text-zinc-400 hover:text-black dark:hover:text-white"
              >
                <X size={22} />
              </button>
            </div>

            <div className="px-6 sm:px-8 py-4 border-b border-black/5 dark:border-white/5 flex flex-wrap gap-3 items-center justify-between bg-zinc-50 dark:bg-zinc-900/40">
              <div className="flex flex-wrap gap-2">
                {cities.map((city) => (
                  <button
                    key={city}
                    type="button"
                    onClick={() => setSelectedCity(city)}
                    className={cn(
                      'px-3 py-1.5 rounded-full text-xs font-michroma transition-colors',
                      selectedCity === city
                        ? 'bg-zinc-900 text-white dark:bg-white dark:text-black'
                        : 'bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 text-zinc-600 dark:text-white/60'
                    )}
                  >
                    {city}
                  </button>
                ))}
              </div>

              <select
                value={serviceFilter}
                onChange={(e) => setServiceFilter(e.target.value)}
                aria-label="Filter by service"
                className="px-3 py-1.5 rounded-xl bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 text-xs font-michroma"
              >
                <option value="All">All Capabilities</option>
                <option value="EQ Charging">EQ Charging</option>
                <option value="Maybach Atelier">Maybach Atelier</option>
                <option value="AMG Performance">AMG Performance</option>
                <option value="Service Bay">Service Bay</option>
              </select>
            </div>

            <div className="flex-1 overflow-y-auto p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredDealers.map((dealer) => (
                <div
                  key={dealer.id}
                  className="p-5 rounded-2xl border border-black/10 dark:border-white/10 bg-zinc-50 dark:bg-zinc-900/50 flex flex-col justify-between gap-4"
                >
                  <div>
                    <span className="text-[10px] font-michroma uppercase tracking-widest text-amber-600 dark:text-amber-400">
                      {dealer.type}
                    </span>
                    <h3 className="text-base font-bold font-michroma mt-1">{dealer.name}</h3>

                    <div className="mt-3 space-y-1.5 text-xs text-zinc-600 dark:text-white/60">
                      <p className="flex items-start gap-2">
                        <MapPin size={14} className="shrink-0 mt-0.5" />
                        <span>{dealer.address}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Phone size={14} className="shrink-0" />
                        <span>{dealer.phone}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock size={14} className="shrink-0" />
                        <span>{dealer.hours}</span>
                      </p>
                      <p className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-medium">
                        <Zap size={14} className="shrink-0" />
                        <span>{dealer.charging}</span>
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setIsDealerOpen(false)
                      openBooking({ dealerName: dealer.name, type: 'Showroom Visit' })
                    }}
                    className="w-full py-3 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-black font-michroma text-[11px] uppercase tracking-wider flex items-center justify-center gap-2 hover:opacity-90"
                  >
                    <Calendar size={14} />
                    <span>Book Visit Here</span>
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
