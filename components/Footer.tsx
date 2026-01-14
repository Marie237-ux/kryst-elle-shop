'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Facebook, Instagram, MessageCircle, MapPin, Phone, Mail, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-rose-100 to-pink-100 text-gray-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo et Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-rose-400 to-rose-600 rounded-full flex items-center justify-center">
                <Image 
                  src="/kryst.jpeg" 
                  alt="Kryst&Elle Logo" 
                  width={24}
                  height={24}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
                Kryst&Elle
              </h3>
            </div>
            <p className="text-sm text-gray-600">
              Beauté naturelle, sans compromis. Produits de beauté importés, 100% sans hydroquinone.
            </p>
            <div className="flex space-x-3">
              <a 
                href="https://www.facebook.com/share/1Pk1DGXQ3t/?mibextid=wwXIfr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-white rounded-full hover:bg-rose-50 transition-colors"
              >
                <Facebook className="w-5 h-5 text-blue-600" />
              </a>
              <a 
                href="https://www.instagram.com/essimengolo?igsh=MWpzOTc1eTJ2dWlucw%3D%3D&utm_source=qr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-white rounded-full hover:bg-rose-50 transition-colors"
              >
                <Instagram className="w-5 h-5 text-pink-600" />
              </a>
              <a 
                href="https://chat.whatsapp.com/K24i4URZpth3MCFbuXcms3" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-white rounded-full hover:bg-rose-50 transition-colors"
              >
                <MessageCircle className="w-5 h-5 text-green-600" />
              </a>
            </div>
          </div>

          {/* Liens Rapides */}
          <div>
            <h4 className="font-semibold text-rose-700 mb-4">Liens Rapides</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-600 hover:text-rose-600 transition-colors text-sm">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/boutique" className="text-gray-600 hover:text-rose-600 transition-colors text-sm">
                  Boutique
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="text-gray-600 hover:text-rose-600 transition-colors text-sm">
                  À Propos
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-600 hover:text-rose-600 transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Catégories */}
          <div>
            <h4 className="font-semibold text-rose-700 mb-4">Catégories</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/boutique?category=Gammes" className="text-gray-600 hover:text-rose-600 transition-colors text-sm">
                  Gammes complètes
                </Link>
              </li>
              <li>
                <Link href="/boutique?category=Laits" className="text-gray-600 hover:text-rose-600 transition-colors text-sm">
                  Laits de toilette
                </Link>
              </li>
              <li>
                <Link href="/boutique?category=Gels douche" className="text-gray-600 hover:text-rose-600 transition-colors text-sm">
                  Gels de douche
                </Link>
              </li>
              <li>
                <Link href="/boutique?category=Sérums" className="text-gray-600 hover:text-rose-600 transition-colors text-sm">
                  Sérums
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-rose-700 mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-rose-600" />
                <span className="text-sm text-gray-600">Cité des palmiers</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-rose-600" />
                <span className="text-sm text-gray-600">+237 656960111</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-rose-600" />
                <span className="text-sm text-gray-600">austinedannyessi@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-rose-600" />
                <div>
                  <p className="text-sm text-gray-600">Ouverture: 8h - 20h</p>
                  <p className="text-sm text-gray-600">Livraison: 11h - 17h</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Infos de paiement et livraison */}
        <div className="mt-8 pt-8 border-t border-rose-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-4">
              <h5 className="font-semibold text-rose-700 mb-2">Paiement Sécurisé</h5>
              <p className="text-sm text-gray-600 mb-2">
                Après avoir passé commande, imprimez votre commande et envoyez-nous la par WhatsApp.
              </p>
              <div className="space-y-1 text-sm">
                <p><span className="font-medium">Orange Money:</span> 656960111</p>
                <p><span className="font-medium">MTN MoMo:</span> 652398286</p>
              </div>
            </div>
            <div className="bg-white rounded-lg p-4">
              <h5 className="font-semibold text-rose-700 mb-2">Livraison & Expédition</h5>
              <div className="space-y-1 text-sm">
                <p><span className="font-medium">Livraison:</span> À partir de 1000 FCFA</p>
                <p><span className="font-medium">Expédition:</span> À partir de 2000 FCFA</p>
                <p><span className="font-medium">Jours livraison:</span> Lundi, Mercredi, Vendredi, Samedi</p>
                <p><span className="font-medium">Jours expédition:</span> Mardi, Jeudi, Samedi</p>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-rose-200 text-center">
          <p className="text-sm text-gray-600">
            © 2026 Kryst&Elle Skincare. Tous droits réservés. Beauté naturelle, sans compromis.
          </p>
        </div>
      </div>
    </footer>
  )
}
