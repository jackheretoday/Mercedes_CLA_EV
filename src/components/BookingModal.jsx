import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { useGarage } from '@/context/GarageContext'
import { VEHICLE_MODELS } from '@/data/models'
import { DEALER_LOCATIONS } from '@/data/dealers'

export default function BookingModal() {
  const { bookingModal, closeBooking, submitBooking, user } = useGarage()
  const [submittedRecord, setSubmittedRecord] = useState(null)
  const [form, setForm] = useState({
    modelName: bookingModal.modelName,
    dealerName: bookingModal.dealerName || DEALER_LOCATIONS[0].name,
    fullName: user?.name || '',
    phone: '',
    preferredDate: '',
  })

  useEffect(() => {
    if (bookingModal.open) {
      setSubmittedRecord(null)
      setForm((prev) => ({
        ...prev,
        modelName: bookingModal.modelName || VEHICLE_MODELS[0].name,
        dealerName: bookingModal.dealerName || prev.dealerName || DEALER_LOCATIONS[0].name,
        fullName: user?.name || prev.fullName,
      }))
    }
  }, [bookingModal, user])

  useEffect(() => {
    if (!bookingModal.open) return
    const onKey = (e) => {
      if (e.key === 'Escape') closeBooking()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [bookingModal.open, closeBooking])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const record = await submitBooking({
      type: bookingModal.type,
      ...form,
    })
    setSubmittedRecord(record)
  }

  return (
    <AnimatePresence>
      {bookingModal.open && (
        <div className="fixed inset-0 z-[140] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeBooking}
            className="fixed inset-0 bg-black/70 backdrop-blur-md"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={bookingModal.type}
            initial={{ scale: 0.92, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 16 }}
            className="relative z-10 w-full max-w-lg rounded-3xl bg-white dark:bg-zinc-950 border border-black/10 dark:border-white/10 p-8 shadow-2xl text-zinc-900 dark:text-white"
          >
            {submittedRecord ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-500 mx-auto flex items-center justify-center mb-6">
                  <Check size={32} />
                </div>
                <span className="text-[10px] font-michroma uppercase tracking-[0.3em] text-zinc-400">
                  Reference: {submittedRecord.id}
                </span>
                <h3 className="text-2xl font-bold font-michroma mt-2 mb-3">
                  {bookingModal.type} Confirmed
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed">
                  Your request for <strong>{submittedRecord.modelName}</strong> at{' '}
                  <strong>{submittedRecord.dealerName}</strong> is saved to your Mercedes me profile.
                </p>
                <button
                  type="button"
                  onClick={closeBooking}
                  className="px-8 py-3 bg-zinc-900 text-white dark:bg-white dark:text-black font-michroma text-xs font-bold uppercase rounded-xl"
                >
                  Done
                </button>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-[10px] font-michroma uppercase text-amber-600 dark:text-amber-400 tracking-widest block">
                      Mercedes-Benz Concierge
                    </span>
                    <h3 className="text-2xl font-bold font-michroma">{bookingModal.type}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={closeBooking}
                    aria-label="Close modal"
                    className="p-2 text-zinc-400 hover:text-black dark:hover:text-white"
                  >
                    <X size={20} />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs uppercase font-michroma tracking-wider text-zinc-500 dark:text-zinc-400 block mb-1.5">
                      Vehicle
                    </label>
                    <select
                      value={form.modelName}
                      onChange={(e) => setForm((p) => ({ ...p, modelName: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-black/10 dark:border-white/10 text-sm focus:outline-none focus:border-amber-500"
                    >
                      {!VEHICLE_MODELS.some((m) => m.name === form.modelName) && (
                        <option value={form.modelName}>{form.modelName}</option>
                      )}
                      {VEHICLE_MODELS.map((m) => (
                        <option key={m.id} value={m.name}>
                          {m.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs uppercase font-michroma tracking-wider text-zinc-500 dark:text-zinc-400 block mb-1.5">
                      Showroom / Experience Center
                    </label>
                    <select
                      value={form.dealerName}
                      onChange={(e) => setForm((p) => ({ ...p, dealerName: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-black/10 dark:border-white/10 text-sm focus:outline-none focus:border-amber-500"
                    >
                      {DEALER_LOCATIONS.map((d) => (
                        <option key={d.id} value={d.name}>
                          {d.city} — {d.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs uppercase font-michroma tracking-wider text-zinc-500 dark:text-zinc-400 block mb-1.5">
                        Full Name
                      </label>
                      <input
                        required
                        value={form.fullName}
                        onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                        placeholder="Alex Mercer"
                        className="w-full px-4 py-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-black/10 dark:border-white/10 text-sm focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="text-xs uppercase font-michroma tracking-wider text-zinc-500 dark:text-zinc-400 block mb-1.5">
                        Phone Number
                      </label>
                      <input
                        required
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-black/10 dark:border-white/10 text-sm focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs uppercase font-michroma tracking-wider text-zinc-500 dark:text-zinc-400 block mb-1.5">
                      Preferred Date
                    </label>
                    <input
                      required
                      type="date"
                      value={form.preferredDate}
                      onChange={(e) => setForm((p) => ({ ...p, preferredDate: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-black/10 dark:border-white/10 text-sm focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 mt-2 bg-zinc-900 text-white dark:bg-white dark:text-black font-michroma text-xs font-bold uppercase tracking-widest rounded-xl hover:opacity-90 transition-opacity"
                  >
                    Confirm Appointment
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
