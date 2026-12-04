import React, { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { showroomApi } from '@/services/showroomApi'

const GarageContext = createContext(null)

export function GarageProvider({ children }) {
  const [garageItems, setGarageItems] = useState([])
  const [bookings, setBookings] = useState([])
  const [user, setUser] = useState(null)
  const [accountMode, setAccountMode] = useState('Private customer')

  // Global modal/drawer states
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isGarageOpen, setIsGarageOpen] = useState(false)
  const [isDealerOpen, setIsDealerOpen] = useState(false)
  const [isAuthOpen, setIsAuthOpen] = useState(false)
  const [bookingModal, setBookingModal] = useState({
    open: false,
    modelName: 'Mercedes-Benz CLA Sedan EV',
    type: 'Test Drive',
    dealerName: '',
  })

  useEffect(() => {
    let active = true
    Promise.all([
      showroomApi.getGarageItems(),
      showroomApi.getBookings(),
      showroomApi.getSessionUser(),
    ]).then(([items, bookingList, session]) => {
      if (!active) return
      setGarageItems(items)
      setBookings(bookingList)
      if (session) {
        setUser(session)
        if (session.accountType) setAccountMode(session.accountType)
      }
    })
    return () => {
      active = false
    }
  }, [])

  // Global Cmd/Ctrl + K search shortcut
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setIsSearchOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const saveToGarage = useCallback(async (model, customConfig = null) => {
    const entryId = customConfig?.entryId || model.id
    const entry = {
      entryId,
      modelId: model.id,
      slug: model.slug,
      name: model.name,
      shortName: model.shortName || model.name,
      image: model.image,
      priceInr: customConfig?.totalPriceInr ?? model.priceInr,
      route: model.route || `/models/${model.slug}`,
      config: customConfig,
    }
    const next = await showroomApi.saveGarageItem(entry)
    setGarageItems(next)
    return next
  }, [])

  const removeFromGarage = useCallback(async (entryId) => {
    const next = await showroomApi.removeGarageItem(entryId)
    setGarageItems(next)
    return next
  }, [])

  const isSavedInGarage = useCallback(
    (modelId) => garageItems.some((item) => item.modelId === modelId || item.entryId === modelId),
    [garageItems]
  )

  const toggleGarageModel = useCallback(
    async (model) => {
      if (isSavedInGarage(model.id)) {
        return removeFromGarage(model.id)
      }
      return saveToGarage(model)
    },
    [isSavedInGarage, removeFromGarage, saveToGarage]
  )

  const openBooking = useCallback((options = {}) => {
    setBookingModal({
      open: true,
      modelName: options.modelName || 'Mercedes-Benz CLA Sedan EV',
      type: options.type || 'Test Drive',
      dealerName: options.dealerName || '',
    })
  }, [])

  const closeBooking = useCallback(() => {
    setBookingModal((prev) => ({ ...prev, open: false }))
  }, [])

  const submitBooking = useCallback(async (payload) => {
    const { record, bookings: nextBookings } = await showroomApi.submitBooking(payload)
    setBookings(nextBookings)
    return record
  }, [])

  const login = useCallback(async (profile) => {
    const session = await showroomApi.loginCustomer({
      ...profile,
      accountType: profile.accountType || accountMode,
    })
    setUser(session)
    if (session.accountType) setAccountMode(session.accountType)
    return session
  }, [accountMode])

  const logout = useCallback(async () => {
    await showroomApi.logoutCustomer()
    setUser(null)
  }, [])

  return (
    <GarageContext.Provider
      value={{
        garageItems,
        bookings,
        user,
        accountMode,
        setAccountMode,
        saveToGarage,
        removeFromGarage,
        isSavedInGarage,
        toggleGarageModel,
        isSearchOpen,
        setIsSearchOpen,
        isGarageOpen,
        setIsGarageOpen,
        isDealerOpen,
        setIsDealerOpen,
        isAuthOpen,
        setIsAuthOpen,
        bookingModal,
        openBooking,
        closeBooking,
        submitBooking,
        login,
        logout,
      }}
    >
      {children}
    </GarageContext.Provider>
  )
}

export function useGarage() {
  const ctx = useContext(GarageContext)
  if (!ctx) {
    throw new Error('useGarage must be used within a GarageProvider')
  }
  return ctx
}
