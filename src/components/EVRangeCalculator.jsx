import React, { useMemo, useState } from 'react'
import { Zap, Thermometer, Gauge, Wind } from 'lucide-react'
import {
  calculateRealWorldRange,
  calculateChargingStats,
  calculateFiveYearSavingsInr,
} from '@/utils/evMetrics'
import { useCurrency } from '@/context/CurrencyContext'
import { cn } from '@/lib/utils'

const EV_PROFILES = [
  { id: 'cla', name: 'CLA 250+ EV (800V)', wltpKm: 792, batteryKwh: 85, peakChargeKw: 320 },
  { id: 'eqe', name: 'EQE 500 4MATIC', wltpKm: 620, batteryKwh: 90.6, peakChargeKw: 170 },
  { id: 'maybach-eqs', name: 'Maybach EQS 680', wltpKm: 611, batteryKwh: 118, peakChargeKw: 200 },
]

export default function EVRangeCalculator() {
  const { formatPrice } = useCurrency()
  const [profileId, setProfileId] = useState('cla')
  const [speedKmh, setSpeedKmh] = useState(95)
  const [ambientTempC, setAmbientTempC] = useState(22)
  const [wheelSize, setWheelSize] = useState(18)
  const [hvacMode, setHvacMode] = useState('eco')
  const [annualKm, setAnnualKm] = useState(15000)

  const profile = useMemo(
    () => EV_PROFILES.find((p) => p.id === profileId) || EV_PROFILES[0],
    [profileId]
  )

  const estimatedRange = useMemo(
    () =>
      calculateRealWorldRange({
        wltpKm: profile.wltpKm,
        speedKmh,
        ambientTempC,
        wheelSize,
        hvacMode,
      }),
    [profile, speedKmh, ambientTempC, wheelSize, hvacMode]
  )

  const chargingStats = useMemo(
    () =>
      calculateChargingStats({
        batteryKwh: profile.batteryKwh,
        peakChargeKw: profile.peakChargeKw,
        realWorldRangeKm: estimatedRange,
      }),
    [profile, estimatedRange]
  )

  const savings = useMemo(
    () => calculateFiveYearSavingsInr({ annualKm }),
    [annualKm]
  )

  return (
    <div className="rounded-3xl border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-950 p-6 sm:p-10 shadow-xl">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-black/10 dark:border-white/10">
        <div>
          <span className="text-[10px] font-michroma uppercase tracking-[0.4em] text-amber-600 dark:text-amber-400 block mb-2">
            Real-World Simulation
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold font-michroma">
            EV Range & 800V Charging Calculator
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {EV_PROFILES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setProfileId(p.id)}
              className={cn(
                'px-4 py-2 rounded-xl text-xs font-michroma transition-all',
                profileId === p.id
                  ? 'bg-zinc-900 text-white dark:bg-white dark:text-black font-bold shadow'
                  : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-white/60 hover:text-black dark:hover:text-white'
              )}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8">
        {/* Controls */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <div className="flex justify-between text-xs font-michroma mb-2">
              <span className="flex items-center gap-2 text-zinc-600 dark:text-white/70">
                <Gauge size={14} /> Cruising Speed
              </span>
              <span className="font-bold">{speedKmh} km/h</span>
            </div>
            <input
              type="range"
              min={60}
              max={140}
              step={5}
              value={speedKmh}
              onChange={(e) => setSpeedKmh(Number(e.target.value))}
              className="w-full accent-amber-500"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-michroma mb-2">
              <span className="flex items-center gap-2 text-zinc-600 dark:text-white/70">
                <Thermometer size={14} /> Ambient Temperature
              </span>
              <span className="font-bold">{ambientTempC}°C</span>
            </div>
            <input
              type="range"
              min={-10}
              max={40}
              step={1}
              value={ambientTempC}
              onChange={(e) => setAmbientTempC(Number(e.target.value))}
              className="w-full accent-amber-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <span className="text-xs font-michroma text-zinc-600 dark:text-white/70 block mb-2">
                Wheel Aerodynamics
              </span>
              <div className="grid grid-cols-3 gap-2">
                {[18, 19, 20].map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setWheelSize(size)}
                    className={cn(
                      'py-2.5 rounded-xl text-xs font-michroma border transition-colors',
                      wheelSize === size
                        ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-black dark:border-white font-bold'
                        : 'border-black/10 dark:border-white/10 text-zinc-600 dark:text-white/60'
                    )}
                  >
                    {size}"
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs font-michroma text-zinc-600 dark:text-white/70 flex items-center gap-1.5 mb-2">
                <Wind size={13} /> Climate Control
              </span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'off', label: 'Off' },
                  { id: 'eco', label: 'Eco' },
                  { id: 'comfort', label: 'Max' },
                ].map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setHvacMode(mode.id)}
                    className={cn(
                      'py-2.5 rounded-xl text-xs font-michroma border transition-colors',
                      hvacMode === mode.id
                        ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-black dark:border-white font-bold'
                        : 'border-black/10 dark:border-white/10 text-zinc-600 dark:text-white/60'
                    )}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-2">
            <div className="flex justify-between text-xs font-michroma mb-2">
              <span className="text-zinc-600 dark:text-white/70">Annual Distance (5-Yr Cost Estimator)</span>
              <span className="font-bold">{annualKm.toLocaleString()} km/yr</span>
            </div>
            <input
              type="range"
              min={5000}
              max={40000}
              step={1000}
              value={annualKm}
              onChange={(e) => setAnnualKm(Number(e.target.value))}
              className="w-full accent-emerald-500"
            />
          </div>
        </div>

        {/* Outputs */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-2xl bg-zinc-900 text-white dark:bg-zinc-900 border border-white/10">
            <span className="text-[10px] font-michroma uppercase tracking-[0.3em] text-white/50 block">
              Estimated Real-World Range
            </span>
            <div className="flex items-baseline gap-3 mt-2">
              <span className="text-5xl font-black font-michroma text-amber-300">{estimatedRange}</span>
              <span className="text-sm font-michroma uppercase text-white/60">km</span>
            </div>
            <div className="mt-4 h-2 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-300"
                style={{ width: `${Math.min(100, Math.round((estimatedRange / profile.wltpKm) * 100))}%` }}
              />
            </div>
            <p className="text-[11px] text-white/50 mt-2">
              WLTP Rated Ceiling: {profile.wltpKm} km • Battery: {profile.batteryKwh} kWh
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-zinc-100 dark:bg-zinc-900/60 border border-black/5 dark:border-white/10">
              <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 text-[10px] font-michroma uppercase mb-1">
                <Zap size={12} /> 10-Min Boost
              </div>
              <p className="text-2xl font-black font-michroma">+{chargingStats.kmIn10Min} km</p>
              <p className="text-[11px] text-zinc-500 dark:text-white/40 mt-1">
                Peak {profile.peakChargeKw} kW DC
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-zinc-100 dark:bg-zinc-900/60 border border-black/5 dark:border-white/10">
              <span className="text-[10px] font-michroma uppercase text-zinc-500 dark:text-white/40 block mb-1">
                10% → 80% Charge
              </span>
              <p className="text-2xl font-black font-michroma">{chargingStats.minutes10To80} min</p>
              <p className="text-[11px] text-zinc-500 dark:text-white/40 mt-1">
                High-Power Charging
              </p>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25">
            <span className="text-[10px] font-michroma uppercase tracking-widest text-emerald-700 dark:text-emerald-400 block">
              Estimated 5-Year Fuel vs. Electric Savings
            </span>
            <p className="text-2xl font-black font-michroma text-emerald-700 dark:text-emerald-300 mt-1">
              {formatPrice(savings.savingsInr)} saved
            </p>
            <p className="text-[11px] text-zinc-600 dark:text-white/50 mt-1">
              EV Energy: {formatPrice(savings.evCostInr)} vs. ICE Fuel: {formatPrice(savings.iceCostInr)}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
