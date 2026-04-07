'use client'

import { useContext, useState } from 'react'
import { Dialog, DialogPanel } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import { DContext } from '../../context/Datacontext'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { isAuth, handleLogout } = useContext(DContext)

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-white via-gray-50 to-gray-100 shadow-xl border-b border-gray-200/20">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-4 md:p-6">
        <a href="/" className="flex items-center gap-3 group">
          <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white font-black text-lg shadow-lg group-hover:shadow-purple-500/50 group-hover:scale-105 transition-all duration-300">P</div>
          <div>
            <p className="text-xl font-bold tracking-tight text-gray-900">PCOD</p>
            <p className="text-xs text-purple-600 font-medium">Polycystic Ovary Disorder Care</p>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-8">
          <a href="/" className="text-sm font-semibold text-gray-700 hover:text-gray-900 transition-colors duration-200">Dashboard</a>
          <a href="/" className="text-sm font-semibold text-gray-700 hover:text-gray-900 transition-colors duration-200">Analytics</a>
        </div>

        <div className="hidden md:flex items-center gap-3">
          {isAuth ? (
            <button
              onClick={handleLogout}
              className="px-6 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Logout
            </button>
          ) : (
            <button
              onClick={() => (window.location.href = '/login')}
              className="px-6 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Login
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-gray-900 hover:bg-gray-200"
        >
          <span className="sr-only">Open main menu</span>
          <Bars3Icon className="h-6 w-6" />
        </button>
      </nav>

      <Dialog open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} className="md:hidden">
        <div className="fixed inset-0 bg-white/70 backdrop-blur" aria-hidden="true" />
        <DialogPanel className="fixed right-0 top-0 h-full w-full max-w-sm bg-white p-6 shadow-2xl">
          <div className="flex items-center justify-between mb-8">
            <p className="text-lg font-bold text-gray-900">PCOD Menu</p>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-gray-900 hover:bg-gray-200 transition-colors"
            >
              <span className="sr-only">Close menu</span>
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>

          <div className="space-y-2 mb-8">
            <a href="/" className="block rounded-lg px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors">Dashboard</a>
            <a href="/" className="block rounded-lg px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-purple-50 hover:text-purple-700 transition-colors">Analytics</a>
          </div>

          <div>
            {isAuth ? (
              <button
                onClick={handleLogout}
                className="w-full rounded-lg bg-red-600 hover:bg-red-700 px-6 py-3 text-sm font-semibold text-white transition-colors"
              >
                Logout
              </button>
            ) : (
              <button
                onClick={() => (window.location.href = '/login')}
                className="w-full rounded-lg bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 px-6 py-3 text-sm font-semibold text-white transition-colors"
              >
                Login
              </button>
            )}
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  )
}

