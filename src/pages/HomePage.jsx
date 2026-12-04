import * as React from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useMotionValueEvent, useSpring, AnimatePresence } from 'framer-motion'
import { ArrowRight, Bookmark, Check, SlidersHorizontal, Zap } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import SketchfabViewport from '@/components/SketchfabViewport'
import { EXT_PAINT_OPTIONS, VEHICLE_MODELS } from '@/data/models'
import { useGarage } from '@/context/GarageContext'
import { useCurrency } from '@/context/CurrencyContext'
import { FRAME_COUNT, getFrameImage, subscribeFrameLoader } from '@/utils/frameCache'
import { usePageTitle } from '@/utils/usePageTitle'
import { cn } from '@/lib/utils'

export default function HomePage() {
  usePageTitle('The Electric Future')

  const [progress, setProgress] = React.useState(0)
  const [isLoading, setIsLoading] = React.useState(true)
  const [showSlogan, setShowSlogan] = React.useState(false)
  const canvasRef = React.useRef(null)
  const containerRef = React.useRef(null)
  const currentFrameRef = React.useRef(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 250,
    damping: 35,
    mass: 0.2,
    restDelta: 0.0005,
  })

  const opacity1 = useTransform(smoothProgress, [0, 0.12, 0.24], [1, 1, 0])
  const opacity2 = useTransform(smoothProgress, [0.24, 0.36, 0.48, 0.58], [0, 1, 1, 0])
  const canvasOpacity = useTransform(smoothProgress, [0.92, 0.98], [1, 0])

  const renderFrame = React.useCallback((index) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const clampedIndex = Math.max(0, Math.min(Math.round(index), FRAME_COUNT - 1))
    currentFrameRef.current = clampedIndex
    const img = getFrameImage(clampedIndex)

    if (img && img.complete && img.naturalWidth > 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight)
      const x = (canvas.width - img.naturalWidth * scale) / 2
      const y = (canvas.height - img.naturalHeight * scale) / 2
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(img, x, y, img.naturalWidth * scale, img.naturalHeight * scale)
    }
  }, [])

  const resizeCanvas = React.useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = window.innerWidth * dpr
    canvas.height = window.innerHeight * dpr
    canvas.style.width = `${window.innerWidth}px`
    canvas.style.height = `${window.innerHeight}px`
    renderFrame(currentFrameRef.current)
  }, [renderFrame])

  // Progressive keyframe-first preloading backed by persistent module cache
  React.useEffect(() => {
    const unsubscribe = subscribeFrameLoader(({ progress: pct, ready }) => {
      setProgress(pct)
      if (ready) {
        setIsLoading(false)
        renderFrame(currentFrameRef.current)
      }
    })
    return unsubscribe
  }, [renderFrame])

  React.useEffect(() => {
    if (!isLoading) {
      resizeCanvas()
      renderFrame(currentFrameRef.current)
    }
  }, [isLoading, resizeCanvas, renderFrame])

  React.useEffect(() => {
    window.addEventListener('resize', resizeCanvas)
    return () => window.removeEventListener('resize', resizeCanvas)
  }, [resizeCanvas])

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const frame = Math.min(FRAME_COUNT - 1, Math.max(0, Math.floor((latest / 0.95) * FRAME_COUNT)))
    renderFrame(frame)

    if (latest > 0.62 && !showSlogan) {
      setShowSlogan(true)
    } else if (latest < 0.58 && showSlogan) {
      setShowSlogan(false)
    }
  })

  return (
    <div className="relative bg-[#fcfcfd] dark:bg-black text-zinc-900 dark:text-white min-h-screen transition-colors duration-500">
      {isLoading && (
        <div className="fixed inset-0 bg-white dark:bg-black flex items-center justify-center z-[100] transition-colors duration-500">
          <div className="text-center">
            <div className="w-48 h-1 bg-zinc-200 dark:bg-white/10 rounded-full overflow-hidden mb-4">
              <motion.div
                className="h-full bg-zinc-900 dark:bg-white shadow-[0_0_15px_rgba(0,0,0,0.3)] dark:shadow-[0_0_15px_rgba(255,255,255,0.5)]"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 dark:text-white/40 font-michroma">
              Calibrating Light ({progress}%)
            </p>
          </div>
        </div>
      )}

      <div className={cn('relative w-full transition-opacity duration-1000', isLoading ? 'opacity-0' : 'opacity-100')}>
        {/* Main Cinematic Scroll Sequence — Hero remains THE EQE */}
        <section ref={containerRef} className="h-[500vh] relative">
          <div className="sticky top-0 h-screen w-full overflow-hidden z-0 bg-white dark:bg-black transition-colors duration-500">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.03)_0%,transparent_70%)] dark:bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_0%,transparent_70%)] z-0" />

            <motion.canvas
              ref={canvasRef}
              style={{ opacity: canvasOpacity }}
              className="absolute top-0 left-0 w-screen h-screen pointer-events-none z-10"
            />

            <div className="relative z-10 h-full w-full">
              {/* Step 1: Intro */}
              <motion.div
                style={{ opacity: opacity1 }}
                className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-4"
              >
                <div>
                  <h1 className="text-6xl sm:text-8xl font-black tracking-tighter mb-4 text-glow font-michroma text-white">
                    THE EQE
                  </h1>
                  <p className="text-xs sm:text-sm tracking-[0.5em] text-white/70 uppercase">
                    Electric Intelligence. Engineered.
                  </p>
                </div>

                {/* Subtle Scroll Hint */}
                <div className="absolute bottom-12 flex flex-col items-center gap-2 text-white/60">
                  <span className="text-[10px] tracking-[0.4em] uppercase font-michroma">Scroll to Illuminate</span>
                  <div className="w-5 h-8 border border-white/40 rounded-full flex justify-center p-1">
                    <motion.div
                      animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                      className="w-1 h-2 bg-white rounded-full"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Step 2: Innovation */}
              <motion.div
                style={{ opacity: opacity2 }}
                className="absolute inset-0 flex items-center justify-center text-center px-4 pointer-events-none"
              >
                <div>
                  <h2 className="text-4xl sm:text-6xl font-bold tracking-tight mb-4 uppercase font-michroma text-white">
                    Silent Speed
                  </h2>
                  <p className="text-xs sm:text-sm tracking-[0.4em] text-white/70 uppercase">
                    The future of performance is quiet.
                  </p>
                </div>
              </motion.div>

              {/* Step 3: Slogan Reveal */}
              <div className="absolute inset-0 flex items-center justify-center text-center px-4 pointer-events-none">
                <AnimatePresence>
                  {showSlogan && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
                      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, scale: 1.1, filter: 'blur(20px)' }}
                      transition={{ duration: 3, ease: [0.22, 1, 0.36, 1] }}
                      className="relative"
                    >
                      <motion.div
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0.2, 0.4, 0.2],
                        }}
                        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                        className="absolute inset-0 bg-white/30 blur-[180px] rounded-full -z-10"
                      />

                      <h2 className="text-5xl md:text-8xl font-black italic leading-none font-michroma tracking-tight text-white">
                        "LET THERE BE <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 drop-shadow-[0_0_60px_rgba(255,255,255,0.4)]">
                          LIGHT!"
                        </span>
                      </h2>

                      <motion.div
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: '100%', opacity: 1 }}
                        transition={{ delay: 1.5, duration: 2 }}
                        className="h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent mt-12 mb-8"
                      />

                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 2, duration: 2 }}
                        className="max-w-xl mx-auto text-xs tracking-[0.5em] leading-relaxed text-white/60 uppercase"
                      >
                        A revolutionary fusion of digitalization, <br /> electrification, and advanced LED design.
                      </motion.p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* Content Sections */}
        <div className="relative z-20 bg-[#fcfcfd] dark:bg-black text-zinc-900 dark:text-white shadow-[0_-50px_100px_rgba(0,0,0,0.06)] dark:shadow-[0_-50px_100px_rgba(0,0,0,0.9)] transition-colors duration-500">
          {/* Video Section */}
          <section className="min-h-screen flex flex-col items-center justify-center py-32 px-6 lg:px-10">
            <div className="max-w-6xl w-full">
              <div className="mb-16 text-center">
                <h2 className="text-4xl sm:text-5xl font-black tracking-tighter mb-4 uppercase italic text-zinc-900 dark:text-white font-michroma">
                  Experience the Vision
                </h2>
                <div className="w-20 h-1 bg-zinc-900 dark:bg-white mx-auto mb-8" />
              </div>

              <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 shadow-2xl bg-zinc-100 dark:bg-zinc-950 group">
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src="https://www.youtube.com/embed/KXaYogGftLI?autoplay=0&mute=1&loop=1&playlist=KXaYogGftLI"
                  title="Mercedes-Benz EQE"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section className="relative z-20 bg-white dark:bg-black py-32 px-6 lg:px-10 border-t border-black/10 dark:border-white/5 transition-colors duration-500">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                <div>
                  <h2 className="text-4xl font-bold mb-4 tracking-tighter uppercase font-michroma text-zinc-900 dark:text-white">
                    Future Forward
                  </h2>
                  <p className="text-zinc-600 dark:text-white/40 max-w-xl">
                    Every detail of the EQE has been meticulously crafted to define the next generation of luxury electric mobility.
                  </p>
                </div>
                <Link
                  to="/electric"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-black/15 dark:border-white/15 text-xs font-michroma uppercase tracking-widest hover:bg-zinc-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors self-start"
                >
                  <Zap size={14} />
                  <span>Explore EV Tech & Range</span>
                </Link>
              </div>
              <CarouselSpacing />

              {/* 360 Interactive 3D Model & Color Picker */}
              <div className="mt-36">
                <div className="text-center mb-12">
                  <h3 className="text-2xl font-bold uppercase tracking-widest mb-2 font-michroma text-zinc-900 dark:text-white/80">
                    Interactive 3D Showroom
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-white/30 uppercase tracking-[0.4em]">
                    Explore the 2026 CLA Sedan EV
                  </p>
                </div>

                <div className="max-w-6xl mx-auto">
                  <HomeSketchfabShowroom />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

