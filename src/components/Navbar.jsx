import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  Heart,
  MapPin,
  User,
  X,
  ChevronRight,
  Sun,
  Moon,
  Menu,
  Globe,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { useTheme } from '@/context/ThemeContext'
import { useCurrency } from '@/context/CurrencyContext'
import { useGarage } from '@/context/GarageContext'
import { MENU_DATA } from '@/data/navigation'

const Navbar = () => {
  const [activeMenu, setActiveMenu] = useState(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState('Models')
  const navigate = useNavigate()
  const { toggleTheme, isDark } = useTheme()
  const { currency, currencyMeta, cycleCurrency } = useCurrency()
  const {
    garageItems,
    user,
    accountMode,
    setIsSearchOpen,
    setIsGarageOpen,
    setIsDealerOpen,
    setIsAuthOpen,
  } = useGarage()

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveMenu(null)
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="fixed top-0 left-0 w-full z-[60] flex items-center h-24 px-4 sm:px-6 lg:px-10 bg-white dark:bg-black/95 backdrop-blur-md shadow-sm dark:shadow-none border-b border-zinc-200/80 dark:border-white/10 transition-colors duration-500"
      >
        {/* Left: Mobile Menu Button + Desktop Navigation Links */}
        <div className="flex-1 flex items-center gap-4">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2 rounded-lg text-zinc-800 dark:text-white hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors"
          >
            <Menu size={22} />
          </button>

          <div className="hidden lg:flex items-center gap-7 xl:gap-10">
            {Object.keys(MENU_DATA).map((item) => (
              <button
                key={item}
                type="button"
                aria-expanded={activeMenu === item}
                onMouseEnter={() => setActiveMenu(item)}
                onClick={() => setActiveMenu(item)}
                className="text-sm xl:text-base font-medium tracking-wider text-zinc-800 hover:text-black dark:text-white/70 dark:hover:text-white transition-colors flex items-center gap-1 group h-full"
              >
                {item}
                <motion.div
                  animate={{ rotate: activeMenu === item ? 180 : 0 }}
                  className="opacity-40 group-hover:opacity-100"
                >
                  <ChevronRight size={14} className="rotate-90" />
                </motion.div>
              </button>
            ))}
          </div>
        </div>

        {/* Center: Logo */}
        <div className="flex items-center justify-center shrink-0">
          <Link to="/" className="group relative" aria-label="Mercedes-Benz Home">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
            >
              <img
                src="/other_images/logo-140years.webp"
                alt="Mercedes-Benz 140 Years"
                className="h-16 sm:h-20 lg:h-24 w-auto object-contain transition-all duration-700 group-hover:scale-105 filter invert dark:invert-0"
              />
            </motion.div>
          </Link>
        </div>

        {/* Right: Utilities, Currency, Theme Toggle & Login */}
        <div className="flex-1 flex items-center justify-end gap-3 sm:gap-5 lg:gap-6">
          <button
            type="button"
            onClick={() => setIsAuthOpen(true)}
            className="hidden 2xl:flex items-center gap-1 cursor-pointer group"
          >
            <span className="text-sm font-medium text-zinc-600 hover:text-black dark:text-white/70 dark:hover:text-white transition-colors">
              {accountMode === 'Business & Fleet' ? 'Fleet / Business' : 'Provider/...'}
            </span>
          </button>

          <div className="flex items-center gap-3 sm:gap-4 lg:gap-5 lg:border-l border-zinc-200 dark:border-white/10 lg:pl-6">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search (Ctrl+K)"
              title="Search (Ctrl+K)"
              className="text-zinc-700 hover:text-black dark:text-white/70 dark:hover:text-white transition-colors"
            >
              <Search size={20} strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={() => setIsGarageOpen(true)}
              aria-label="Saved Garage"
              title="Saved Garage"
              className="relative text-zinc-700 hover:text-black dark:text-white/70 dark:hover:text-white transition-colors"
            >
              <Heart size={20} strokeWidth={1.5} />
              {garageItems.length > 0 && (
                <span className="absolute -top-2 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-amber-500 text-black text-[9px] font-bold flex items-center justify-center">
                  {garageItems.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsDealerOpen(true)}
              aria-label="Dealers & Charging Hubs"
              title="Dealers & Charging Hubs"
              className="text-zinc-700 hover:text-black dark:text-white/70 dark:hover:text-white transition-colors hidden sm:block"
            >
              <MapPin size={20} strokeWidth={1.5} />
            </button>
          </div>

          {/* Currency Toggle */}
          <div className="hidden md:flex items-center border-l border-zinc-200 dark:border-white/10 pl-4 lg:pl-5">
            <button
              type="button"
              onClick={cycleCurrency}
              aria-label={`Switch currency (current ${currency})`}
              title="Switch display currency (INR / USD / EUR)"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-zinc-200 dark:border-white/15 bg-zinc-100 hover:bg-zinc-200/80 dark:bg-white/10 dark:hover:bg-white/20 text-zinc-800 dark:text-white transition-colors text-[10px] font-michroma tracking-wider"
            >
              <Globe size={13} className="opacity-70" />
              <span>{currencyMeta.symbol} {currency}</span>
            </button>
          </div>

          {/* Theme Change Button */}
          <div className="flex items-center border-l border-zinc-200 dark:border-white/10 pl-3 sm:pl-5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              title={`Switch to ${isDark ? 'Light' : 'Dark'} Mode`}
              className="relative flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-full border border-zinc-200 dark:border-white/15 bg-zinc-100 hover:bg-zinc-200/80 dark:bg-white/10 dark:hover:bg-white/20 text-zinc-800 dark:text-amber-300 transition-all duration-300 group shadow-sm"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isDark ? (
                  <motion.div
                    key="moon"
                    initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-1.5"
                  >
                    <Moon size={16} strokeWidth={2} className="text-amber-300" />
                    <span className="text-[10px] font-michroma uppercase tracking-widest text-zinc-300 hidden xl:inline">
                      Dark
                    </span>
                  </motion.div>
                ) : (
                  <motion.div
                    key="sun"
                    initial={{ rotate: 90, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -90, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-1.5"
                  >
                    <Sun size={16} strokeWidth={2} className="text-amber-500" />
                    <span className="text-[10px] font-michroma uppercase tracking-widest text-zinc-700 hidden xl:inline">
                      Light
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>

          {/* User / Login */}
          <button
            type="button"
            onClick={() => setIsAuthOpen(true)}
            className="flex items-center gap-3 border-l border-zinc-200 dark:border-white/10 pl-3 sm:pl-5 cursor-pointer group text-left"
          >
            <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-zinc-100 dark:bg-white/10 flex items-center justify-center group-hover:bg-zinc-200/80 dark:group-hover:bg-white/20 transition-colors">
              <User size={18} strokeWidth={1.5} className="text-zinc-800 dark:text-white" />
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-[10px] text-zinc-500 dark:text-white/40 uppercase tracking-tighter leading-none mb-1">
                {accountMode}
              </span>
              <span className="text-xs lg:text-sm font-bold text-zinc-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-white/80 transition-colors max-w-[110px] truncate">
                {user ? user.name : 'Login'}
              </span>
            </div>
          </button>
        </div>
      </motion.nav>

      {/* Desktop Category Drawer */}
      <AnimatePresence>
        {activeMenu && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveMenu(null)}
              className="fixed inset-0 bg-black/60 z-[70] backdrop-blur-sm"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${activeMenu} menu`}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 h-screen w-full max-w-xl bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white z-[80] shadow-2xl p-10 lg:p-16 flex flex-col overflow-y-auto border-l border-black/10 dark:border-white/10 transition-colors duration-500"
            >
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setActiveMenu(null)}
                className="absolute top-8 right-8 text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                <X size={28} strokeWidth={1.5} />
              </button>

              <h2 className="font-serif text-5xl lg:text-6xl text-zinc-900 dark:text-white mb-10 tracking-tight">
                {activeMenu}
              </h2>

              <div className="flex flex-col gap-4">
                {MENU_DATA[activeMenu].map((item, idx) => {
                  if (item.divider) {
                    return <div key={idx} className="h-[1px] bg-black/10 dark:bg-white/10 my-2" />
                  }

                  return (
                    <Link
                      key={idx}
                      to={item.path}
                      onClick={() => setActiveMenu(null)}
                      className={cn(
                        'transition-all duration-300 hover:translate-x-2 flex items-center justify-between group',
                        item.type === 'primary'
                          ? 'text-xl font-bold text-zinc-900 dark:text-white'
                          : 'text-lg text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white'
                      )}
                    >
                      <span>{item.title}</span>
                      <ChevronRight
                        size={16}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </Link>
                  )
                })}
              </div>

              <div className="mt-auto pt-12">
                <button
                  type="button"
                  onClick={() => {
                    setActiveMenu(null)
                    navigate('/configurator')
                  }}
                  className="w-full py-5 px-8 bg-zinc-900 text-white dark:bg-white dark:text-black font-michroma text-xs font-bold uppercase tracking-wider flex items-center justify-between group rounded-xl shadow-lg"
                >
                  <span>Experience & Configure</span>
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ChevronRight size={18} />
                  </motion.div>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 z-[70] backdrop-blur-sm lg:hidden"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 left-0 h-screen w-full max-w-sm bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white z-[80] shadow-2xl p-6 flex flex-col overflow-y-auto border-r border-black/10 dark:border-white/10 lg:hidden"
            >
              <div className="flex items-center justify-between pb-6 border-b border-black/10 dark:border-white/10">
                <span className="font-michroma text-xs uppercase tracking-[0.3em]">Mercedes-Benz</span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close mobile menu"
                  className="p-2 text-zinc-500 hover:text-black dark:hover:text-white"
                >
                  <X size={22} />
                </button>
              </div>

              <div className="py-6 space-y-4 flex-1">
                {Object.entries(MENU_DATA).map(([section, items]) => {
                  const isOpen = mobileExpanded === section
                  return (
                    <div key={section} className="border-b border-black/5 dark:border-white/5 pb-3">
                      <button
                        type="button"
                        onClick={() => setMobileExpanded(isOpen ? null : section)}
                        className="w-full flex items-center justify-between py-2 font-michroma text-sm uppercase tracking-wider"
                      >
                        <span>{section}</span>
                        <ChevronRight
                          size={16}
                          className={cn('transition-transform', isOpen && 'rotate-90')}
                        />
                      </button>
                      {isOpen && (
                        <div className="pl-3 pt-2 space-y-2.5 flex flex-col">
                          {items
                            .filter((i) => !i.divider)
                            .map((item, idx) => (
                              <Link
                                key={idx}
                                to={item.path}
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-sm text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white py-1"
                              >
                                {item.title}
                              </Link>
                            ))}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>

              <div className="pt-4 border-t border-black/10 dark:border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={cycleCurrency}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 text-xs font-michroma"
                  >
                    <Globe size={14} />
                    <span>Currency: {currencyMeta.label}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false)
                      setIsDealerOpen(true)
                    }}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 text-xs font-michroma"
                  >
                    <MapPin size={14} />
                    <span>Dealers</span>
                  </button>
                </div>

                <Link
                  to="/configurator"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3.5 bg-zinc-900 text-white dark:bg-white dark:text-black font-michroma text-xs font-bold uppercase tracking-wider rounded-xl flex items-center justify-center"
                >
                  Open 3D Configurator
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
