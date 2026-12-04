export const CURRENCIES = {
  INR: {
    code: 'INR',
    symbol: '₹',
    label: 'INR (₹)',
    rateFromInr: 1,
    locale: 'en-IN',
  },
  USD: {
    code: 'USD',
    symbol: '$',
    label: 'USD ($)',
    rateFromInr: 0.0118,
    locale: 'en-US',
  },
  EUR: {
    code: 'EUR',
    symbol: '€',
    label: 'EUR (€)',
    rateFromInr: 0.011,
    locale: 'de-DE',
  },
}

export function convertFromInr(amountInInr, currencyCode = 'INR') {
  if (typeof amountInInr !== 'number' || Number.isNaN(amountInInr)) {
    return null
  }
  const currency = CURRENCIES[currencyCode] || CURRENCIES.INR
  return Math.round(amountInInr * currency.rateFromInr)
}

export function formatPrice(amountInInr, currencyCode = 'INR') {
  if (amountInInr === null || amountInInr === undefined) {
    return 'Price Upon Application'
  }
  const converted = convertFromInr(amountInInr, currencyCode)
  if (converted === null) return 'Price Upon Application'

  const currency = CURRENCIES[currencyCode] || CURRENCIES.INR
  if (currency.code === 'INR') {
    return `₹ ${new Intl.NumberFormat('en-IN').format(converted)}`
  }

  return new Intl.NumberFormat(currency.locale, {
    style: 'currency',
    currency: currency.code,
    maximumFractionDigits: 0,
  }).format(converted)
}

/**
 * Standard reducing-balance EMI formula:
 * EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
 */
export function calculateMonthlyEmi(principal, annualRatePct, tenureMonths) {
  if (principal <= 0 || tenureMonths <= 0) return 0
  const monthlyRate = annualRatePct / 12 / 100
  if (monthlyRate === 0) return Math.round(principal / tenureMonths)
  const factor = Math.pow(1 + monthlyRate, tenureMonths)
  return Math.round((principal * monthlyRate * factor) / (factor - 1))
}
