'use client'

import Link from 'next/link'
import { ShoppingCart, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '@/contexts/CartContext'
import Image from 'next/image'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { getCartCount } = useCart()

  return (
    <header className="bg-gradient-to-r from-neutral-50 to-gray-50 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md">
              <Image 
                src="/kryst.jpeg" 
                alt="Kryst&Elle" 
                width={40}
                height={40}
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-amber-600 to-pink-600 bg-clip-text text-transparent">
                Kryst&Elle
              </h1>
              <p className="text-xs text-gray-600">Beauté Naturelle</p>
            </div>
          </Link>

          {/* Navigation Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-rose-600 transition-colors font-medium">
              Accueil
            </Link>
            <Link href="/boutique" className="text-gray-700 hover:text-rose-600 transition-colors font-medium">
              Boutique
            </Link>
            <Link href="/a-propos" className="text-gray-700 hover:text-rose-600 transition-colors font-medium">
              À Propos
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-rose-600 transition-colors font-medium">
              Contact
            </Link>
          </nav>

          {/* Panier et Menu Mobile */}
          <div className="flex items-center space-x-4 pr-4">
            <Link href="/panier" className="relative p-2 bg-rose-100 rounded-full hover:bg-rose-200 transition-colors">
              <ShoppingCart className="w-6 h-6 text-rose-700" />
              <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {getCartCount()}
              </span>
            </Link>

            {/* Menu Mobile */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2.5 rounded-lg bg-gray-800 hover:bg-gray-900 transition-colors shadow-md"
            >
              {isMenuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
            </button>
          </div>
        </div>

        {/* Navigation Mobile */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-rose-200">
            <nav className="flex flex-col space-y-3">
              <Link 
                href="/" 
                className="text-gray-700 hover:text-rose-600 transition-colors font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Accueil
              </Link>
              <Link 
                href="/boutique" 
                className="text-gray-700 hover:text-rose-600 transition-colors font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Boutique
              </Link>
              <Link 
                href="/a-propos" 
                className="text-gray-700 hover:text-rose-600 transition-colors font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                À Propos
              </Link>
              <Link 
                href="/contact" 
                className="text-gray-700 hover:text-rose-600 transition-colors font-medium py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
