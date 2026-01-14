'use client'

import { useState, useEffect } from 'react'
import Layout from '@/components/Layout'
import Link from 'next/link'
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight, Sparkles, Package, Shield, Truck, Download, MapPin, Calendar, Phone, FileText, MessageCircle } from 'lucide-react'
import Image from 'next/image'
import { useCart } from '@/contexts/CartContext'
import { CartItem } from '@/lib/supabase'
import { downloadOrderPDF, generateOrderPDF, DeliveryInfo, OrderItem } from '@/components/OrderPDF'

export default function PanierPage() {
  const { cartItems, removeFromCart, clearCart, getCartTotal, updateQuantity } = useCart()
  const [showDeliveryForm, setShowDeliveryForm] = useState(false)
  const [deliveryInfo, setDeliveryInfo] = useState<DeliveryInfo>({
    address: '',
    city: '',
    phone: '',
    deliveryDay: '',
    notes: ''
  })
  const generateWhatsAppMessage = () => {
    const itemsList = cartItems.map((item, index) => 
      `${index + 1}. ${item.name} - Quantité: ${item.quantity} - Prix: ${item.price.toLocaleString()} FCFA`
    ).join('\n')
    
    let deliveryDetails = ''
    if (deliveryInfo.address || deliveryInfo.city || deliveryInfo.phone || deliveryInfo.deliveryDay) {
      deliveryDetails = `\n\nINFORMATIONS DE LIVRAISON:\n${deliveryInfo.address ? `Adresse: ${deliveryInfo.address}` : ''}${deliveryInfo.city ? `\nVille: ${deliveryInfo.city}` : ''}${deliveryInfo.phone ? `\nTéléphone: ${deliveryInfo.phone}` : ''}${deliveryInfo.deliveryDay ? `\nJour de livraison: ${deliveryInfo.deliveryDay}` : ''}${deliveryInfo.notes ? `\nNotes: ${deliveryInfo.notes}` : ''}`
    }
    
    return `Bonjour, je souhaite passer la commande suivante:\n\n${itemsList}\n\nTotal: ${getCartTotal().toLocaleString()} FCFA${deliveryDetails}\n\nMerci!`
  }

  if (cartItems.length === 0) {
    return (
      <Layout>
        <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50">
          <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8">
            <div className="text-center space-y-4 sm:space-y-6">
              <div className="inline-flex items-center bg-rose-100 text-rose-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium">
                <ShoppingCart className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
                Votre Panier
              </div>
              
              <div className="max-w-sm sm:max-w-md mx-auto">
                <div className="w-20 h-20 sm:w-24 sm:h-24 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                  <ShoppingCart className="w-10 h-10 sm:w-12 sm:h-12 text-rose-600" />
                </div>
                <h1 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">Votre panier est vide</h1>
                <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8">
                  Découvrez nos produits de beauté authentiques et sans hydroquinone.
                </p>
                <Link
                  href="/boutique"
                  className="inline-flex items-center px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold rounded-full hover:from-rose-600 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl text-sm sm:text-base"
                >
                  <Package className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
                  <span className="truncate">Explorer la boutique</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-1.5 sm:ml-2 flex-shrink-0" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50">
        <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8">
          {/* Header */}
          <div className="mb-6 sm:mb-8">
            <div className="inline-flex items-center bg-rose-100 text-rose-700 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
              <ShoppingCart className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
              Votre Panier
            </div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800">
              {cartItems.length} {cartItems.length === 1 ? 'article' : 'articles'} dans votre panier
            </h1>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 lg:gap-8">
            {/* Cart Items */}
            <div className="xl:col-span-2 space-y-3 sm:space-y-4">
              {cartItems.map((item: CartItem, index: number) => (
                <div key={`${item.id}-${index}`} className="bg-white rounded-xl sm:rounded-lg p-3 sm:p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all">
                  <div className="flex items-start sm:items-center space-x-3 sm:space-x-4">
                    {/* Product Image */}
                    <div className="relative w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 bg-gradient-to-br from-rose-100 to-pink-100 rounded-lg overflow-hidden flex-shrink-0 border-2 border-rose-200 shadow-sm">
                      {item.image_url ? (
                        <Image
                          src={item.image_url}
                          alt={item.name}
                          width={128}
                          height={128}
                          className="w-full h-full object-cover"
                          quality={95}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-rose-200 rounded-full flex items-center justify-center border border-rose-300">
                            <span className="text-rose-600 font-bold text-lg sm:text-xl lg:text-2xl">
                              {item.name.charAt(0)}
                            </span>
                          </div>
                        </div>
                      )}
                      {item.in_stock && (
                        <span className="absolute top-2 left-2 bg-green-500 text-white px-2 py-0.5 rounded-full text-xs font-medium shadow-md">
                          En Stock
                        </span>
                      )}
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm sm:text-base font-bold text-gray-800 mb-1 truncate">{item.name}</h3>
                      <p className="text-xs sm:text-sm text-gray-600 mb-2 line-clamp-2">{item.description}</p>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <span className="text-base sm:text-lg font-bold text-rose-600">{item.price.toLocaleString()} FCFA</span>
                        <span className="text-xs sm:text-sm font-medium text-gray-700">
                          Total: {(item.price * item.quantity).toLocaleString()} FCFA
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col items-end space-y-2">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-1.5 sm:p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </button>
                      
                      <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center hover:bg-gray-200 rounded transition-colors"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-gray-900" />
                        </button>
                        <span className="w-6 sm:w-8 text-center text-xs sm:text-sm font-medium text-gray-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center hover:bg-gray-200 rounded transition-colors"
                        >
                          <Plus className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-gray-900" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="xl:col-span-1">
              <div className="bg-white rounded-xl sm:rounded-lg p-4 sm:p-6 shadow-lg border border-gray-100 sticky top-4">
                <h2 className="text-base sm:text-lg font-bold text-gray-800 mb-3 sm:mb-4">Résumé de la commande</h2>
                
                <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-gray-600">Sous-total</span>
                    <span className="font-medium text-gray-800">{getCartTotal().toLocaleString()} FCFA</span>
                  </div>
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-gray-600">Livraison</span>
                    <span className="font-medium text-gray-800">À partir de 1000 FCFA</span>
                  </div>
                  <div className="border-t pt-2 sm:pt-3">
                    <div className="flex justify-between">
                      <span className="text-sm sm:text-base font-bold text-gray-800">Total sans Livraison</span>
                      <span className="text-base sm:text-lg font-bold text-rose-600">{getCartTotal().toLocaleString()} FCFA</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 sm:space-y-3">
                  {!showDeliveryForm ? (
                    <>
                      <button
                        onClick={() => setShowDeliveryForm(true)}
                        className="w-full inline-flex items-center justify-center px-3 sm:px-4 py-2.5 sm:py-3 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold rounded-lg hover:from-rose-600 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl text-sm sm:text-base"
                      >
                        <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
                        <span className="truncate">Remplir les infos de livraison</span>
                        <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-1.5 sm:ml-2 flex-shrink-0" />
                      </button>
                      
                      <button
                        onClick={() => {
                          const orderItems: OrderItem[] = cartItems.map(item => ({
                            name: item.name,
                            quantity: item.quantity,
                            price: item.price,
                            subtotal: item.price * item.quantity
                          }))
                          downloadOrderPDF(orderItems, getCartTotal(), deliveryInfo)
                        }}
                        className="w-full inline-flex items-center justify-center px-3 sm:px-4 py-2.5 sm:py-3 bg-white border-2 border-gray-200 text-gray-700 font-bold rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-all text-sm sm:text-base"
                      >
                        <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
                        <span className="truncate">Télécharger le reçu (PDF)</span>
                      </button>
                    </>
                  ) : (
                    <div className="bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl sm:rounded-lg p-4 sm:p-6 border border-rose-200">
                      <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-3 sm:mb-4 flex items-center">
                        <MapPin className="w-4 h-4 sm:w-5 sm:h-5 mr-1.5 sm:mr-2 text-rose-600" />
                        Informations de livraison
                      </h3>
                      
                      <div className="space-y-3 sm:space-y-4">
                        <div>
                          <label className="block text-xs sm:text-sm font-medium text-gray-900 mb-1.5 sm:mb-2">Adresse complète</label>
                          <input
                            type="text"
                            value={deliveryInfo.address}
                            onChange={(e) => setDeliveryInfo(prev => ({ ...prev, address: e.target.value }))}
                            className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent text-gray-900 placeholder-gray-500 text-sm"
                            placeholder="123 Rue des Fleurs, Immeuble A"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-xs sm:text-sm font-medium text-gray-900 mb-1.5 sm:mb-2">Ville</label>
                          <input
                            type="text"
                            value={deliveryInfo.city}
                            onChange={(e) => setDeliveryInfo(prev => ({ ...prev, city: e.target.value }))}
                            className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent text-gray-900 placeholder-gray-500 text-sm"
                            placeholder="Douala, Yaoundé..."
                          />
                        </div>
                        
                        <div>
                          <label className="block text-xs sm:text-sm font-medium text-gray-900 mb-1.5 sm:mb-2">Téléphone</label>
                          <input
                            type="tel"
                            value={deliveryInfo.phone}
                            onChange={(e) => setDeliveryInfo(prev => ({ ...prev, phone: e.target.value }))}
                            className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent text-gray-900 placeholder-gray-500 text-sm"
                            placeholder="+237 XXX XXX XX XX"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-xs sm:text-sm font-medium text-gray-900 mb-1.5 sm:mb-2">Jour de livraison souhaité</label>
                          <select
                            value={deliveryInfo.deliveryDay}
                            onChange={(e) => setDeliveryInfo(prev => ({ ...prev, deliveryDay: e.target.value }))}
                            className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent text-gray-900 text-sm"
                          >
                            <option value="">Sélectionner un jour</option>
                            {['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'].map(day => (
                              <option key={day} value={day}>{day}</option>
                            ))}
                          </select>
                        </div>
                        
                        <div>
                          <label className="block text-xs sm:text-sm font-medium text-gray-900 mb-1.5 sm:mb-2">Notes (optionnel)</label>
                          <textarea
                            value={deliveryInfo.notes}
                            onChange={(e) => setDeliveryInfo(prev => ({ ...prev, notes: e.target.value }))}
                            className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent text-gray-900 placeholder-gray-500 text-sm"
                            rows={2}
                            placeholder="Instructions spéciales pour la livraison..."
                          />
                        </div>
                      </div>
                      
                      <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 mt-4 sm:mt-6">
                        <button
                          onClick={() => setShowDeliveryForm(false)}
                          className="flex-1 px-3 sm:px-4 py-2 bg-white border-2 border-gray-200 text-gray-700 font-medium rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-all text-sm sm:text-base"
                        >
                          Annuler
                        </button>
                        <button
                          onClick={() => {
                            if (!deliveryInfo.address || !deliveryInfo.city || !deliveryInfo.phone || !deliveryInfo.deliveryDay) {
                              alert('Veuillez remplir tous les champs obligatoires')
                              return
                            }
                            const orderItems: OrderItem[] = cartItems.map(item => ({
                              name: item.name,
                              quantity: item.quantity,
                              price: item.price,
                              subtotal: item.price * item.quantity
                            }))
                            downloadOrderPDF(orderItems, getCartTotal(), deliveryInfo)
                          }}
                          className="flex-1 px-3 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg hover:shadow-xl text-sm sm:text-base"
                        >
                          Télécharger le reçu
                        </button>
                      </div>
                    </div>
                  )}
                  
                  <button
                    onClick={() => {
                      const message = generateWhatsAppMessage()
                      const encodedMessage = encodeURIComponent(message)
                      window.open(`https://wa.me/237656960111?text=${encodedMessage}`, '_blank')
                    }}
                    className="w-full inline-flex items-center justify-center px-3 sm:px-4 py-2.5 sm:py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg hover:shadow-xl text-sm sm:text-base"
                  >
                    <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
                    <span className="truncate">Passer la commande</span>
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-1.5 sm:ml-2 flex-shrink-0" />
                  </button>
                  
                  <button
                    onClick={clearCart}
                    className="w-full inline-flex items-center justify-center px-3 sm:px-4 py-2.5 sm:py-3 bg-white border-2 border-gray-200 text-gray-700 font-medium rounded-lg hover:border-rose-500 hover:bg-rose-50 hover:text-rose-600 transition-all text-sm sm:text-base"
                  >
                    <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
                    <span className="truncate">Vider le panier</span>
                  </button>
                </div>

                {/* Trust Badges */}
                <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-200 space-y-2 sm:space-y-3">
                  <div className="flex items-center space-x-2 text-xs sm:text-sm text-gray-600">
                    <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-500" />
                    <span>Paiement sécurisé</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs sm:text-sm text-gray-600">
                    <Truck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-500" />
                    <span>Livraison rapide</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs sm:text-sm text-gray-600">
                    <Package className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-rose-500" />
                    <span>Produits authentiques</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Back to Shopping */}
          <div className="mt-8 sm:mt-12 text-center">
            <Link
              href="/boutique"
              className="inline-flex items-center px-4 sm:px-6 py-2.5 sm:py-3 bg-white border-2 border-gray-200 text-gray-800 font-bold rounded-full hover:border-rose-500 hover:bg-rose-50 hover:text-rose-600 transition-all shadow-sm hover:shadow-md text-sm sm:text-base"
            >
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2 rotate-180" />
              <span className="truncate">Continuer vos achats</span>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  )
}