function HomeSketchfabShowroom() {
  const [selectedColor, setSelectedColor] = React.useState(EXT_PAINT_OPTIONS[0])
  const [justSaved, setJustSaved] = React.useState(false)
  const { saveToGarage, openBooking } = useGarage()
  const { formatPrice } = useCurrency()

  const claModel = VEHICLE_MODELS.find((m) => m.id === 'cla-ev') || VEHICLE_MODELS[0]
  const interiorHex =
    selectedColor.name === 'Polar White' || selectedColor.name === 'Cosmic Black'
      ? '#F5F5DC'
      : '#0A0A0A'

  const handleSaveBuild = async () => {
    await saveToGarage(claModel, {
      entryId: `${claModel.id}-${selectedColor.name}`,
      paint: selectedColor.name,
      paintHex: selectedColor.hex,
      totalPriceInr: claModel.priceInr + selectedColor.priceInr,
    })
    setJustSaved(true)
    setTimeout(() => setJustSaved(false), 2000)
  }

  return (
    <>
      <SketchfabViewport
        modelId="52c4a3cc5536425782e13bd8282f9d99"
        title="2026 Mercedes-Benz CLA Sedan EV"
        exteriorHex={selectedColor.hex}
        interiorHex={interiorHex}
        fallbackImage="/images/eqe.png"
      />

      <div className="mt-12 flex flex-col items-center">
        <div className="flex flex-col items-center mb-8">
          <span className="text-[10px] uppercase tracking-[0.5em] text-zinc-500 dark:text-white/30 mb-2">
            Exterior Paint
          </span>
          <span className="text-sm font-michroma text-zinc-900 dark:text-white tracking-widest">
            {selectedColor.name}
          </span>
          <span className="text-xs text-zinc-500 dark:text-white/50 mt-1">
            Estimated from {formatPrice(claModel.priceInr + selectedColor.priceInr)}
          </span>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {EXT_PAINT_OPTIONS.map((color) => (
            <button
              key={color.name}
              type="button"
              onClick={() => setSelectedColor(color)}
              aria-label={`Select ${color.name}`}
              className="group flex flex-col items-center gap-3"
            >
              <div
                className={cn(
                  'w-12 h-12 rounded-full border p-1 transition-all duration-500',
                  selectedColor.name === color.name
                    ? 'border-zinc-900 dark:border-white scale-110 shadow-md'
                    : 'border-black/15 dark:border-white/10 group-hover:border-black/40 dark:group-hover:border-white/40'
                )}
                style={{ boxShadow: selectedColor.name === color.name ? `0 0 20px ${color.hex}44` : 'none' }}
              >
                <div className="w-full h-full rounded-full shadow-inner" style={{ backgroundColor: color.hex }} />
              </div>
            </button>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/configurator?model=cla-ev"
            className="inline-flex items-center gap-2 px-7 py-4 bg-zinc-900 text-white dark:bg-white dark:text-black font-michroma text-xs font-bold uppercase tracking-wider rounded-xl hover:opacity-90 transition-opacity shadow-lg"
          >
            <SlidersHorizontal size={15} />
            <span>Open Full Configurator</span>
            <ArrowRight size={15} />
          </Link>

          <button
            type="button"
            onClick={handleSaveBuild}
            className="inline-flex items-center gap-2 px-6 py-4 border border-black/15 dark:border-white/15 rounded-xl font-michroma text-xs uppercase tracking-wider hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            {justSaved ? <Check size={15} className="text-emerald-500" /> : <Bookmark size={15} />}
            <span>{justSaved ? 'Saved to Garage' : 'Save Build'}</span>
          </button>

          <button
            type="button"
            onClick={() => openBooking({ modelName: `2026 CLA Sedan EV (${selectedColor.name})`, type: 'Test Drive' })}
            className="inline-flex items-center gap-2 px-6 py-4 border border-black/15 dark:border-white/15 rounded-xl font-michroma text-xs uppercase tracking-wider hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            <span>Book Test Drive</span>
          </button>
        </div>
      </div>
    </>
  )
}

function CarouselSpacing() {
  const features = [
    { title: 'Aerodynamics', desc: '0.22 Cd drag coefficient for maximum efficiency.' },
    { title: 'Battery Tech', desc: '90 kWh usable energy with 300+ miles range.' },
    { title: 'MBUX Hyperscreen', desc: 'Zero-layer interface across 56 inches of glass.' },
    { title: 'Sustainable', desc: 'Recycled materials in every corner of the interior.' },
    { title: 'Intelligent Drive', desc: 'Level 3 autonomous ready for the long road ahead.' },
  ]

  return (
    <Carousel className="w-full max-w-full">
      <CarouselContent className="-ml-4">
        {features.map((feature, index) => (
          <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
            <div className="p-1">
              <Card className="border border-black/10 dark:border-none bg-white dark:bg-zinc-900/50 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors cursor-pointer group shadow-sm dark:shadow-none">
                <CardContent className="flex flex-col items-start justify-end p-10 h-80">
                  <span className="text-4xl font-black text-black/15 dark:text-white/5 mb-6 group-hover:text-black/25 dark:group-hover:text-white/10 transition-colors font-michroma">
                    {index + 1}
                  </span>
                  <h3 className="text-xl font-bold mb-2 uppercase tracking-tight text-zinc-900 dark:text-white font-michroma">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-white/40 leading-relaxed">{feature.desc}</p>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="flex justify-end gap-2 mt-8">
        <CarouselPrevious className="static translate-y-0 border-black/15 dark:border-white/10 text-zinc-800 dark:text-white hover:bg-black/5 dark:hover:bg-white/10" />
        <CarouselNext className="static translate-y-0 border-black/15 dark:border-white/10 text-zinc-800 dark:text-white hover:bg-black/5 dark:hover:bg-white/10" />
      </div>
    </Carousel>
  )
}
