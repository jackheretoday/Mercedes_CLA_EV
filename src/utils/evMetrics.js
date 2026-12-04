/**
 * Estimates real-world range from WLTP baseline based on speed, temperature, wheel aero, and HVAC.
 */
export function calculateRealWorldRange({
  wltpKm = 792,
  speedKmh = 95,
  ambientTempC = 22,
  wheelSize = 18,
  hvacMode = 'eco',
}) {
  // Aerodynamic drag penalty/bonus relative to 90 km/h reference
  const speedDelta = speedKmh - 90
  const speedFactor = speedDelta > 0 ? 1 - speedDelta * 0.0042 : 1 + Math.abs(speedDelta) * 0.0018

  // Lithium battery thermal curve: optimal around 20-25°C
  let tempFactor = 1
  if (ambientTempC < 20) {
    tempFactor = Math.max(0.72, 1 - (20 - ambientTempC) * 0.0085)
  } else if (ambientTempC > 28) {
    tempFactor = Math.max(0.88, 1 - (ambientTempC - 28) * 0.005)
  }

  const wheelPenaltyMap = { 18: 1, 19: 0.96, 20: 0.92 }
  const wheelFactor = wheelPenaltyMap[wheelSize] ?? 1

  const hvacPenaltyMap = { off: 1, eco: 0.97, comfort: 0.92 }
  const hvacFactor = hvacPenaltyMap[hvacMode] ?? 0.97

  return Math.max(120, Math.round(wltpKm * speedFactor * tempFactor * wheelFactor * hvacFactor))
}

/**
 * Estimates 10%-80% charging duration and 10-minute range replenishment.
 */
export function calculateChargingStats({
  batteryKwh = 85,
  peakChargeKw = 320,
  realWorldRangeKm = 720,
}) {
  // Effective average power during 10-80% window is typically ~68% of peak DC rate
  const avgPowerKw = peakChargeKw * 0.68
  const energyNeededKwh = batteryKwh * 0.7
  const minutes10To80 = Math.max(10, Math.round((energyNeededKwh / avgPowerKw) * 60))

  // First 10 minutes sit near peak curve (~82% of peak on 800V platform)
  const kwhIn10Min = (peakChargeKw * 0.82) / 6
  const efficiencyKmPerKwh = realWorldRangeKm / batteryKwh
  const kmIn10Min = Math.round(kwhIn10Min * efficiencyKmPerKwh)

  return {
    minutes10To80,
    kmIn10Min,
  }
}

/**
 * Computes 5-year energy vs petrol running savings in INR (then formatted via currency helper).
 */
export function calculateFiveYearSavingsInr({
  annualKm = 15000,
  electricityRateInrPerKwh = 9,
  petrolRateInrPerLitre = 104,
  iceKmPerLitre = 12,
  evKmPerKwh = 7.8,
}) {
  const years = 5
  const totalKm = annualKm * years
  const iceCost = Math.round((totalKm / iceKmPerLitre) * petrolRateInrPerLitre)
  const evCost = Math.round((totalKm / evKmPerKwh) * electricityRateInrPerKwh)
  return {
    iceCostInr: iceCost,
    evCostInr: evCost,
    savingsInr: Math.max(0, iceCost - evCost),
  }
}
