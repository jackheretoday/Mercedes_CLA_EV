import React, { createContext, useContext, useEffect, useState } from 'react'
import { CURRENCIES, formatPrice as formatInrPrice, convertFromInr } from '@/utils/currency'

const CurrencyContext = createContext(null)

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState(() => {
    try {
      const saved = localStorage.getItem('mercedes_currency')
      return saved && CURRENCIES[saved] ? saved : 'INR'
    } catch {
      return 'INR'
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('mercedes_currency', currency)
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [currency])

  const cycleCurrency = () => {
    const order = Object.keys(CURRENCIES)
    setCurrency((prev) => order[(order.indexOf(prev) + 1) % order.length])
  }

  const formatPrice = (amountInInr) => formatInrPrice(amountInInr, currency)
  const convertPrice = (amountInInr) => convertFromInr(amountInInr, currency)

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        currencyMeta: CURRENCIES[currency] || CURRENCIES.INR,
        currencies: Object.values(CURRENCIES),
        setCurrency,
        cycleCurrency,
        formatPrice,
        convertPrice,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext)
  if (!ctx) {
    throw new Error('useCurrency must be used within a CurrencyProvider')
  }
  return ctx
}
