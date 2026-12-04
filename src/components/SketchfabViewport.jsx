import React, { useEffect, useRef, useState } from 'react'
import { Box, Camera, RotateCcw } from 'lucide-react'
import { cn } from '@/lib/utils'

export function hexToNormalizedRgb(hex) {
  const cleanHex = (hex || '#FFFFFF').replace('#', '').slice(0, 6).padEnd(6, '0')
  const r = parseInt(cleanHex.slice(0, 2), 16) / 255
  const g = parseInt(cleanHex.slice(2, 4), 16) / 255
  const b = parseInt(cleanHex.slice(4, 6), 16) / 255
  return [r, g, b]
}

const CAMERA_PRESETS = [
  { id: 'hero', label: '3/4 Hero', pos: [4.2, -4.2, 1.9], target: [0, 0, 0.5] },
  { id: 'front', label: 'Front', pos: [0, -5.6, 1.3], target: [0, 0, 0.5] },
  { id: 'side', label: 'Profile', pos: [6.0, 0, 1.2], target: [0, 0, 0.5] },
  { id: 'rear', label: 'Rear', pos: [0, 5.6, 1.4], target: [0, 0, 0.5] },
]

export default function SketchfabViewport({
  modelId,
  title = 'Interactive 3D Vehicle',
  exteriorHex,
  interiorHex,
  preserveOriginalExterior = false,
  fallbackImage = '/images/eqe.png',
  showCameraPresets = true,
  className,
}) {
  const iframeRef = useRef(null)
  const apiRef = useRef(null)
  const originalColorsRef = useRef(new Map())
  const [viewerReady, setViewerReady] = useState(false)
  const [viewerError, setViewerError] = useState(false)
  const [activePreset, setActivePreset] = useState('hero')

  useEffect(() => {
    setViewerReady(false)
    setViewerError(false)
    apiRef.current = null
    originalColorsRef.current = new Map()

    const iframe = iframeRef.current
    if (!iframe || typeof window === 'undefined' || typeof window.Sketchfab !== 'function') {
      setViewerError(true)
      return
    }

    let cancelled = false
    const client = new window.Sketchfab('1.12.1', iframe)

    try {
      client.init(modelId, {
        success: (api) => {
          if (cancelled) return
          api.start()
          api.addEventListener('viewerready', () => {
            if (cancelled) return
            apiRef.current = api
            // Cache original material colors so factory/default finishes can be restored cleanly
            api.getMaterialList((err, materials) => {
              if (!err && Array.isArray(materials)) {
                materials.forEach((mat) => {
                  originalColorsRef.current.set(mat.id || mat.name, {
                    albedo: mat.channels?.AlbedoPBR?.color ? [...mat.channels.AlbedoPBR.color] : null,
                    diffuse: mat.channels?.DiffuseColor?.color ? [...mat.channels.DiffuseColor.color] : null,
                  })
                })
              }
              setViewerReady(true)
            })
          })
        },
        error: () => {
          if (!cancelled) setViewerError(true)
        },
      })
    } catch {
      setViewerError(true)
    }

    return () => {
      cancelled = true
    }
  }, [modelId])

  useEffect(() => {
    const api = apiRef.current
    if (!api || !viewerReady) return

    const paintRgb = exteriorHex ? hexToNormalizedRgb(exteriorHex) : null
    const interiorRgb = interiorHex ? hexToNormalizedRgb(interiorHex) : null

    api.getMaterialList((err, materials) => {
      if (err || !Array.isArray(materials)) return

      materials.forEach((mat) => {
        const name = (mat.name || '').toLowerCase()
        const key = mat.id || mat.name
        const original = originalColorsRef.current.get(key)

        const isExterior =
          name.includes('paint') ||
          name.includes('body') ||
          name.includes('car_paint') ||
          name.includes('exterior')

        if (isExterior) {
          if (preserveOriginalExterior && original) {
            if (mat.channels?.AlbedoPBR && original.albedo) mat.channels.AlbedoPBR.color = original.albedo
            if (mat.channels?.DiffuseColor && original.diffuse) mat.channels.DiffuseColor.color = original.diffuse
            api.setMaterial(mat)
          } else if (paintRgb) {
            if (mat.channels?.AlbedoPBR) mat.channels.AlbedoPBR.color = paintRgb
            if (mat.channels?.DiffuseColor) mat.channels.DiffuseColor.color = paintRgb
            api.setMaterial(mat)
          }
        }

        const isInterior =
          name.includes('seat') ||
          name.includes('leather') ||
          name.includes('upholstery') ||
          name.includes('interior') ||
          name.includes('cabin') ||
          name.includes('fabric') ||
          name.includes('chair')

        if (isInterior && interiorRgb) {
          if (mat.channels?.AlbedoPBR) mat.channels.AlbedoPBR.color = interiorRgb
          if (mat.channels?.DiffuseColor) mat.channels.DiffuseColor.color = interiorRgb
          api.setMaterial(mat)
        }
      })
    })
  }, [viewerReady, exteriorHex, interiorHex, preserveOriginalExterior])

  const handleCameraPreset = (preset) => {
    setActivePreset(preset.id)
    const api = apiRef.current
    if (api && typeof api.setCameraLookAt === 'function') {
      api.setCameraLookAt(preset.pos, preset.target, 1.2)
    }
  }

  return (
    <div className={cn('space-y-4', className)}>
      <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-zinc-100 dark:bg-zinc-950 shadow-2xl group">
        {viewerError ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-900 dark:to-black">
            <img
              src={fallbackImage}
              alt={title}
              className="max-h-60 object-contain mb-6 drop-shadow-2xl"
            />
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 dark:bg-white/10 text-[10px] font-michroma uppercase tracking-widest text-zinc-600 dark:text-white/60 mb-2">
              <Box size={12} />
              <span>3D Preview Unavailable Offline</span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-white/40 max-w-md">
              Interactive WebGL stream could not be reached. Selected exterior & interior swatches remain saved with your configuration.
            </p>
          </div>
        ) : (
          <iframe
            ref={iframeRef}
            title={title}
            className="w-full h-full"
            frameBorder="0"
            allowFullScreen
            allow="autoplay; fullscreen; xr-spatial-tracking"
            src={`https://sketchfab.com/models/${modelId}/embed?autostart=1&ui_controls=0&ui_infos=0&ui_inspector=0&ui_watermark=0&ui_hint=0&ui_ar=0&transparent=1`}
          />
        )}

        {!viewerError && !viewerReady && (
          <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-michroma uppercase tracking-widest text-white/80 pointer-events-none">
            Initializing 3D Studio...
          </div>
        )}
      </div>

      {showCameraPresets && !viewerError && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="text-[10px] font-michroma uppercase tracking-widest text-zinc-500 dark:text-white/40 mr-2 flex items-center gap-1.5">
            <Camera size={12} />
            Camera
          </span>
          {CAMERA_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleCameraPreset(preset)}
              disabled={!viewerReady}
              className={cn(
                'px-3.5 py-1.5 rounded-full text-[10px] font-michroma uppercase tracking-wider border transition-all disabled:opacity-40',
                activePreset === preset.id
                  ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-black dark:border-white'
                  : 'bg-white dark:bg-zinc-900/60 text-zinc-700 dark:text-white/70 border-black/10 dark:border-white/10 hover:border-black/30 dark:hover:border-white/30'
              )}
            >
              {preset.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleCameraPreset(CAMERA_PRESETS[0])}
            disabled={!viewerReady}
            aria-label="Reset camera"
            className="p-1.5 rounded-full border border-black/10 dark:border-white/10 text-zinc-600 dark:text-white/60 hover:text-black dark:hover:text-white disabled:opacity-40"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      )}
    </div>
  )
}
