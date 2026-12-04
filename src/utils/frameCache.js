export const FRAME_COUNT = 300

export const getFrameSrc = (index) =>
  `/car_scroll_frames/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`

// Module-level cache persists across client-side route transitions
const frameStore = new Array(FRAME_COUNT).fill(null)
let isFullLoadStarted = false
let isReadyUnlocked = false
let listeners = new Set()

const KEYFRAME_STRIDE = 10

export function getKeyframeIndices(total = FRAME_COUNT, stride = KEYFRAME_STRIDE) {
  const keys = []
  for (let i = 1; i <= total; i += stride) {
    keys.push(i)
  }
  if (keys[keys.length - 1] !== total) {
    keys.push(total)
  }
  return keys
}

export function getNearestLoadedIndex(targetIndex, store = frameStore) {
  const clamped = Math.max(0, Math.min(Math.round(targetIndex), store.length - 1))
  const exact = store[clamped]
  if (exact && exact.complete && exact.naturalWidth > 0) {
    return clamped
  }

  for (let offset = 1; offset < store.length; offset++) {
    const right = clamped + offset
    if (right < store.length) {
      const imgRight = store[right]
      if (imgRight && imgRight.complete && imgRight.naturalWidth > 0) {
        return right
      }
    }
    const left = clamped - offset
    if (left >= 0) {
      const imgLeft = store[left]
      if (imgLeft && imgLeft.complete && imgLeft.naturalWidth > 0) {
        return left
      }
    }
  }
  return -1
}

export function getFrameImage(index) {
  const resolvedIndex = getNearestLoadedIndex(index, frameStore)
  return resolvedIndex >= 0 ? frameStore[resolvedIndex] : null
}

function notifyProgress(loadedKeyframes, totalKeyframes, loadedAll) {
  const progress = Math.min(100, Math.round((loadedKeyframes / totalKeyframes) * 100))
  const ready = loadedKeyframes >= totalKeyframes
  if (ready) isReadyUnlocked = true

  listeners.forEach((cb) => {
    cb({
      progress,
      ready,
      loadedAll,
      totalLoaded: frameStore.filter((img) => img && img.complete).length,
    })
  })
}

function loadSingleFrame(oneBasedIndex) {
  const zeroIndex = oneBasedIndex - 1
  if (frameStore[zeroIndex]?.complete) {
    return Promise.resolve(frameStore[zeroIndex])
  }

  return new Promise((resolve) => {
    const img = new Image()
    const done = () => {
      frameStore[zeroIndex] = img
      resolve(img)
    }
    img.onload = done
    img.onerror = done
    img.src = getFrameSrc(oneBasedIndex)
  })
}

export function subscribeFrameLoader(listener) {
  listeners.add(listener)

  const keyIndices = getKeyframeIndices()
  const loadedKeys = keyIndices.filter((i) => frameStore[i - 1]?.complete).length
  const loadedTotal = frameStore.filter((img) => img?.complete).length

  if (isReadyUnlocked || loadedKeys >= keyIndices.length) {
    isReadyUnlocked = true
    listener({
      progress: 100,
      ready: true,
      loadedAll: loadedTotal >= FRAME_COUNT,
      totalLoaded: loadedTotal,
    })
  } else if (!isFullLoadStarted) {
    isFullLoadStarted = true
    let keysCompleted = 0

    // Stage 1: Load keyframes to unlock interactive scrolling fast
    Promise.all(
      keyIndices.map((idx) =>
        loadSingleFrame(idx).then(() => {
          keysCompleted++
          notifyProgress(keysCompleted, keyIndices.length, false)
        })
      )
    ).then(async () => {
      // Stage 2: Stream remaining frames in the background in gentle batches
      const keySet = new Set(keyIndices)
      const remaining = []
      for (let i = 1; i <= FRAME_COUNT; i++) {
        if (!keySet.has(i)) remaining.push(i)
      }

      const batchSize = 12
      for (let i = 0; i < remaining.length; i += batchSize) {
        const batch = remaining.slice(i, i + batchSize)
        await Promise.all(batch.map((idx) => loadSingleFrame(idx)))
      }
      notifyProgress(keyIndices.length, keyIndices.length, true)
    })
  }

  return () => {
    listeners.delete(listener)
  }
}
