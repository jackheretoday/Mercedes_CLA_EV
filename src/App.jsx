import * as React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import SearchPalette from './components/SearchPalette'
import GarageDrawer from './components/GarageDrawer'
import DealerLocatorModal from './components/DealerLocatorModal'
import BookingModal from './components/BookingModal'
import AuthModal from './components/AuthModal'
import HomePage from './pages/HomePage'
import { ThemeProvider } from './context/ThemeContext'
import { CurrencyProvider } from './context/CurrencyContext'
import { GarageProvider } from './context/GarageContext'

const SUVPage = React.lazy(() => import('./pages/SUVPage'))
const CabrioletPage = React.lazy(() => import('./pages/CabrioletPage'))
const AMGPage = React.lazy(() => import('./pages/AMGPage'))
const LimousinePage = React.lazy(() => import('./pages/LimousinePage'))
const ModelsPage = React.lazy(() => import('./pages/ModelsPage'))
const ModelDetailPage = React.lazy(() => import('./pages/ModelDetailPage'))
const ConfiguratorPage = React.lazy(() => import('./pages/ConfiguratorPage'))
const ComparePage = React.lazy(() => import('./pages/ComparePage'))
const ElectricPage = React.lazy(() => import('./pages/ElectricPage'))
const FinancingPage = React.lazy(() => import('./pages/FinancingPage'))
const ServicesPage = React.lazy(() => import('./pages/ServicesPage'))
const HeritagePage = React.lazy(() => import('./pages/HeritagePage'))
const NotFoundPage = React.lazy(() => import('./pages/NotFoundPage'))

function PageFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fcfcfd] dark:bg-black text-zinc-500 dark:text-white/40 pt-24">
      <span className="text-[11px] font-michroma uppercase tracking-[0.4em] animate-pulse">
        Loading Showroom...
      </span>
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <CurrencyProvider>
          <GarageProvider>
            <Router>
              <ScrollToTop />
              <div className="relative bg-[#fcfcfd] dark:bg-black text-zinc-900 dark:text-white min-h-screen overflow-x-clip transition-colors duration-500">
                <Navbar />
                <main className="min-h-screen relative">
                  <React.Suspense fallback={<PageFallback />}>
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/models" element={<ModelsPage />} />
                      <Route path="/models/:slug" element={<ModelDetailPage />} />
                      <Route path="/configurator" element={<ConfiguratorPage />} />
                      <Route path="/compare" element={<ComparePage />} />
                      <Route path="/electric" element={<ElectricPage />} />
                      <Route path="/financing" element={<FinancingPage />} />
                      <Route path="/services" element={<ServicesPage />} />
                      <Route path="/heritage" element={<HeritagePage />} />
                      <Route path="/limousine" element={<LimousinePage />} />
                      <Route path="/suv" element={<SUVPage />} />
                      <Route path="/cabriolets" element={<CabrioletPage />} />
                      <Route path="/amg" element={<AMGPage />} />
                      <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                  </React.Suspense>
                </main>
                <Footer />

                {/* Global Interactive Overlays */}
                <SearchPalette />
                <GarageDrawer />
                <DealerLocatorModal />
                <BookingModal />
                <AuthModal />
              </div>
            </Router>
          </GarageProvider>
        </CurrencyProvider>
      </ThemeProvider>
    </MotionConfig>
  )
}
