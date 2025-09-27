'use client'
import { useState, useEffect } from 'react'
import { Dialog, DialogPanel } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'

const navigation = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSmoothScroll = (e, href) => {
    e.preventDefault()
    setMobileMenuOpen(false) // Close mobile menu if open

    if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    const targetId = href.substring(1) // Remove the '#'
    const targetElement = document.getElementById(targetId)

    if (targetElement) {
      const headerHeight = 80 // Approximate header height
      const targetPosition = targetElement.offsetTop - headerHeight

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled
        ? 'bg-gray-900/80 backdrop-blur-md border-b border-gray-700/50 shadow-lg'
        : 'bg-gray-900'
        }`}
    >
      <nav className="flex items-center justify-between p-6 lg:px-8">
        <div className="flex lg:flex-1">
          <a
            href="#home"
            className="-m-1.5 p-1.5"
            onClick={(e) => handleSmoothScroll(e, '#home')}
          >
            <img
              src="assets/akashlogo2.png"
              alt="Logo"
              className="w-35 h-12"
            />
          </a>
        </div>
        {/* Burger Icon Mobile */}
        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="rounded-md p-2 text-gray-200 hover:bg-gray-800/50 transition-colors"
          >
            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
        {/* Desktop Menu */}
        <div className="hidden lg:flex lg:gap-x-12">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleSmoothScroll(e, item.href)}
              className="text-sm font-semibold text-white hover:text-indigo-400 transition-colors cursor-pointer"
            >
              {item.name}
            </a>
          ))}
        </div>
      </nav>
      {/* Mobile Menu Overlay */}
      <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
        <div className="fixed inset-0 z-50" />
        <DialogPanel className="fixed inset-y-0 right-0 max-w-sm w-full bg-gray-900/95 backdrop-blur-md p-6 z-50 border-l border-gray-700/50">
          <div className="flex items-center justify-between">
            <a
              href="#home"
              className="-m-1.5 p-1.5"
              onClick={(e) => handleSmoothScroll(e, '#home')}
            >
              <img
                src="assets/fulllogo.png"
                alt="Logo"
                className="h-24 w-auto"
              />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-md p-2 text-gray-200 hover:bg-gray-800/50 transition-colors"
            >
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-6 space-y-2">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleSmoothScroll(e, item.href)}
                className="block rounded-lg px-3 py-2 text-base font-semibold text-white hover:bg-gray-800/50 transition-colors cursor-pointer"
              >
                {item.name}
              </a>
            ))}
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  )
}