import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, ArrowRight, Globe } from 'lucide-react'
import { useCurrency } from '@/context/CurrencyContext'
import { useGarage } from '@/context/GarageContext'
import { showroomApi } from '@/services/showroomApi'

export default function Footer() {
  const { currencyMeta, cycleCurrency } = useCurrency()
  const { setIsDealerOpen, openBooking } = useGarage()
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = async (e) => {
    e.preventDefault()
    if (!email.trim()) return
    await showroomApi.subscribeNewsletter(email.trim())
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="relative z-20 bg-zinc-100 dark:bg-black text-zinc-800 dark:text-white border-t border-black/10 dark:border-white/5 pt-20 pb-12 px-6 lg:px-10 transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-black/10 dark:border-white/10">
          <div className="lg:col-span-4 space-y-6">
            <img
              src="/other_images/logo-140years.webp"
              alt="Mercedes-Benz"
              className="h-12 w-auto object-contain opacity-80 dark:opacity-60 filter invert dark:invert-0"
            />
            <p className="text-sm text-zinc-600 dark:text-white/50 max-w-sm leading-relaxed">
              Celebrating 140 years of automotive engineering — advancing electric intelligence, luxury craftsmanship, and AMG performance.
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={cycleCurrency}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-black/15 dark:border-white/15 text-xs font-michroma hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              >
                <Globe size={14} />
                <span>{currencyMeta.label}</span>
              </button>
              <button
                type="button"
                onClick={() => openBooking({ type: 'Private Concierge' })}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-zinc-900 text-white dark:bg-white dark:text-black text-xs font-michroma"
              >
                Book Test Drive
              </button>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-michroma text-xs uppercase tracking-widest text-zinc-900 dark:text-white mb-4">
              Vehicles
            </h4>
            <div className="flex flex-col gap-2.5 text-sm text-zinc-600 dark:text-white/50">
              <Link to="/models" className="hover:text-black dark:hover:text-white transition-colors">All Models</Link>
              <Link to="/electric" className="hover:text-black dark:hover:text-white transition-colors">Mercedes-EQ</Link>
              <Link to="/limousine" className="hover:text-black dark:hover:text-white transition-colors">Maybach Limousine</Link>
              <Link to="/suv" className="hover:text-black dark:hover:text-white transition-colors">SUV Range</Link>
              <Link to="/cabriolets" className="hover:text-black dark:hover:text-white transition-colors">Cabriolets</Link>
              <Link to="/amg" className="hover:text-black dark:hover:text-white transition-colors">Mercedes-AMG</Link>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-michroma text-xs uppercase tracking-widest text-zinc-900 dark:text-white mb-4">
              Experience
            </h4>
            <div className="flex flex-col gap-2.5 text-sm text-zinc-600 dark:text-white/50">
              <Link to="/configurator" className="hover:text-black dark:hover:text-white transition-colors">3D Configurator</Link>
              <Link to="/compare" className="hover:text-black dark:hover:text-white transition-colors">Compare Models</Link>
              <Link to="/financing" className="hover:text-black dark:hover:text-white transition-colors">Offers & Financing</Link>
              <Link to="/services" className="hover:text-black dark:hover:text-white transition-colors">Services & Digital Extras</Link>
              <Link to="/heritage" className="hover:text-black dark:hover:text-white transition-colors">140 Years Heritage</Link>
              <button
                type="button"
                onClick={() => setIsDealerOpen(true)}
                className="text-left hover:text-black dark:hover:text-white transition-colors"
              >
                Dealers & EQ Charging
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-michroma text-xs uppercase tracking-widest text-zinc-900 dark:text-white">
              Mercedes-Benz Journal
            </h4>
            <p className="text-xs text-zinc-600 dark:text-white/50 leading-relaxed">
              Receive private invitations to new electric launches, AMG driving experiences, and Maybach ateliers.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-michroma">
                <Check size={16} />
                <span>Subscribed to Mercedes-Benz Journal</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Newsletter email"
                  className="flex-1 px-4 py-3 rounded-xl bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 text-sm focus:outline-none focus:border-amber-500"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="px-4 py-3 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-black hover:opacity-90 transition-opacity"
                >
                  <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] tracking-widest text-zinc-500 dark:text-white/30 uppercase">
          <p>© 2026 Mercedes-Benz AG. All Rights Reserved.</p>
          <p>Concierge Toll-Free: 1800-102-9222</p>
        </div>
      </div>
    </footer>
  )
}
