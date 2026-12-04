import test from 'node:test'
import assert from 'node:assert/strict'

import { convertFromInr, formatPrice, calculateMonthlyEmi } from '../src/utils/currency.js'
import {
  calculateRealWorldRange,
  calculateChargingStats,
  calculateFiveYearSavingsInr,
} from '../src/utils/evMetrics.js'
import { getKeyframeIndices, getNearestLoadedIndex } from '../src/utils/frameCache.js'
import { VEHICLE_MODELS } from '../src/data/models.js'
import { MENU_DATA } from '../src/data/navigation.js'
import { showroomApi } from '../src/services/showroomApi.js'

test('currency conversion & formatting handles INR, USD, EUR, and null prices', () => {
  assert.equal(formatPrice(7590000, 'INR'), '₹ 75,90,000')
  assert.equal(convertFromInr(1000000, 'USD'), 11800)
  assert.match(formatPrice(1000000, 'USD'), /\$11,800/)
  assert.match(formatPrice(1000000, 'EUR'), /11\.000/)
  assert.equal(formatPrice(null, 'USD'), 'Price Upon Application')
  assert.equal(calculateMonthlyEmi(0, 8.5, 60), 0)
  assert.equal(calculateMonthlyEmi(120000, 0, 12), 10000)
  assert.ok(calculateMonthlyEmi(1000000, 8.5, 60) > 20000)
})

test('evMetrics calculates realistic range, charging speed, and 5-year savings', () => {
  const optimalRange = calculateRealWorldRange({
    wltpKm: 792,
    speedKmh: 90,
    ambientTempC: 22,
    wheelSize: 18,
    hvacMode: 'off',
  })
  assert.equal(optimalRange, 792)

  const coldFastRange = calculateRealWorldRange({
    wltpKm: 792,
    speedKmh: 130,
    ambientTempC: 0,
    wheelSize: 20,
    hvacMode: 'comfort',
  })
  assert.ok(coldFastRange < optimalRange)
  assert.ok(coldFastRange >= 120)

  const charge = calculateChargingStats({
    batteryKwh: 85,
    peakChargeKw: 320,
    realWorldRangeKm: 720,
  })
  assert.ok(charge.minutes10To80 > 10 && charge.minutes10To80 < 30)
  assert.ok(charge.kmIn10Min > 250)

  const savings = calculateFiveYearSavingsInr({ annualKm: 15000 })
  assert.ok(savings.savingsInr > 400000)
  assert.ok(savings.iceCostInr > savings.evCostInr)
})

test('frameCache generates balanced keyframe stride and resolves nearest loaded frame', () => {
  const keys = getKeyframeIndices(300, 10)
  assert.equal(keys[0], 1)
  assert.equal(keys[keys.length - 1], 300)
  assert.ok(keys.includes(11))

  const mockStore = [
    { complete: true, naturalWidth: 1920 },
    null,
    null,
    { complete: true, naturalWidth: 1920 },
  ]
  assert.equal(getNearestLoadedIndex(0, mockStore), 0)
  assert.equal(getNearestLoadedIndex(2, mockStore), 3)
  assert.equal(getNearestLoadedIndex(1, mockStore), 0)
  assert.equal(getNearestLoadedIndex(0, [null, null]), -1)
})

test('catalog models and navigation links have complete, valid routes', () => {
  const ids = new Set()
  const slugs = new Set()
  for (const model of VEHICLE_MODELS) {
    assert.ok(model.id, 'model id required')
    assert.ok(model.slug, 'model slug required')
    assert.equal(ids.has(model.id), false, `duplicate id ${model.id}`)
    assert.equal(slugs.has(model.slug), false, `duplicate slug ${model.slug}`)
    ids.add(model.id)
    slugs.add(model.slug)
  }

  for (const [group, items] of Object.entries(MENU_DATA)) {
    for (const item of items) {
      if (item.divider) continue
      assert.ok(
        typeof item.path === 'string' && item.path.startsWith('/'),
        `${group} -> ${item.title} must link to a real route`
      )
    }
  }
})

test('showroomApi supports localStorage garage, bookings, and auth session', async () => {
  const backing = new Map()
  globalThis.window = {
    localStorage: {
      getItem: (k) => (backing.has(k) ? backing.get(k) : null),
      setItem: (k, v) => backing.set(k, String(v)),
      removeItem: (k) => backing.delete(k),
    },
  }

  const saved = await showroomApi.saveGarageItem({
    entryId: 'cla-ev',
    modelId: 'cla-ev',
    name: 'CLA Sedan EV',
  })
  assert.equal(saved.length, 1)

  const afterRemove = await showroomApi.removeGarageItem('cla-ev')
  assert.equal(afterRemove.length, 0)

  const { record, bookings } = await showroomApi.submitBooking({
    type: 'Test Drive',
    modelName: 'CLA Sedan EV',
  })
  assert.match(record.id, /^MB-/)
  assert.equal(bookings.length, 1)

  const user = await showroomApi.loginCustomer({
    name: 'Test Driver',
    email: 'driver@example.com',
  })
  assert.equal(user.name, 'Test Driver')

  const cleared = await showroomApi.logoutCustomer()
  assert.equal(cleared, null)

  delete globalThis.window
})
