import React, { useMemo, useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Building2, Calculator, ShieldCheck } from 'lucide-react'
import { VEHICLE_MODELS } from '@/data/models'
import { useCurrency } from '@/context/CurrencyContext'
import { useGarage } from '@/context/GarageContext'
import { calculateMonthlyEmi } from '@/utils/currency'
import { usePageTitle } from '@/utils/usePageTitle'
import { cn } from '@/lib/utils'

export default function FinancingPage() {
  usePageTitle('Offers, Financing & Fleet')
  const [searchParams] = useSearchParams()
  const { formatPrice, convertPrice, currencyMeta } = useCurrency()
  const { openBooking } = useGarage()

  const [tab, setTab] = useState(searchParams.get('tab') === 'fleet' ? 'fleet' : 'retail')
  useEffect(() => {
    if (searchParams.get('tab') === 'fleet') setTab('fleet')
  }, [searchParams])

  const pricedModels = useMemo(() => VEHICLE_MODELS.filter((m) => m.priceInr), [])
  const [modelId, setModelId] = useState(pricedModels[0].id)
  const [downPaymentPct, setDownPaymentPct] = useState(20)
  const [tenureMonths, setTenureMonths] = useState(60)
  const [interestRate, setInterestRate] = useState(8.5)
  const [balloonPct, setBalloonPct] = useState(25)

  const selectedModel = useMemo(
    () => pricedModels.find((m) => m.id === modelId) || pricedModels[0],
    [modelId, pricedModels]
  )

  const basePriceInr = selectedModel.priceInr
  const downPaymentInr = Math.round((basePriceInr * downPaymentPct) / 100)
  const balloonInr = Math.round((basePriceInr * balloonPct) / 100)
  const financedPrincipalInr = Math.max(0, basePriceInr - downPaymentInr - balloonInr)

  const monthlyEmiConverted = useMemo(() => {
    const principalInCurrency = convertPrice(financedPrincipalInr) || 0
    return calculateMonthlyEmi(principalInCurrency, interestRate, tenureMonths)
  }, [financedPrincipalInr, convertPrice, interestRate, tenureMonths])

  return (
    <div className="min-h-screen bg-[#fcfcfd] dark:bg-black text-zinc-900 dark:text-white pt-32 pb-24 px-6 lg:px-10 transition-colors duration-500">
      <div className="max-w-6xl mx-auto space-y-12">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-[10px] font-michroma uppercase tracking-[0.5em] text-amber-600 dark:text-amber-400 block mb-3">
              Mercedes-Benz Financial Services
            </span>
            <h1 className="text-4xl sm:text-6xl font-black font-michroma tracking-tighter">
              FINANCING & FLEET
            </h1>
          </div>

          <div className="flex gap-2 p-1.5 rounded-2xl bg-zinc-200/70 dark:bg-zinc-900 border border-black/10 dark:border-white/10">
            <button
              type="button"
              onClick={() => setTab('retail')}
              className={cn(
                'px-5 py-2.5 rounded-xl text-xs font-michroma transition-all flex items-center gap-2',
                tab === 'retail'
                  ? 'bg-white dark:bg-zinc-800 text-black dark:text-white shadow font-bold'
                  : 'text-zinc-600 dark:text-white/50'
              )}
            >
              <Calculator size={14} />
              <span>STAR Agility+ EMI</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('fleet')}
              className={cn(
                'px-5 py-2.5 rounded-xl text-xs font-michroma transition-all flex items-center gap-2',
                tab === 'fleet'
                  ? 'bg-white dark:bg-zinc-800 text-black dark:text-white shadow font-bold'
                  : 'text-zinc-600 dark:text-white/50'
              )}
            >
              <Building2 size={14} />
              <span>Corporate & Fleet</span>
            </button>
          </div>
        </header>

        {tab === 'retail' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 p-8 rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-950 space-y-6 shadow-sm">
              <div>
                <label className="text-xs font-michroma uppercase tracking-wider text-zinc-500 block mb-2">
                  Select Vehicle
                </label>
                <select
                  value={modelId}
                  onChange={(e) => setModelId(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-black/10 dark:border-white/10 text-sm font-michroma"
                >
                  {pricedModels.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} — {formatPrice(m.priceInr)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex justify-between text-xs font-michroma mb-2">
                  <span>Down Payment ({downPaymentPct}%)</span>
                  <span className="font-bold">{formatPrice(downPaymentInr)}</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={50}
                  step={5}
                  value={downPaymentPct}
                  onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-michroma mb-2">
                  <span>Guaranteed Future Value / Balloon ({balloonPct}%)</span>
                  <span className="font-bold">{formatPrice(balloonInr)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={40}
                  step={5}
                  value={balloonPct}
                  onChange={(e) => setBalloonPct(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <div className="flex justify-between text-xs font-michroma mb-2">
                    <span>Tenure</span>
                    <span className="font-bold">{tenureMonths} months</span>
                  </div>
                  <input
                    type="range"
                    min={12}
                    max={84}
                    step={12}
                    value={tenureMonths}
                    onChange={(e) => setTenureMonths(Number(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-michroma mb-2">
                    <span>Interest Rate (p.a.)</span>
                    <span className="font-bold">{interestRate.toFixed(1)}%</span>
                  </div>
                  <input
                    type="range"
                    min={6.5}
                    max={12.5}
                    step={0.5}
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-8 rounded-3xl bg-zinc-900 text-white border border-white/10 space-y-6 shadow-2xl">
              <div>
                <span className="text-[10px] font-michroma uppercase tracking-[0.3em] text-white/50">
                  Estimated Monthly Payment
                </span>
                <p className="text-4xl sm:text-5xl font-black font-michroma text-amber-300 mt-2">
                  {currencyMeta.symbol} {new Intl.NumberFormat(currencyMeta.locale).format(monthlyEmiConverted)}
                  <span className="text-sm font-normal text-white/60"> / mo</span>
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/10 text-xs">
                <div className="flex justify-between">
                  <span className="text-white/50">Vehicle Ex-Showroom</span>
                  <span className="font-bold">{formatPrice(basePriceInr)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/50">Down Payment</span>
                  <span>{formatPrice(downPaymentInr)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/50">Assured Buyback Balloon</span>
                  <span>{formatPrice(balloonInr)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/50">Financed Principal</span>
                  <span className="font-bold">{formatPrice(financedPrincipalInr)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  openBooking({
                    modelName: selectedModel.name,
                    type: 'Personalized Finance Quote',
                  })
                }
                className="w-full py-4 rounded-xl bg-amber-400 text-black font-michroma text-xs font-bold uppercase tracking-wider hover:bg-amber-300 transition-colors"
              >
                Request Official Finance Offer
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Executive EV Transition',
                desc: 'Tailored corporate leasing for 5+ CLA EV or EQE Sedans including workplace wallbox installation.',
              },
              {
                title: 'Five-Star Hospitality Fleet',
                desc: 'Dedicated Maybach S 680, EQS, and EQV chauffeured fleets with priority airport concierge maintenance.',
              },
              {
                title: 'Diplomatic & Embassy Sales',
                desc: 'Tax-exempt factory direct ordering with bespoke Sindelfingen specification consultation.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-8 rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-950 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <ShieldCheck className="text-amber-500" size={24} />
                  <h2 className="text-xl font-bold font-michroma">{item.title}</h2>
                  <p className="text-sm text-zinc-600 dark:text-white/50 leading-relaxed">{item.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => openBooking({ type: 'Corporate & Fleet Inquiry' })}
                  className="w-full py-3.5 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-black font-michroma text-xs uppercase"
                >
                  Contact Fleet Desk
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
