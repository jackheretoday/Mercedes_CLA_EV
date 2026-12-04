import { VEHICLE_MODELS } from '../data/models.js'
import { DEALER_LOCATIONS } from '../data/dealers.js'

const STORAGE_KEYS = {
  GARAGE: 'mb_garage_items_v1',
  BOOKINGS: 'mb_bookings_v1',
  USER: 'mb_customer_session_v1',
  NEWSLETTER: 'mb_newsletter_v1',
}

function getStorage() {
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage
  }
  return null
}

function readJson(key, fallback) {
  const storage = getStorage()
  if (!storage) return fallback
  try {
    const raw = storage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function writeJson(key, value) {
  const storage = getStorage()
  if (!storage) return
  try {
    storage.setItem(key, JSON.stringify(value))
  } catch (err) {
    console.warn(`Unable to persist ${key}`, err)
  }
}

/**
 * Service abstraction layer prepared for future REST / Cloudflare Worker API integration.
 * Replace local implementations with `fetch(`${API_BASE}/...`)` calls when a backend is wired.
 */
export const showroomApi = {
  async fetchModels() {
    return VEHICLE_MODELS
  },

  async fetchModelBySlug(slug) {
    return VEHICLE_MODELS.find((m) => m.slug === slug || m.id === slug) || null
  },

  async fetchDealers() {
    return DEALER_LOCATIONS
  },

  async getGarageItems() {
    return readJson(STORAGE_KEYS.GARAGE, [])
  },

  async saveGarageItem(entry) {
    const current = readJson(STORAGE_KEYS.GARAGE, [])
    const existingIndex = current.findIndex((i) => i.entryId === entry.entryId)
    const next =
      existingIndex >= 0
        ? current.map((item, idx) => (idx === existingIndex ? entry : item))
        : [{ ...entry, savedAt: new Date().toISOString() }, ...current]
    writeJson(STORAGE_KEYS.GARAGE, next)
    return next
  },

  async removeGarageItem(entryId) {
    const current = readJson(STORAGE_KEYS.GARAGE, [])
    const next = current.filter((i) => i.entryId !== entryId)
    writeJson(STORAGE_KEYS.GARAGE, next)
    return next
  },

  async getBookings() {
    return readJson(STORAGE_KEYS.BOOKINGS, [])
  },

  async submitBooking(payload) {
    const record = {
      id: `MB-${Date.now().toString(36).toUpperCase()}`,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
      ...payload,
    }
    const current = readJson(STORAGE_KEYS.BOOKINGS, [])
    const next = [record, ...current]
    writeJson(STORAGE_KEYS.BOOKINGS, next)
    return { record, bookings: next }
  },

  async getSessionUser() {
    return readJson(STORAGE_KEYS.USER, null)
  },

  async loginCustomer(profile) {
    const session = {
      name: profile.name?.trim() || 'Mercedes me Member',
      email: profile.email?.trim() || 'member@mercedes.example',
      accountType: profile.accountType || 'Private customer',
      signedInAt: new Date().toISOString(),
    }
    writeJson(STORAGE_KEYS.USER, session)
    return session
  },

  async logoutCustomer() {
    const storage = getStorage()
    if (storage) {
      storage.removeItem(STORAGE_KEYS.USER)
    }
    return null
  },

  async subscribeNewsletter(email) {
    const current = readJson(STORAGE_KEYS.NEWSLETTER, [])
    if (!current.includes(email)) {
      writeJson(STORAGE_KEYS.NEWSLETTER, [...current, email])
    }
    return { subscribed: true, email }
  },
}
