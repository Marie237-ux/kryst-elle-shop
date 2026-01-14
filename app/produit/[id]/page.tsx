'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Layout from '@/components/Layout'
import Link from 'next/link'
import { ShoppingCart, Star, Heart, Shield, ArrowLeft, Package, Truck, CheckCircle } from 'lucide-react'
import { supabase, Product } from '@/lib/supabase'
import { useCart } from '@/contexts/CartContext'
import Image from 'next/image'
import SuccessPopup from '@/components/SuccessPopup'

export default function ProductPage() {
  const params = useParams()
  const productId = params.id as string
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [isFavorite, setIsFavorite] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [showSuccess, setShowSuccess] = useState(false)
  const { addToCart } = useCart()

  useEffect(() => {
    fetchProduct()
  }, [productId])

  const fetchProduct = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', productId)
        .single()

      if (error) {
        console.error('Error fetching product:', error)
        setLoading(false)
        return
      }

      setProduct(data)
      setLoading(false)
    } catch (error) {
      console.error('Error:', error)
      setLoading(false)
    }
  }

  const handleAddToCart = (qty: number = 1) => {
    if (product) {
      // Ajouter le produit qty fois au panier
      for (let i = 0; i < qty; i++) {
        addToCart(product)
      }
      setShowSuccess(true)
    }
  }

  const handleToggleFavorite = () => {
    setIsFavorite(!isFavorite)
  }

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50 flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-rose-600"></div>
            <p className="mt-4 text-gray-800">Chargement du produit...</p>
          </div>
        </div>
      </Layout>
    )
  }

  if (!product) {
    return (
      <Layout>
        <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-8 h-8 text-rose-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Produit non trouvé</h2>
            <p className="text-gray-600 mb-6">Ce produit n'existe pas ou a été supprimé</p>
            <Link
              href="/boutique"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-medium rounded-full hover:from-rose-600 hover:to-pink-700 transition-all"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour à la boutique
            </Link>
          </div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50">
        <div className="container mx-auto px-4 py-8">
          {/* Breadcrumb */}
          <nav className="mb-8">
            <Link 
              href="/boutique" 
              className="inline-flex items-center px-4 py-2 bg-white border-2 border-gray-200 text-gray-800 font-medium rounded-lg hover:border-rose-500 hover:bg-rose-50 hover:text-rose-600 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour à la boutique
            </Link>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Image */}
            <div className="relative">
              <div className="aspect-[2/1.5] bg-gradient-to-br from-rose-100 to-pink-100 rounded-xl overflow-hidden shadow-lg border-2 border-rose-200">
                {product.image_url ? (
                  <Image
                    src={product.image_url}
                    alt={product.name}
                    width={400}
                    height={500}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    quality={95}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-16 h-16 bg-rose-200 rounded-full flex items-center justify-center">
                      <span className="text-rose-600 font-bold text-xl">
                        {product.name.charAt(0)}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Badges */}
              <div className="absolute top-4 left-4 space-y-2">
                {product.in_stock && (
                  <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                    En Stock
                  </span>
                )}
              </div>

            </div>

            {/* Informations */}
            <div className="space-y-4">
              {/* En-tête */}
              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <h1 className="text-xl font-bold text-gray-900 mb-2 leading-tight">{product.name}</h1>
                
                {/* Rating */}
                <div className="flex items-center space-x-2 mb-3">
                  <div className="flex items-center space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className={`w-3 h-3 ${star <= (product.rating || 4) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-gray-700">({product.reviews || 0} avis)</span>
                </div>

                {/* Prix */}
                <div className="flex items-baseline space-x-1">
                  <span className="text-xl font-bold text-rose-600">{product.price.toLocaleString()}</span>
                  <span className="text-sm font-semibold text-gray-700">FCFA</span>
                </div>
              </div>

              {/* Description */}
              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <h3 className="text-sm font-bold text-gray-900 mb-2 flex items-center">
                  <span className="w-1 h-4 bg-rose-500 mr-2 rounded-full"></span>
                  Description
                </h3>
                <p className="text-gray-800 leading-relaxed text-xs">{product.description}</p>
              </div>

              {/* Informations supplémentaires */}
              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center">
                  <span className="w-1 h-4 bg-rose-500 mr-2 rounded-full"></span>
                  Caractéristiques
                </h3>
                <div className="grid grid-cols-1 gap-2">
                  <div className="flex items-center justify-between py-1 border-b border-gray-100">
                    <span className="text-xs font-semibold text-gray-900">Catégorie</span>
                    <span className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-2 py-0.5 rounded-full text-xs font-medium">
                      {product.category}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-1 border-b border-gray-100">
                    <span className="text-xs font-semibold text-gray-900">Origine</span>
                    <span className="text-xs font-medium text-gray-800">{product.country}</span>
                  </div>
                  <div className="flex items-center justify-between py-1">
                    <span className="text-xs font-semibold text-gray-900">Laboratoire</span>
                    <span className="text-xs font-medium text-gray-800">{product.laboratory}</span>
                  </div>
                </div>
              </div>

              
              {/* Sélecteur de quantité et Actions */}
              <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center">
                  <span className="w-1 h-4 bg-rose-500 mr-2 rounded-full"></span>
                  Commander
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-bold text-gray-900 mb-2 block">Quantité</label>
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-8 h-8 rounded-lg border-2 border-gray-300 flex items-center justify-center hover:border-rose-500 hover:bg-rose-50 transition-all font-bold text-gray-900 text-sm"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        min="1"
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-16 h-10 text-center border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent font-bold text-base text-gray-900"
                      />
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-8 h-8 rounded-lg border-2 border-gray-300 flex items-center justify-center hover:border-rose-500 hover:bg-rose-50 transition-all font-bold text-gray-900 text-sm"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="flex space-x-3">
                    <button
                      onClick={() => handleAddToCart(quantity)}
                      className="flex-1 inline-flex items-center justify-center px-4 py-2 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold rounded-lg hover:from-rose-600 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 text-sm"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Ajouter au panier
                    </button>
                  </div>
                  
                  <div className="text-center pt-1">
                    <p className="text-xs text-gray-600">
                      <span className="font-semibold">Total:</span> {(product.price * quantity).toLocaleString()} FCFA
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <SuccessPopup 
        show={showSuccess} 
        message={`${product.name} ajouté au panier!`} 
        onClose={() => setShowSuccess(false)} 
      />
    </Layout>
  )
}
