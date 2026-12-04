import React, { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Trash2, ArrowRight, GitCompare, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useGarage } from '@/context/GarageContext'
import { useCurrency } from '@/context/CurrencyContext'

export default function GarageDrawer() {
  const {
    garageItems,
    isGarageOpen,
    setIsGarageOpen,
    removeFromGarage,
    openBooking,
  } = useGarage()
  const { formatPrice } = useCurrency()

  useEffect(() => {
    if (!isGarageOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setIsGarageOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isGarageOpen, setIsGarageOpen])

  return (
    <AnimatePresence>
      {isGarageOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsGarageOpen(false)}
            className="fixed inset-0 bg-black/60 z-[120] backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Saved Garage"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-screen w-full max-w-md bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white z-[130] shadow-2xl p-6 sm:p-8 flex flex-col border-l border-black/10 dark:border-white/10"
          >
            <div className="flex items-center justify-between pb-5 border-b border-black/10 dark:border-white/10">
              <div>
                <span className="text-[10px] font-michroma uppercase tracking-[0.3em] text-amber-600 dark:text-amber-400 block">
                  Mercedes me
                </span>
                <h2 className="text-2xl font-bold font-michroma">Saved Garage ({garageItems.length})</h2>
              </div>
              <button
                type="button"
                onClick={() => setIsGarageOpen(false)}
                aria-label="Close Saved Garage"
                className="p-2 text-zinc-400 hover:text-black dark:hover:text-white"
              >
                <X size={22} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-6 space-y-4">
              {garageItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16 px-4">
                  <div className="w-14 h-14 rounded-full bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center mb-4 text-zinc-400">
                    <Heart size={24} />
                  </div>
                  <p className="font-michroma text-sm mb-2">Your Garage is Empty</p>
                  <p className="text-xs text-zinc-500 dark:text-white/40 mb-6 leading-relaxed">
                    Save any vehicle or custom 3D configuration to compare specs or book a private viewing.
                  </p>
                  <Link
                    to="/models"
                    onClick={() => setIsGarageOpen(false)}
                    className="px-6 py-3 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-black font-michroma text-xs uppercase tracking-wider"
                  >
                    Browse All Models
                  </Link>
                </div>
              ) : (
                garageItems.map((item) => (
                  <div
                    key={item.entryId}
                    className="p-4 rounded-2xl border border-black/10 dark:border-white/10 bg-zinc-50 dark:bg-zinc-900/50 space-y-3"
                  >
                    <div className="flex items-start gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-14 object-cover rounded-xl bg-zinc-900 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-michroma text-sm font-bold truncate">{item.name}</h3>
                        <p className="text-xs text-amber-600 dark:text-amber-400 font-semibold mt-0.5">
                          {formatPrice(item.priceInr)}
                        </p>
                        {item.config?.paint && (
                          <div className="flex items-center gap-1.5 mt-1.5 text-[11px] text-zinc-500 dark:text-white/50">
                            <span
                              className="w-3 h-3 rounded-full border border-black/20"
                              style={{ backgroundColor: item.config.paintHex || '#fff' }}
                            />
                            <span className="truncate">
                              {item.config.paint}
                              {item.config.trim ? ` • ${item.config.trim}` : ''}
                            </span>
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromGarage(item.entryId)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1.5 text-zinc-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="flex gap-2">
                      <Link
                        to={item.route || `/models/${item.slug}`}
                        onClick={() => setIsGarageOpen(false)}
                        className="flex-1 py-2 text-center rounded-lg border border-black/10 dark:border-white/10 text-[11px] font-michroma uppercase hover:bg-black/5 dark:hover:bg-white/10"
                      >
                        View
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setIsGarageOpen(false)
                          openBooking({ modelName: item.name, type: 'Test Drive' })
                        }}
                        className="flex-1 py-2 rounded-lg bg-zinc-900 text-white dark:bg-white dark:text-black text-[11px] font-michroma uppercase"
                      >
                        Book Drive
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {garageItems.length > 0 && (
              <div className="pt-4 border-t border-black/10 dark:border-white/10 flex gap-3">
                <Link
                  to="/compare"
                  onClick={() => setIsGarageOpen(false)}
                  className="flex-1 py-3.5 rounded-xl border border-black/15 dark:border-white/15 font-michroma text-xs uppercase flex items-center justify-center gap-2 hover:bg-black/5 dark:hover:bg-white/10"
                >
                  <GitCompare size={14} />
                  <span>Compare</span>
                </Link>
                <Link
                  to="/configurator"
                  onClick={() => setIsGarageOpen(false)}
                  className="flex-1 py-3.5 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-black font-michroma text-xs uppercase flex items-center justify-center gap-2"
                >
                  <span>3D Studio</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
