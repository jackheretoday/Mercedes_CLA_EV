import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, LogOut, UserCheck, Calendar } from 'lucide-react'
import { useGarage } from '@/context/GarageContext'
import { cn } from '@/lib/utils'

export default function AuthModal() {
  const {
    isAuthOpen,
    setIsAuthOpen,
    user,
    accountMode,
    setAccountMode,
    bookings,
    login,
    logout,
  } = useGarage()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  useEffect(() => {
    if (!isAuthOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setIsAuthOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isAuthOpen, setIsAuthOpen])

  const handleLogin = async (e) => {
    e.preventDefault()
    await login({ name, email, accountType: accountMode })
  }

  return (
    <AnimatePresence>
      {isAuthOpen && (
        <div className="fixed inset-0 z-[135] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsAuthOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-md"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mercedes me Account"
            initial={{ scale: 0.94, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 16 }}
            className="relative z-10 w-full max-w-md rounded-3xl bg-white dark:bg-zinc-950 border border-black/10 dark:border-white/10 p-8 shadow-2xl text-zinc-900 dark:text-white"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-[10px] font-michroma uppercase tracking-[0.3em] text-amber-600 dark:text-amber-400 block">
                  Mercedes me ID
                </span>
                <h2 className="text-2xl font-bold font-michroma">
                  {user ? user.name : 'Customer Portal'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsAuthOpen(false)}
                aria-label="Close Account Modal"
                className="p-2 text-zinc-400 hover:text-black dark:hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            {/* Customer Type Switcher */}
            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 mb-6">
              {['Private customer', 'Business & Fleet'].map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setAccountMode(mode)}
                  className={cn(
                    'py-2 rounded-lg text-[11px] font-michroma transition-all',
                    accountMode === mode
                      ? 'bg-white dark:bg-zinc-800 shadow text-black dark:text-white font-bold'
                      : 'text-zinc-500 dark:text-white/50'
                  )}
                >
                  {mode}
                </button>
              ))}
            </div>

            {user ? (
              <div className="space-y-5">
                <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-black/5 dark:border-white/10 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/15 text-emerald-500 flex items-center justify-center shrink-0">
                    <UserCheck size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold truncate">{user.name}</p>
                    <p className="text-xs text-zinc-500 dark:text-white/40 truncate">{user.email}</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-[10px] font-michroma uppercase tracking-widest text-zinc-400 mb-3 flex items-center gap-2">
                    <Calendar size={12} />
                    <span>Scheduled Appointments ({bookings.length})</span>
                  </h3>
                  {bookings.length === 0 ? (
                    <p className="text-xs text-zinc-500 dark:text-white/40">
                      No scheduled showroom visits or test drives yet.
                    </p>
                  ) : (
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {bookings.map((b) => (
                        <div
                          key={b.id}
                          className="p-3 rounded-xl border border-black/10 dark:border-white/10 text-xs space-y-0.5"
                        >
                          <div className="flex justify-between font-bold">
                            <span>{b.modelName}</span>
                            <span className="text-emerald-500">{b.status}</span>
                          </div>
                          <p className="text-zinc-500 dark:text-white/40">
                            {b.type} • {b.id}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={logout}
                  className="w-full py-3.5 rounded-xl border border-black/15 dark:border-white/15 font-michroma text-xs uppercase flex items-center justify-center gap-2 hover:bg-black/5 dark:hover:bg-white/10"
                >
                  <LogOut size={14} />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleLogin} className="space-y-4">
                <p className="text-xs text-zinc-500 dark:text-white/50 leading-relaxed">
                  Sign in locally to sync your saved garage builds and showroom appointments (ready for Mercedes me API backend).
                </p>
                <div>
                  <label className="text-xs font-michroma uppercase text-zinc-500 block mb-1.5">
                    Full Name
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jay Kshirsagar"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-black/10 dark:border-white/10 text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-michroma uppercase text-zinc-500 block mb-1.5">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-black/10 dark:border-white/10 text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-black font-michroma text-xs font-bold uppercase tracking-widest hover:opacity-90"
                >
                  Sign In to Mercedes me
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
