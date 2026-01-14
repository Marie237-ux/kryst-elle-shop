'use client'

import Layout from '@/components/Layout'
import Link from 'next/link'
import { Mail, MessageCircle, MapPin, Clock, Users, ArrowRight, Sparkles } from 'lucide-react'
import Image from 'next/image'

export default function ContactPage() {
  const contactInfo = {
    email: 'austinedannyessi@gmail.com',
    whatsapp: '+237656960111',
    address: 'Cité des palmiers',
    hours: {
      opening: '8h - 20h',
      delivery: '11h - 17h',
      deliveryDays: 'Lundi, Mercredi, Vendredi, Samedi',
      shippingDays: 'Mardi, Jeudi, Samedi'
    },
    payment: {
      orange: '656960111',
      mtn: '652398286'
    },
    shipping: {
      minAmount: '1000 FCFA',
      minShipping: '2000 FCFA'
    }
  }

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent('Bonjour, je souhaite obtenir plus d\'informations sur vos produits de beauté.')
    window.open(`https://wa.me/${contactInfo.whatsapp.replace(/[^\d]/g, '')}?text=${message}`, '_blank')
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-rose-100 via-pink-50 to-white overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-rose-100/20 to-pink-100/20"></div>
          <div className="container mx-auto px-4 py-8 lg:py-12 relative">
            <div className="text-center space-y-4">
              <div className="inline-flex items-center bg-rose-100 text-rose-700 px-3 py-1.5 rounded-full text-xs font-medium">
                <Sparkles className="w-3 h-3 mr-1.5" />
                Contactez-nous
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold leading-tight">
                <span className="text-gray-800">Nous sommes là pour</span>{' '}
                <span className="bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">vous aider</span>
              </h1>
              <p className="text-base lg:text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
                Une question sur nos produits ? Besoin d'un conseil beauté ? 
                Contactez-nous directement pour un service personnalisé et rapide.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Methods */}
        <section className="py-8 lg:py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Email Contact */}
              <div className="space-y-4">
                <div className="inline-flex items-center bg-rose-100 text-rose-700 px-3 py-1.5 rounded-full text-xs font-medium">
                  <Mail className="w-3 h-3 mr-1.5" />
                  Par Email
                </div>
                <h2 className="text-lg font-bold text-gray-800">
                  Contact direct par email
                </h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Pour toute question, suggestion ou information sur nos produits, 
                  envoyez-nous un email. Nous répondons sous 24h maximum.
                </p>
                
                <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl p-4 border border-rose-200">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-8 h-8 bg-rose-100 rounded-full flex items-center justify-center">
                      <Mail className="w-4 h-4 text-rose-600" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Adresse email</div>
                      <div className="text-base font-bold text-gray-800 break-all">
                        {contactInfo.email}
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-3 h-3 text-gray-500" />
                      <span className="text-xs text-gray-600">Réponse sous 24h maximum</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-3 h-3 text-gray-500" />
                      <span className="text-xs text-gray-600">Service client disponible</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp Contact */}
              <div className="space-y-4">
                <div className="inline-flex items-center bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-xs font-medium">
                  <MessageCircle className="w-3 h-3 mr-1.5" />
                  Par WhatsApp
                </div>
                <h2 className="text-lg font-bold text-gray-800">
                  Discussion instantanée
                </h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Pour une réponse immédiate, des conseils beauté en direct 
                  ou pour passer votre commande, contactez-nous sur WhatsApp.
                </p>
                
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <MessageCircle className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-500">Numéro WhatsApp</div>
                      <div className="text-base font-bold text-gray-800">
                        {contactInfo.whatsapp}
                      </div>
                    </div>
                  </div>
                  
                  <button
                    onClick={handleWhatsAppClick}
                    className="w-full inline-flex items-center justify-center px-4 py-2.5 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 text-sm"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Ouvrir WhatsApp
                    <ArrowRight className="w-3 h-3 ml-2" />
                  </button>
                  
                  <div className="space-y-2 mt-3">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-3 h-3 text-gray-500" />
                      <span className="text-xs text-gray-600">Disponible 7j/7</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-3 h-3 text-gray-500" />
                      <span className="text-xs text-gray-600">Conseillers beauté experts</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Info Section */}
        <section className="py-8 lg:py-12 bg-gradient-to-br from-rose-50 to-pink-50">
          <div className="container mx-auto px-4">
            <div className="bg-white rounded-xl p-6 lg:p-8 shadow-xl border border-gray-100">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <MapPin className="w-6 h-6 text-rose-600" />
                  </div>
                  <h3 className="text-base font-bold text-gray-800 mb-2">Localisation</h3>
                  <p className="text-gray-600 text-sm">{contactInfo.address}</p>
                </div>
                
                <div className="text-center">
                  <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Clock className="w-6 h-6 text-rose-600" />
                  </div>
                  <h3 className="text-base font-bold text-gray-800 mb-2">Horaires</h3>
                  <div className="text-gray-600 text-sm space-y-1">
                    <p><span className="font-medium">Ouverture:</span> {contactInfo.hours.opening}</p>
                    <p><span className="font-medium">Livraison:</span> {contactInfo.hours.delivery}</p>
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Users className="w-6 h-6 text-rose-600" />
                  </div>
                  <h3 className="text-base font-bold text-gray-800 mb-2">Engagement</h3>
                  <p className="text-gray-600 text-sm">Service client 100% satisfait </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-8 lg:py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <div className="inline-flex items-center bg-rose-100 text-rose-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4 mr-2" />
                Prête à commander ?
              </div>
              <h2 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-4">
                Découvrez nos produits exclusifs
              </h2>
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                Plus de 500 produits de beauté authentiques, sans hydroquinone, 
                importés des meilleurs laboratoires internationaux.
              </p>
              <Link
                href="/boutique"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold rounded-full hover:from-rose-600 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Explorer la boutique
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  )
}
