import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Wrench, Shield, Smartphone, Package, Sparkles, Check } from 'lucide-react'
import { useGarage } from '@/context/GarageContext'
import { usePageTitle } from '@/utils/usePageTitle'
import { cn } from '@/lib/utils'

const SERVICE_TABS = [
  {
    id: 'packages',
    label: 'Maintenance & Packages',
    icon: Wrench,
    title: 'Star Ease Service Packages',
    subtitle: 'Comprehensive scheduled maintenance with Genuine Mercedes-Benz Parts and zero surprise bills.',
    items: [
      { name: 'Star Ease Compact (2 Years)', detail: 'Covers annual A & B services, brake fluid, and multi-point EV battery health diagnostics.' },
      { name: 'Star Ease Complete (5 Years)', detail: 'Includes wear-and-tear replacements, wiper blades, brake pads/discs, and 24x7 Mobilo roadside.' },
      { name: 'Express Service Bay', detail: '60-minute priority service turn-around at participating centers.' },
    ],
  },
  {
    id: 'warranty',
    label: 'Warranty & Insurance',
    icon: Shield,
    title: 'Advance Assurance & Star Protect',
    subtitle: 'Extend peace of mind up to 8 years on high-voltage EQ batteries and powertrains.',
    items: [
      { name: '8-Year / 160,000 km HV Battery Certificate', detail: 'Standard coverage guaranteeing minimum battery state-of-health on all Mercedes-EQ models.' },
      { name: 'Extended Warranty Plus', detail: 'Seamless coverage extension up to Year 6 with unlimited mileage options.' },
      { name: 'Zero-Depreciation Star Protect', detail: 'Cashless repairs at authorized bodyshops with original factory paint guarantees.' },
    ],
  },
  {
    id: 'connect',
    label: 'Mercedes me & Digital Extras',
    icon: Smartphone,
    title: 'Digital Extras & OTA Upgrades',
    subtitle: 'Unlock connected intelligence from your smartphone or MBUX cockpit.',
    items: [
      { name: 'Remote Pre-Entry Climate Control', detail: 'Cool or warm your cabin before departure while plugged into AC wallbox.' },
      { name: 'Navigation with Electric Intelligence', detail: 'Dynamic route planning factoring elevation, weather, and live 800V charger occupancy.' },
      { name: 'GUARD 360° Vehicle Protection', detail: 'Instant collision/tow alerts and 360° surround capture sent directly to your phone.' },
    ],
  },
  {
    id: 'accessories',
    label: 'Parts & Accessories',
    icon: Package,
    title: 'Mercedes-Benz Wallbox & Genuine Accessories',
    subtitle: 'Engineered to factory tolerances for charging, touring, and cabin craftsmanship.',
    items: [
      { name: 'Mercedes-Benz 22 kW Home Wallbox', detail: 'RFID access control, Wi-Fi load management, and app consumption tracking.' },
      { name: 'AMG Forged Wheel & Tire Sets', detail: 'Factory-balanced summer and winter performance wheel sets.' },
      { name: 'AIR-BALANCE Fragrance Flacons', detail: 'Custom cabin scents including Freeside Mood, Forest Mood, and No. 12 Maybach.' },
    ],
  },
]

export default function ServicesPage() {
  usePageTitle('Services & Digital Extras')
  const [searchParams] = useSearchParams()
  const { openBooking } = useGarage()

  const initialTab = searchParams.get('tab')
  const resolvedInitial = SERVICE_TABS.some((t) => t.id === initialTab)
    ? initialTab
    : initialTab === 'parts'
      ? 'accessories'
      : 'packages'

  const [activeTab, setActiveTab] = useState(resolvedInitial)

  useEffect(() => {
    const t = searchParams.get('tab')
    if (t && SERVICE_TABS.some((tab) => tab.id === t)) {
      setActiveTab(t)
    } else if (t === 'parts') {
      setActiveTab('accessories')
    }
  }, [searchParams])

  const current = SERVICE_TABS.find((t) => t.id === activeTab) || SERVICE_TABS[0]

  return (
    <div className="min-h-screen bg-[#fcfcfd] dark:bg-black text-zinc-900 dark:text-white pt-32 pb-24 px-6 lg:px-10 transition-colors duration-500">
      <div className="max-w-6xl mx-auto space-y-12">
        <header>
          <span className="text-[10px] font-michroma uppercase tracking-[0.5em] text-amber-600 dark:text-amber-400 block mb-3">
            Aftersales & Ownership
          </span>
          <h1 className="text-4xl sm:text-6xl font-black font-michroma tracking-tighter mb-4">
            SERVICES & DIGITAL EXTRAS
          </h1>
          <p className="text-zinc-600 dark:text-white/50 max-w-2xl">
            Every ownership milestone supported by certified technicians, over-the-air enhancements, and bespoke care packages.
          </p>
        </header>

        <div className="flex flex-wrap gap-2">
          {SERVICE_TABS.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'px-5 py-3 rounded-xl text-xs font-michroma flex items-center gap-2 transition-all border',
                  activeTab === tab.id
                    ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-black dark:border-white font-bold shadow'
                    : 'bg-white dark:bg-zinc-950 border-black/10 dark:border-white/10 text-zinc-600 dark:text-white/60'
                )}
              >
                <Icon size={14} />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        <div className="p-8 sm:p-12 rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-950 shadow-xl space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-black/10 dark:border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-michroma text-amber-600 dark:text-amber-400 uppercase mb-2">
                <Sparkles size={14} />
                <span>Certified Care</span>
              </div>
              <h2 className="text-3xl font-bold font-michroma">{current.title}</h2>
              <p className="text-sm text-zinc-600 dark:text-white/50 mt-2 max-w-xl">{current.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => openBooking({ type: `${current.label} Appointment` })}
              className="px-7 py-4 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-black font-michroma text-xs font-bold uppercase tracking-wider shrink-0"
            >
              Book Service Slot
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {current.items.map((item) => (
              <div
                key={item.name}
                className="p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-black/5 dark:border-white/5 space-y-3"
              >
                <div className="w-7 h-7 rounded-full bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
                  <Check size={14} strokeWidth={3} />
                </div>
                <h3 className="font-michroma font-bold text-base">{item.name}</h3>
                <p className="text-xs text-zinc-600 dark:text-white/50 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
