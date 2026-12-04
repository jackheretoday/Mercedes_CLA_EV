import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Compass } from 'lucide-react'
import { usePageTitle } from '@/utils/usePageTitle'

export default function NotFoundPage() {
  usePageTitle('Page Not Found')

  return (
    <div className="min-h-screen bg-[#fcfcfd] dark:bg-black text-zinc-900 dark:text-white flex items-center justify-center px-6 pt-24">
      <div className="max-w-lg text-center space-y-6">
        <span className="text-xs font-michroma uppercase tracking-[0.5em] text-amber-600 dark:text-amber-400 block">
          404 • Route Not Found
        </span>
        <h1 className="text-5xl sm:text-7xl font-black font-michroma tracking-tighter">
          OFF THE MAP
        </h1>
        <p className="text-sm text-zinc-600 dark:text-white/50 leading-relaxed">
          The destination you requested does not exist in our showroom. Return to the flagship experience or explore the complete lineup.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-black font-michroma text-xs uppercase tracking-wider"
          >
            <ArrowLeft size={15} />
            <span>Back Home</span>
          </Link>
          <Link
            to="/models"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-black/15 dark:border-white/15 font-michroma text-xs uppercase tracking-wider"
          >
            <Compass size={15} />
            <span>All Models</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
